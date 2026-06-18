import { Router, Request, Response } from "express";
import { db } from "../../db.js";
import { FieldValue } from "firebase-admin/firestore";

const router = Router();

// Define Memory Interfaces
export interface CognitiveMemory {
  id: string;
  title: string;
  category: "WORKING" | "EPISODIC" | "SEMANTIC" | "STRATEGIC";
  content: string;
  relevanceScore: number; // 0.0 to 1.0
  decayRate: number; // rate of memory decay per hour (high for WORKING, low for SEMANTIC)
  importance: number; // primary weight input 0-10
  createdAt: any;
  updatedAt: any;
  actionPotential: number; // dynamic computed excitation potential
  isArchived: boolean;
  isForgotten: boolean;
  tags: string[];
  userId: string;
}

// Calculate Dynamic Decay and Action Potential
function computeActionPotential(memory: any): number {
  const createdDate = memory.createdAt?.toDate ? memory.createdAt.toDate() : new Date(memory.createdAt || Date.now());
  const hoursElapsed = Math.max(0.1, (Date.now() - createdDate.getTime()) / (1000 * 60 * 60));
  
  // Base exponential decay: potential = BaseImportance * e^(-decayRate * hours)
  const basePotential = (memory.importance || 5) / 10;
  const decayRate = memory.decayRate || (memory.category === "WORKING" ? 0.4 : memory.category === "EPISODIC" ? 0.08 : 0.005);
  const currentPotential = basePotential * Math.exp(-decayRate * hoursElapsed);
  
  return parseFloat(Math.min(1.0, Math.max(0.01, currentPotential)).toFixed(4));
}

// 1. STORE MEMORY
router.post("/store", async (req: Request, res: Response) => {
  try {
    const { title, category, content, importance, tags, userId } = req.body;

    if (!title || !category || !content) {
      return res.status(400).json({ error: "MISSING_REQUIRED_FIELDS", message: "title, category, and content are required." });
    }

    const validCategories = ["WORKING", "EPISODIC", "SEMANTIC", "STRATEGIC"];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ error: "INVALID_CATEGORY", message: `Category must be one of: ${validCategories.join(", ")}` });
    }

    // Default decay rates
    // WORKING decays fast (~40% per hour)
    // EPISODIC decays moderately (~8% per hour)
    // SEMANTIC and STRATEGIC decay extremely slowly
    let decayRate = 0.005;
    if (category === "WORKING") decayRate = 0.4;
    else if (category === "EPISODIC") decayRate = 0.08;

    const memoryId = "MEM-" + Math.floor(100000 + Math.random() * 900000);
    const resolvedUserId = userId || "global_system";

    const memoryData = {
      id: memoryId,
      title,
      category,
      content,
      importance: importance !== undefined ? Number(importance) : 5,
      decayRate,
      relevanceScore: 1.0,
      isArchived: false,
      isForgotten: false,
      tags: tags || [],
      userId: resolvedUserId,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp()
    };

    await db.collection("memories").doc(memoryId).set(memoryData);

    return res.status(201).json({
      success: true,
      message: `${category} memory successfully indexed.`,
      memory: {
        ...memoryData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        actionPotential: importance !== undefined ? Number(importance) / 10 : 0.5
      }
    });
  } catch (error: any) {
    console.error("Store memory error:", error);
    return res.status(500).json({ error: "STORE_MEMORY_FAILURE", message: error.message });
  }
});

// 2. SEARCH MEMORIES
router.get("/search", async (req: Request, res: Response) => {
  try {
    const { query, category, tag, limit } = req.query;
    const resolvedLimit = limit ? Number(limit) : 20;

    let queryRef: any = db.collection("memories").where("isForgotten", "==", false);

    if (category) {
      queryRef = queryRef.where("category", "==", String(category).toUpperCase());
    }

    const snapshot = await queryRef.get();
    let memories: any[] = [];

    snapshot.forEach((doc: any) => {
      const data = doc.data();
      
      // Calculate real-time action potential and status
      const actionPotential = computeActionPotential(data);
      
      // Filter out totally decayed/forgotten working memories if potential drops to absolute zero
      if (data.category === "WORKING" && actionPotential < 0.05) {
        // Automatic soft-forget (decay)
        return;
      }

      memories.push({
        ...data,
        actionPotential
      });
    });

    // Semantic search query filtering (simulating highly accurate keyword vector relevance)
    if (query) {
      const q = String(query).toLowerCase();
      memories = memories.map(mem => {
        let matchScore = 0.1;
        if (mem.title.toLowerCase().includes(q)) matchScore += 0.5;
        if (mem.content.toLowerCase().includes(q)) matchScore += 0.4;
        const tagMatches = mem.tags.filter((t: string) => t.toLowerCase().includes(q)).length;
        matchScore += tagMatches * 0.15;

        return {
          ...mem,
          relevanceScore: parseFloat(Math.min(1.0, matchScore).toFixed(4))
        };
      }).filter(mem => mem.relevanceScore > 0.15);

      // Sort by relevance score
      memories.sort((a, b) => b.relevanceScore - a.relevanceScore);
    } else {
      // Sort by action potential & importance
      memories.sort((a, b) => b.actionPotential - a.actionPotential || b.importance - a.importance);
    }

    if (tag) {
      const targetTag = String(tag).toLowerCase();
      memories = memories.filter(mem => mem.tags.some((t: string) => t.toLowerCase() === targetTag));
    }

    return res.status(200).json({
      success: true,
      count: Math.min(memories.length, resolvedLimit),
      memories: memories.slice(0, resolvedLimit)
    });
  } catch (error: any) {
    console.error("Search memory error:", error);
    return res.status(500).json({ error: "SEARCH_MEMORY_FAILURE", message: error.message });
  }
});

