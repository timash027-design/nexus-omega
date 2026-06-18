import { Router, Request, Response } from "express";
import fs from "fs/promises";
import path from "path";

const router = Router();

// Retrieve all local DevOps configs and workflows
router.get("/config", async (req: Request, res: Response) => {
  try {
    const rootPath = process.cwd();
    const githubPath = path.join(rootPath, ".github", "workflows", "ci-cd.yml");
    const gitlabPath = path.join(rootPath, ".gitlab-ci.yml");
    const docPath = path.join(rootPath, "pipeline.md");

    const githubContent = await fs.readFile(githubPath, "utf-8").catch(() => "");
    const gitlabContent = await fs.readFile(gitlabPath, "utf-8").catch(() => "");
    const docContent = await fs.readFile(docPath, "utf-8").catch(() => "");

    res.json({
      success: true,
      githubContent,
      gitlabContent,
      docContent,
      meta: {
        lastCheck: new Date().toISOString(),
        isActive: true,
        projectID: "nexus-aeternum-prod",
        region: "us-east1"
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Update the selected DevOps configs
router.post("/config", async (req: Request, res: Response) => {
  try {
    const { githubContent, gitlabContent, docContent } = req.body;
    const rootPath = process.cwd();

    if (githubContent !== undefined) {
      const githubPath = path.join(rootPath, ".github", "workflows", "ci-cd.yml");
      await fs.writeFile(githubPath, githubContent, "utf-8");
    }
    if (gitlabContent !== undefined) {
      const gitlabPath = path.join(rootPath, ".gitlab-ci.yml");
      await fs.writeFile(gitlabPath, gitlabContent, "utf-8");
    }
    if (docContent !== undefined) {
      const docPath = path.join(rootPath, "pipeline.md");
      await fs.writeFile(docPath, docContent, "utf-8");
    }

    res.json({ success: true, message: "CI/CD Deployment pipeline configurations synced successfully." });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST Generate system backup
router.post("/backup", async (req: Request, res: Response) => {
  try {
    const rootPath = process.cwd();
    const sourceDbPath = path.join(rootPath, "fallback_db.json");
    const targetDbBackupPath = path.join(rootPath, "fallback_db.backup.json");

    // Copy DB file
    const dbContent = await fs.readFile(sourceDbPath, "utf-8").catch(() => "{}");
    const parsed = JSON.parse(dbContent);

    // Save backup file
    await fs.writeFile(targetDbBackupPath, JSON.stringify(parsed, null, 2), "utf-8");

    const users = parsed.users ? Object.keys(parsed.users).length : 0;
    const sectors = parsed.infrastructure ? Object.keys(parsed.infrastructure).length : 0;
    const timestamp = new Date().toISOString();

    res.json({
      success: true,
      message: "SYSTEM_BACKUP: Full JSON database state snapshot serialized to disk securely.",
      stats: {
        users,
        sectors,
        timestamp,
        backup_file: "fallback_db.backup.json",
        file_size_bytes: Buffer.byteLength(dbContent, "utf-8")
      }
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET existing backup details
router.get("/backup", async (req: Request, res: Response) => {
  try {
    const rootPath = process.cwd();
    const targetDbBackupPath = path.join(rootPath, "fallback_db.backup.json");
    try {
      const stats = await fs.stat(targetDbBackupPath);
      const dbContent = await fs.readFile(targetDbBackupPath, "utf-8");
      const parsed = JSON.parse(dbContent);
      res.json({
        success: true,
        exists: true,
        timestamp: stats.mtime.toISOString(),
        file_size_bytes: stats.size,
        stats: {
          users: parsed.users ? Object.keys(parsed.users).length : 0,
          sectors: parsed.infrastructure ? Object.keys(parsed.infrastructure).length : 0
        }
      });
    } catch {
      res.json({ success: true, exists: false, message: "No active backup snapshot verified on disk yet." });
    }
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
