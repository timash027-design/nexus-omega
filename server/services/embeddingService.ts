import { GoogleGenAI } from "@google/genai";
import { index } from "./pineconeService.js";

const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY as string 
});

export async function generateAndStoreEmbedding(text: string, id: string, metadata: Record<string, any>) {
    // 1. Generate Embedding
    const result = await ai.models.embedContent({
        model: "text-embedding-004",
        contents: text,
    });
    const embedding = result.embeddings?.[0]?.values;

    if (!embedding) throw new Error("Failed to generate embedding");

    // 2. Store in Pinecone
    await index.upsert({
        records: [
            {
                id,
                values: embedding,
                metadata: { text, ...metadata }
            }
        ]
    });
}