// 3. GET COGNITIVE CONTEXT (AGGREGATED WORKING PROFILE)
router.get("/context", async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;
    const resolvedUserId = userId || "global_system";

    const memSnapshot = await db.collection("memories")
      .where("userId", "==", resolvedUserId)
      .where("isForgotten", "==", false)
      .get();

    const allMemories: any[] = [];
    memSnapshot.forEach((doc: any) => {
      const data = doc.data();
      allMemories.push({
        ...data,
        actionPotential: computeActionPotential(data)
      });
    });

    const context = {
      workingMemory: allMemories.filter(m => m.category === "WORKING" && m.actionPotential >= 0.1),
      episodicRecalls: allMemories.filter(m => m.category === "EPISODIC" && !m.isArchived).slice(0, 5),
      semanticFacts: allMemories.filter(m => m.category === "SEMANTIC").slice(0, 5),
      strategicDirectives: allMemories.filter(m => m.category === "STRATEGIC")
    };

    return res.status(200).json({
      success: true,
      userId: resolvedUserId,
      density: parseFloat((allMemories.length * 0.084).toFixed(3)),
      context
    });
  } catch (error: any) {
    console.error("Get memory context error:", error);
    return res.status(500).json({ error: "GET_CONTEXT_FAILURE", message: error.message });
  }
});

// 4. PROMOTE MEMORY TO SEMANTIC
router.post("/promote", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ error: "MISSING_ID", message: "id is required." });

    const memDoc = db.collection("memories").doc(id);
    const snap = await memDoc.get();

    if (!snap.exists) {
      return res.status(404).json({ error: "NOT_FOUND", message: `Memory with id ${id} not found.` });
    }

    const currentData = snap.data();
    await memDoc.update({
      category: "SEMANTIC",
      decayRate: 0.001, // highly immutable semantic baseline
      importance: 9, // elevated importance
      updatedAt: FieldValue.serverTimestamp()
    });

    return res.status(200).json({
      success: true,
      message: `Memory ${id} successfully promoted to the SEMANTIC consolidation buffer.`
    });
  } catch (error: any) {
    console.error("Promote memory error:", error);
    return res.status(500).json({ error: "PROMOTION_FAILURE", message: error.message });
  }
});

// 5. ARCHIVE MEMORY
router.post("/archive", async (req: Request, res: Response) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ error: "MISSING_ID", message: "id is required." });

    const memDoc = db.collection("memories").doc(id);
    const snap = await memDoc.get();

    if (!snap.exists) {
      return res.status(404).json({ error: "NOT_FOUND", message: `Memory with id ${id} not found.` });
    }

    await memDoc.update({
      isArchived: true,
      updatedAt: FieldValue.serverTimestamp()
    });

    return res.status(200).json({
      success: true,
      message: `Memory ${id} successfully archived.`
    });
  } catch (error: any) {
    console.error("Archive memory error:", error);
    return res.status(500).json({ error: "ARCHIVE_FAILURE", message: error.message });
  }
});

// 6. FORGET (DELETE/SOFT-DELETE)
router.post("/forget", async (req: Request, res: Response) => {
  try {
    const { id, isPermanent } = req.body;
    if (!id) return res.status(400).json({ error: "MISSING_ID", message: "id is required." });

    const memDoc = db.collection("memories").doc(id);
    const snap = await memDoc.get();

    if (!snap.exists) {
      return res.status(404).json({ error: "NOT_FOUND", message: `Memory with id ${id} not found.` });
    }

    if (isPermanent) {
      await memDoc.delete();
      return res.status(200).json({
        success: true,
        message: `Memory ${id} permanently forgotten from standard cognitive disks.`
      });
    } else {
      await memDoc.update({
        isForgotten: true,
        updatedAt: FieldValue.serverTimestamp()
      });
      return res.status(200).json({
        success: true,
        message: `Memory ${id} soft-forgotten via simulated neural suppression.`
      });
    }
  } catch (error: any) {
    console.error("Forget memory error:", error);
    return res.status(500).json({ error: "FORGET_FAILURE", message: error.message });
  }
});

export default router;
