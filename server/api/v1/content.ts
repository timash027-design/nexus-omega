import { Router, Request, Response } from "express";
import { db } from "../../db.js";
import { publishToChannel } from "../../pubsub.js";

const router = Router();

// Validation helper for Content Payloads
export function validateContentPayload(data: any, isUpdate = false) {
  if (typeof data !== "object" || data === null) {
    throw new Error("Payload must be a complete JSON object");
  }

  const errors: string[] = [];

  if (!isUpdate) {
    if (!data.title || typeof data.title !== "string" || data.title.trim().length < 3 || data.title.trim().length > 100) {
      errors.push("title must be a string between 3 and 100 characters");
    }
    if (!data.body || typeof data.body !== "string" || data.body.trim().length === 0) {
      errors.push("body must be a non-empty string");
    }
    if (!data.authorId || typeof data.authorId !== "string" || data.authorId.trim() === "") {
      errors.push("authorId must be a non-empty string");
    }
    if (!data.category || !["RESEARCH", "GRID", "SYSTEM", "NEWS"].includes(data.category)) {
      errors.push("category must be one of: RESEARCH, GRID, SYSTEM, NEWS");
    }
  } else {
    if (data.title !== undefined && (typeof data.title !== "string" || data.title.trim().length < 3 || data.title.trim().length > 100)) {
      errors.push("title must be a string between 3 and 100 characters");
    }
    if (data.body !== undefined && (typeof data.body !== "string" || data.body.trim().length === 0)) {
      errors.push("body must be a non-empty string");
    }
    if (data.category !== undefined && !["RESEARCH", "GRID", "SYSTEM", "NEWS"].includes(data.category)) {
      errors.push("category must be one of: RESEARCH, GRID, SYSTEM, NEWS");
    }
  }

  if (errors.length > 0) {
    throw new Error(`Validation Error: ${errors.join(", ")}`);
  }
}

// 1. GET ALL CONTENT
router.get("/", async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection("content").orderBy("createdAt", "desc").get();
    const contentList = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(contentList);
  } catch (err: any) {
    console.error("GET /api/v1/content error:", err);
    // Fallback if ordering on non-existent collection triggers a index requirement or error
    try {
      const snap = await db.collection("content").get();
      const contentList = snap.docs.map((doc: any) => ({
        id: doc.id,
        ...doc.data(),
      }));
      res.json(contentList);
    } catch (innerErr: any) {
      res.status(500).json({ error: "Failed to retrieve content items", details: innerErr.message });
    }
  }
});

// 2. GET SINGLE CONTENT
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const docRef = db.collection("content").doc(id);
    const contentDoc = await docRef.get();

    if (!contentDoc.exists) {
      return res.status(404).json({ error: `Content with ID "${id}" not found` });
    }

    res.json({ id: contentDoc.id, ...contentDoc.data() });
  } catch (err: any) {
    console.error("GET /api/v1/content/:id error:", err);
    res.status(500).json({ error: "Failed to retrieve content", details: err.message });
  }
});

// 3. CREATE CONTENT
router.post("/", async (req: Request, res: Response) => {
  try {
    const payload = req.body;

    // Validate payload
    try {
      validateContentPayload(payload);
    } catch (valErr: any) {
      return res.status(400).json({ error: valErr.message });
    }

    const docId = Math.random().toString(36).substring(7);
    const contentRef = db.collection("content").doc(docId);

    const nowStr = new Date().toISOString();
    const contentData = {
      title: payload.title.trim(),
      body: payload.body.trim(),
      authorId: payload.authorId.trim(),
      authorName: payload.authorName || "Simulation Operator",
      category: payload.category,
      createdAt: nowStr,
      updatedAt: nowStr
    };

    await contentRef.set(contentData);

    const savedData = { id: docId, ...contentData };

    // Push realtime updates via WebSocket
    publishToChannel("content_stream", { action: "create", data: savedData });
    publishToChannel("logs_stream", {
      message: `REALTIME_SYNC: Content Document "${payload.title}" created successfully.`,
      level: "SUCCESS"
    });

    res.status(201).json(savedData);
  } catch (err: any) {
    console.error("POST /api/v1/content error:", err);
    res.status(500).json({ error: "Failed to create content document", details: err.message });
  }
});

// 4. UPDATE CONTENT
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    try {
      validateContentPayload(payload, true);
    } catch (valErr: any) {
      return res.status(400).json({ error: valErr.message });
    }

    const contentRef = db.collection("content").doc(id);
    const contentDoc = await contentRef.get();

    if (!contentDoc.exists) {
      return res.status(404).json({ error: `Content with ID "${id}" does not exist` });
    }

    const nowStr = new Date().toISOString();
    const updateData: any = {
      updatedAt: nowStr
    };

    if (payload.title !== undefined) updateData.title = payload.title.trim();
    if (payload.body !== undefined) updateData.body = payload.body.trim();
    if (payload.category !== undefined) updateData.category = payload.category;

    await contentRef.update(updateData);

    const updatedData = {
      id,
      ...contentDoc.data(),
      ...updateData
    };

    // Real-time synchronization broadcast
    publishToChannel("content_stream", { action: "update", data: updatedData });
    publishToChannel("logs_stream", {
      message: `REALTIME_SYNC: Content Document "${updatedData.title}" updated successfully.`,
      level: "INFO"
    });

    res.json(updatedData);
  } catch (err: any) {
    console.error("PUT /api/v1/content/:id error:", err);
    res.status(500).json({ error: "Failed to update content document", details: err.message });
  }
});

// 5. DELETE CONTENT
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const contentRef = db.collection("content").doc(id);
    const contentDoc = await contentRef.get();

    if (!contentDoc.exists) {
      return res.status(404).json({ error: `Content with ID "${id}" does not exist` });
    }

    const contentTitle = contentDoc.data().title;
    await contentRef.delete();

    // Broadcast erasure
    publishToChannel("content_stream", { action: "delete", id });
    publishToChannel("logs_stream", {
      message: `REALTIME_SYNC: Content Document "${contentTitle}" fully purged from matrix.`,
      level: "WARNING"
    });

    res.json({ success: true, id });
  } catch (err: any) {
    console.error("DELETE /api/v1/content/:id error:", err);
    res.status(500).json({ error: "Failed to delete content document", details: err.message });
  }
});

export default router;
