import { Router, Request, Response } from "express";
import { jobProcessor, Job } from "../../services/jobProcessor.js";
import { requireAuth } from "./auth.js";

const router = Router();

// GET ALL QUEUED AND ARCHIVED BACKGROUND JOBS (PROTECTED)
router.get("/", requireAuth, async (req: Request, res: Response) => {
  try {
    const status = req.query.status as Job["status"] | undefined;
    const list = await jobProcessor.getJobs(status);
    res.json(list);
  } catch (err: any) {
    res.status(500).json({ error: "FAILED_TO_LOAD_JOBS", message: err.message });
  }
});

// GET JOBS METRICS AND AGGREGATED STATS (PROTECTED)
router.get("/stats", requireAuth, async (req: Request, res: Response) => {
  try {
    const list = await jobProcessor.getJobs();
    const stats = {
      total: list.length,
      queued: list.filter(j => j.status === "queued").length,
      active: list.filter(j => j.status === "active").length,
      completed: list.filter(j => j.status === "completed").length,
      failed: list.filter(j => j.status === "failed").length,
      welcome_emails: list.filter(j => j.type === "welcome_email").length,
      data_cleanups: list.filter(j => j.type === "data_cleanup").length,
      password_resets: list.filter(j => j.type === "password_reset").length,
      custom_jobs: list.filter(j => j.type === "custom").length,
    };
    res.json(stats);
  } catch (err: any) {
    res.status(500).json({ error: "FAILED_TO_LOAD_STATS", message: err.message });
  }
});

// GET DETAILED METADATA FOR A SPECIFIC JOB (PROTECTED)
router.get("/:jobId", requireAuth, async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;
    const list = await jobProcessor.getJobs();
    const found = list.find(j => j.id === jobId);
    if (!found) {
      return res.status(404).json({ error: "NOT_FOUND", message: `Background job task with reference "${jobId}" was not found.` });
    }
    res.json(found);
  } catch (err: any) {
    res.status(500).json({ error: "FAILED_TO_RETRIEVE_JOB", message: err.message });
  }
});

// MANUALLY TRIGGER AND FORCE A SYSTEM CLEANUP TASK (PROTECTED)
router.post("/cleanup", requireAuth, async (req: Request, res: Response) => {
  try {
    const maxAgeDays = parseInt(req.body.maxAgeDays as string) || 3;
    const jobId = await jobProcessor.queueJob("data_cleanup", { maxAgeDays, triggeredManually: true });
    res.status(202).json({
      success: true,
      message: "Data cleanup background job queued successfully.",
      jobId,
      status: "queued"
    });
  } catch (err: any) {
    res.status(500).json({ error: "FAILED_TO_QUEUE_CLEANUP", message: err.message });
  }
});

// DISPATCH A MOCK CUSTOM WORKER JOB (PROTECTED)
router.post("/custom", requireAuth, async (req: Request, res: Response) => {
  try {
    const { computationDurationMs, taskIdentifier } = req.body;
    const jobId = await jobProcessor.queueJob("custom", { 
      computationDurationMs: computationDurationMs || 1000,
      taskIdentifier: taskIdentifier || "custom_calculation"
    });
    res.status(202).json({
      success: true,
      message: "Custom computational background task enqueued.",
      jobId,
      status: "queued"
    });
  } catch (err: any) {
    res.status(500).json({ error: "FAILED_TO_QUEUE_CUSTOM", message: err.message });
  }
});

// RESET AND FORCE RETRY FOR A FAILED BACKGROUND JOB (PROTECTED)
router.post("/:jobId/retry", requireAuth, async (req: Request, res: Response) => {
  try {
    const { jobId } = req.params;
    const success = await jobProcessor.retryJob(jobId);
    if (!success) {
      return res.status(404).json({ error: "NOT_FOUND", message: `Background job with ID "${jobId}" cannot be queued, please verify existence.` });
    }
    res.json({
      success: true,
      message: `Job ${jobId} status reset to "queued". Processing worker will execute it soon.`,
    });
  } catch (err: any) {
    res.status(500).json({ error: "FAILED_TO_RETRY_JOB", message: err.message });
  }
});

export default router;
