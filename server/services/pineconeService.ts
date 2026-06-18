import { Pinecone } from '@pinecone-database/pinecone';

class SimulatedIndex {
  private records: any[] = [];

  constructor() {
    console.warn("WARNING: PINECONE_API_KEY is not set. Launching in-memory Pinecone Vector Simulation Core.");
  }

  async upsert(options: { records: Array<{ id: string; values: number[]; metadata?: any }> }) {
    console.log(`[Pinecone Simulator] Upserting ${options.records.length} vector records into simulated system-memory.`);
    for (const record of options.records) {
      const idx = this.records.findIndex(r => r.id === record.id);
      if (idx >= 0) {
        this.records[idx] = record;
      } else {
        this.records.push(record);
      }
    }
  }

  async query(options: { vector: number[]; topK: number; includeMetadata?: boolean }) {
    console.log(`[Pinecone Simulator] Querying vector space with topK ${options.topK}.`);
    const queryVec = options.vector || [];
    
    const results = this.records.map(record => {
      let score = 0.5;
      const recVec = record.values || [];
      if (queryVec.length > 0 && queryVec.length === recVec.length) {
        let dotProduct = 0;
        let normA = 0;
        let normB = 0;
        for (let i = 0; i < queryVec.length; i++) {
          dotProduct += queryVec[i] * recVec[i];
          normA += queryVec[i] * queryVec[i];
          normB += recVec[i] * recVec[i];
        }
        if (normA > 0 && normB > 0) {
          score = dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
        }
      }
      return {
        id: record.id,
        score,
        metadata: record.metadata
      };
    });

    const matches = results.sort((a, b) => b.score - a.score).slice(0, options.topK);
    return { matches };
  }
}

let pineconeIndex: any;

if (process.env.PINECONE_API_KEY) {
  try {
    const pinecone = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY,
    });
    pineconeIndex = pinecone.index('system-memory');
    console.log("Successfully connected to Pinecone Vector database with index 'system-memory'.");
  } catch (error) {
    console.error("Failed to initialize active Pinecone database client. Engaging simulated index.", error);
    pineconeIndex = new SimulatedIndex();
  }
} else {
  pineconeIndex = new SimulatedIndex();
}

export const index = pineconeIndex;

