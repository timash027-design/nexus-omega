import { GoogleGenAI } from "@google/genai";

async function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function callGeminiWithRetry(
  method: (...args: any[]) => Promise<any>,
  args: any[],
  maxRetries = 3,
  initialDelay = 1000
) {
  let lastError: any;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await method(...args);
    } catch (error: any) {
      lastError = error;
      // Check for 429 Resource Exhausted
      const isQuotaError = 
        error?.status === 429 || 
        error?.status === "RESOURCE_EXHAUSTED" || 
        error?.message?.includes("429") || 
        (error?.error?.code === 429);

      if (isQuotaError) {
        const delay = initialDelay * Math.pow(2, i);
        console.warn(`Gemini API Quota Exceeded. Retrying in ${delay}ms... (Attempt ${i + 1}/${maxRetries})`);
        await sleep(delay);
        continue;
      }
      throw error;
    }
  }
  throw lastError;
}

// Keep the old one for compatibility if needed, but alias it
export async function generateContentWithRetry(genAI: any, config: any, maxRetries = 3, initialDelay = 1000) {
    return callGeminiWithRetry(genAI.models.generateContent.bind(genAI.models), [config], maxRetries, initialDelay);
}
