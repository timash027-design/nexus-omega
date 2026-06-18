import { index } from "./pineconeService.js";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY as string 
});

export interface NodeRelationship {
    targetId: string;
    relationshipType: string;
    weight: number;
}

export interface GraphNode {
    id: string;
    text: string;
    relationships: NodeRelationship[];
}

export class VectorGraphMemory {
    async addNode(node: GraphNode) {
        // 1. Generate Embedding
        const result = await ai.models.embedContent({
            model: "text-embedding-004",
            contents: node.text,
        });
        const embedding = result.embeddings?.[0]?.values;

        if (!embedding) throw new Error("Failed to generate embedding");

        // 2. Store in Pinecone
        await index.upsert({
            records: [
                {
                    id: node.id,
                    values: embedding,
                    metadata: { 
                        text: node.text,
                        relationships: JSON.stringify(node.relationships),
                        timestamp: new Date().toISOString()
                    }
                }
            ]
        });
    }

    async queryRelationships(text: string, topK: number = 5) {
        // 1. Get embedding for query
        const result = await ai.models.embedContent({
            model: "text-embedding-004",
            contents: text,
        });
        const embedding = result.embeddings?.[0]?.values;                
        if (!embedding) throw new Error("Failed to generate embedding for query");

        // 2. Query Pinecone
        const searchResults = await index.query({
            vector: embedding,
            topK,
            includeMetadata: true
        });

        return searchResults.matches.map(match => ({
            id: match.id,
            score: match.score,
            text: match.metadata?.text,
            relationships: match.metadata?.relationships ? JSON.parse(match.metadata.relationships as string) : []
        }));
    }
}

export const vectorGraphMemory = new VectorGraphMemory();
