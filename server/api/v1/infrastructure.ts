import { Router, Request, Response } from "express";
import { db } from "../../db.js";
import {
  dbSetInfrastructureSectorTx,
  dbDeleteInfrastructureSectorTx,
  validateSectorPayload
} from "../../db-ops.js";

const router = Router();

// 1. GET ALL SECTORS
router.get("/", async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection("infrastructure").get();
    const sectorsList = snapshot.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data(),
    }));
    res.json(sectorsList);
  } catch (err: any) {
    console.error("GET /api/v1/infrastructure error:", err);
    res.status(500).json({ error: "Failed to retrieve infrastructure sectors", details: err.message });
  }
});

// 2. GET SINGLE SECTOR
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const docRef = db.collection("infrastructure").doc(id);
    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({ error: `Infrastructure sector "${id}" not found` });
    }

    res.json({ id: docSnap.id, ...docSnap.data() });
  } catch (err: any) {
    console.error("GET /api/v1/infrastructure/:id error:", err);
    res.status(500).json({ error: "Failed to retrieve infrastructure sector", details: err.message });
  }
});

// 3. CREATE OR ENTIRELY OVERWRITE SECTOR (POST)
router.post("/", async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    
    if (!payload.id || typeof payload.id !== "string" || payload.id.trim() === "") {
      return res.status(400).json({ error: "id (sector ID string) is required for creation" });
    }

    try {
      validateSectorPayload(payload);
    } catch (valErr: any) {
      return res.status(400).json({ error: valErr.message });
    }

    const savedSector = await dbSetInfrastructureSectorTx(db, payload.id.trim(), payload);
    res.status(201).json(savedSector);
  } catch (err: any) {
    console.error("POST /api/v1/infrastructure error:", err);
    res.status(500).json({ error: "Failed to create/overwrite infrastructure sector atomically", details: err.message });
  }
});

// 4. UPDATE SECTOR (PUT)
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const payload = req.body;

    try {
      validateSectorPayload(payload, true);
    } catch (valErr: any) {
      return res.status(400).json({ error: valErr.message });
    }

    const updatedSector = await dbSetInfrastructureSectorTx(db, id, payload);
    res.json(updatedSector);
  } catch (err: any) {
    console.error("PUT /api/v1/infrastructure/:id error:", err);
    res.status(500).json({ error: "Failed to update infrastructure sector atomically", details: err.message });
  }
});

// 5. DELETE SECTOR
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await dbDeleteInfrastructureSectorTx(db, id);
    res.json(result);
  } catch (err: any) {
    console.error("DELETE /api/v1/infrastructure/:id error:", err);
    if (err.message && err.message.includes("cannot be deleted")) {
      return res.status(404).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to purge infrastructure sector atomically", details: err.message });
  }
});

export default router;
