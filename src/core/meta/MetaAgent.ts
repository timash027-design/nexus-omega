import { db } from "../../../server/db.js";
import { FieldValue } from "firebase-admin/firestore";
import { evolutionEngine } from "../../../server/services/evolutionEngine.js";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { generateContentWithRetry } from "../../lib/gemini-retry";

let ai: GoogleGenAI | null = null;

function getAi(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "PLACEHOLDER_KEY") {
      throw new Error("GEMINI_API_KEY is not set or is a placeholder.");
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
  }
  return ai;
}

/**
 * MetaAgent monitors system health and proposes structural improvements.
 */
export const startMetaAgent = () => {
  console.log("MetaAgent: Monitoring initiated.");

  setInterval(async () => {
    try {
      // 0. Apply any accepted evolutions
      await evolutionEngine.applyAcceptedProposals();

      console.log("MetaAgent: Analyzing telemetry...");

      // 1. Get recent experiments (telemetry data)
      const experimentsSnapshot = await db
        .collection("experiments")
        .orderBy("createdAt", "desc")
        .limit(5)
        .get();

      const recentExperiments = experimentsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // 2. Propose optimization using Gemini
      console.log("MetaAgent: Generating intelligent optimization proposal...");

      const geminiAi = getAi();
      const prompt = `Analyze these system experiments and telemetry data: ${JSON.stringify(recentExperiments)}. Propose an optimization that specifically improves cognitive stability and efficiency.`;

      const response = await generateContentWithRetry(geminiAi, {
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              bottleneck: { type: Type.STRING },
              proposedOptimization: {
                type: Type.OBJECT,
                properties: {
                  routing_layers: { type: Type.INTEGER },
                  learning_rate: { type: Type.NUMBER },
                  temperature_coeff: { type: Type.NUMBER },
                },
                required: ["routing_layers", "learning_rate", "temperature_coeff"],
              },
            },
            required: ["bottleneck", "proposedOptimization"],
          },
        },
      });

      if (!response.text) throw new Error("No response text from Gemini");
      const proposalData = JSON.parse(response.text);
      console.log("MetaAgent: Optimization proposed by Gemini:", proposalData);

      // 3. Write to evolution_proposals
      const proposal = {
        ...proposalData,
        proposalId: Math.random().toString(36).substring(7),
        status: "proposed",
        timestamp: FieldValue.serverTimestamp(),
      };

      await db.collection("evolution_proposals").add(proposal);
      console.log("MetaAgent: Proposal stored.");
    } catch (error) {
      console.error("MetaAgent Error: ", error);
    }
  }, 300000); // Check every 5 minutes (reduced from 60s to save quota)
};
