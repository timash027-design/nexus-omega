import { GoogleGenAI } from "@google/genai";
import { generateContentWithRetry } from "../../src/lib/gemini-retry";

// Simulated load balancing and model registry
const MODELS = {
    FAST: "gemini-3.5-flash",
    EXECUTIVE: "gemini-3.5-flash"
};

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function orchestrateRequest(prompt: string, priority: 'FAST' | 'EXECUTIVE' = 'FAST') {
    // 1. PII/Input Validation
    if (/[\d]{3}-[\d]{2}-[\d]{4}/.test(prompt)) {
        throw new Error("PII_LEAKAGE_DETECTED");
    }

    // 2. Model Routing
    const modelName = MODELS[priority];
    
    // 3. Inference with retry
    const response = await generateContentWithRetry(ai, {
        model: modelName,
        contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });
    
    return {
        response: response.text || "No response generated.",
        modelUsed: modelName,
        timestamp: new Date().toISOString()
    };
}
