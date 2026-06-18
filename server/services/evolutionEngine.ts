import { db } from "../db.js";
import { addLog } from "../logger.js";
import { applyCapabilityUpdate } from "./seacm.js";
import { GoogleGenAI } from "@google/genai";
import { generateContentWithRetry } from "../../src/lib/gemini-retry";

let aiClient: GoogleGenAI | null = null;
function getAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "PLACEHOLDER_KEY") {
      throw new Error("GEMINI_API_KEY is not set or is a placeholder.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
  }
  return aiClient;
}

// Recursive Structural Evolution Logic
export class EvolutionEngine {
  async applyAcceptedProposals() {
    addLog("EVOLUTION_ENGINE: Checking approved proposals.", "INFO");
    const proposalsSnapshot = await db.collection("evolution_proposals")
      .where("status", "==", "accepted")
      .get();

    for (const doc of proposalsSnapshot.docs) {
      const proposal = doc.data();
      addLog(`EVOLUTION_ENGINE: Applying approved proposal ${doc.id}`, "INFO");
      applyCapabilityUpdate(proposal.proposedOptimization);
      await doc.ref.update({ status: 'applied', appliedAt: new Date() });
    }
  }

  async evolve(ast: any[], strategy: string = "standard"): Promise<any[]> {
    addLog(`EVOLUTION_ENGINE: Initiating intelligent AST synthesis. Strategy: ${strategy}`, "INFO");
    
    // Use Gemini to perform intelligent evolution
    const prompt = `
      Act as an advanced evolutionary cognitive architect.
      Given an AST or configuration array: ${JSON.stringify(ast)}
      Apply a mutation strategy of: ${strategy}.
      
      Generate a new evolved version of this configuration array. 
      Ensure the structure remains consistent, but parameter values are optimized.
      Return ONLY the valid, parseable JSON object representing the evolved configuration array.
    `;

    try {
        const ai = getAI();
        const result = await generateContentWithRetry(ai, {
            model: "gemini-3.5-flash",
            contents: prompt,
        });
        
        const text = result.text || "";
        // Basic cleanup of markdown if returned
        const cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
        return JSON.parse(cleaned);
    } catch (err) {
        addLog(`EVOLUTION_ENGINE_ERROR: ${err}`, "ERROR");
        return ast; // Fallback to original
    }
  }
}

export const evolutionEngine = new EvolutionEngine();
