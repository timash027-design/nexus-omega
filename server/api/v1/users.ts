import { Router, Request, Response } from "express";
import { db } from "../../db.js";
import {
  dbCreateUserTx,
  dbUpdateUserTx,
  dbDeleteUserTx,
  validateUserPayload
} from "../../db-ops.js";

const router = Router();

// 1. GET ALL USERS
router.get("/", async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection("users").get();
    const usersList = snapshot.docs.map((doc: any) => ({
      uid: doc.id,
      ...doc.data(),
    }));
    res.json(usersList);
  } catch (err: any) {
    console.error("GET /api/v1/users error:", err);
    res.status(500).json({ error: "Failed to retrieve users", details: err.message });
  }
});

// 2. GET SINGLE USER
router.get("/:uid", async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const docRef = db.collection("users").doc(uid);
    const userDoc = await docRef.get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: `User with UID "${uid}" not found` });
    }

    res.json({ uid: userDoc.id, ...userDoc.data() });
  } catch (err: any) {
    console.error("GET /api/v1/users/:uid error:", err);
    res.status(500).json({ error: "Failed to retrieve user profile", details: err.message });
  }
});

// 3. CREATE USER (POST)
router.post("/", async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    
    // Validate request schema
    try {
      validateUserPayload(payload);
    } catch (valErr: any) {
      return res.status(400).json({ error: valErr.message });
    }

    const createdUser = await dbCreateUserTx(db, payload);
    res.status(201).json(createdUser);
  } catch (err: any) {
    console.error("POST /api/v1/users error:", err);
    res.status(500).json({ error: "Failed to create user atomically in transaction", details: err.message });
  }
});

// 4. UPDATE USER (PUT)
router.put("/:uid", async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const payload = req.body;

    // Validate request schema for update
    try {
      validateUserPayload(payload, true);
    } catch (valErr: any) {
      return res.status(400).json({ error: valErr.message });
    }

    const updatedUser = await dbUpdateUserTx(db, uid, payload);
    res.json(updatedUser);
  } catch (err: any) {
    console.error("PUT /api/v1/users/:uid error:", err);
    // Determine if it was a missing document err
    if (err.message && err.message.includes("does not exist")) {
      return res.status(404).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to update user profile atomically", details: err.message });
  }
});

// 5. DELETE USER
router.delete("/:uid", async (req: Request, res: Response) => {
  try {
    const { uid } = req.params;
    const result = await dbDeleteUserTx(db, uid);
    res.json(result);
  } catch (err: any) {
    console.error("DELETE /api/v1/users/:uid error:", err);
    if (err.message && err.message.includes("cannot be deleted")) {
      return res.status(404).json({ error: err.message });
    }
    res.status(500).json({ error: "Failed to atomically purge user profile", details: err.message });
  }
});

export default router;
