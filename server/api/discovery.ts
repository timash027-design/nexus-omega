import express from "express";
import { discoveryEngine } from "../services/discoveryEngine.js";
import { addLog } from "../logger.js";
import { db } from "../db.js";

const discoveryRouter = express.Router();

discoveryRouter.get("/history", async (req, res) => {
    try {
      const discSnapshot = await db.collection("discoveries").get();
      const expSnapshot = await db.collection("experiments").get();

      const experiments: any[] = expSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const discoveries = discSnapshot.docs.map(doc => {
        const data = doc.data();
        const relatedExp = experiments.find(e => e.discoveryId === doc.id);
        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          connections: data.connections || [],
          createdAt: data.createdAt,
          score: relatedExp ? relatedExp.score : 0.0,
          hyperparameters: relatedExp ? relatedExp.hyperparameters : null,
          scorePrediction: relatedExp ? relatedExp.scorePrediction : null
        };
      });

      discoveries.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      res.json({ discoveries, experiments });
    } catch (err: any) {
      addLog(`DISCOVERY_HISTORY_ERROR: ${err.message}`, "ERROR");
      res.status(500).json({ error: "Failed to assemble discovery history" });
    }
});

discoveryRouter.get("/stats", async (req, res) => {
    try {
      const expSnapshot = await db.collection("experiments").get();
      const discSnapshot = await db.collection("discoveries").get();

      if (expSnapshot.empty) {
        return res.json({
          totalExperiments: 0,
          totalDiscoveries: 0,
          bestScore: 0,
          bestConfig: null,
          averageScore: 0
        });
      }

      let bestScore = 0;
      let bestConfig = null;
      let totalScoresScore = 0;

      const items = expSnapshot.docs.map(doc => {
        const data = doc.data();
        const score = data.score || 0;
        totalScoresScore += score;
        if (score > bestScore) {
          bestScore = score;
          bestConfig = data.hyperparameters || null;
        }
        return score;
      });

      const averageScore = totalScoresScore / expSnapshot.size;

      res.json({
        totalExperiments: expSnapshot.size,
        totalDiscoveries: discSnapshot.size,
        bestScore: parseFloat(bestScore.toFixed(4)),
        bestConfig,
        averageScore: parseFloat(averageScore.toFixed(4))
      });
    } catch (err: any) {
      addLog(`DISCOVERY_STATS_ERROR: ${err.message}`, "ERROR");
      res.status(500).json({ error: "Failed to compile discovery aggregates" });
    }
});

discoveryRouter.post("/clear", async (req, res) => {
    try {
      await discoveryEngine.clearHistory();
      res.json({ success: true, message: "Trials matrix and discovery graph reset completed." });
    } catch (err: any) {
      addLog(`DISCOVERY_CLEAR_ERROR: ${err.message}`, "ERROR");
      res.status(500).json({ error: "Clear operation failed" });
    }
});

discoveryRouter.post("/loop", async (req, res) => {
    try {
      const { cycles, strategy } = req.body;
      const cycleCount = Math.min(5, Math.max(1, cycles || 1));
      
      const results = [];
      addLog(`DISCOVERY_LOOP: Commencing ${cycleCount} feedback optimization cycles with strategy: ${strategy}.`, "INFO");
      
      for (let i = 0; i < cycleCount; i++) {
        const result = await discoveryEngine.runDiscoveryLoop(strategy);
        results.push(result);
      }
      
      res.json({ success: true, results, latest: results[results.length - 1] });
    } catch (err: any) {
      addLog(`DISCOVERY_LOOP_ERROR: ${err.message}`, "ERROR");
      res.status(500).json({ error: "Discovery loop optimization failed" });
    }
});

discoveryRouter.post("/proposal", async (req, res) => {
    try {
      const proposal = req.body;
      const result = await discoveryEngine.addDiscoveryProposal(proposal);
      res.json({ success: true, ...result });
    } catch (err: any) {
      addLog(`DISCOVERY_PROPOSAL_ERROR: ${err.message}`, "ERROR");
      res.status(500).json({ error: "Failed to persist discovery proposal" });
    }
});

export default discoveryRouter;
