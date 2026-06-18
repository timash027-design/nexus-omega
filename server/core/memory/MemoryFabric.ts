
import { MemoryFabricInterface } from '../types.js';
import { db } from '../../lib/firebase-admin.js';

export class MemoryFabric implements MemoryFabricInterface {
  constructor(private sessionId: string) {}

  async store(key: string, value: any, ttl?: number): Promise<void> {
    const memoryRef = db.collection('memory_fabric');
    await memoryRef.add({
      sessionId: this.sessionId,
      key,
      value,
      timestamp: new Date().toISOString(),
      expiresAt: ttl ? new Date(Date.now() + ttl).toISOString() : null
    });
  }

  async retrieve(key: string): Promise<any> {
    const memoryRef = db.collection('memory_fabric');
    const snapshot = await memoryRef
      .where('sessionId', '==', this.sessionId)
      .where('key', '==', key)
      .orderBy('timestamp', 'desc')
      .limit(1)
      .get();
    
    if (snapshot.empty) return null;
    return snapshot.docs[0].data().value;
  }

  async search(queryStr: string, limitCount: number = 5): Promise<any[]> {
    const memoryRef = db.collection('memory_fabric');
    const snapshot = await memoryRef
      .where('sessionId', '==', this.sessionId)
      .limit(limitCount)
      .get();
    
    return snapshot.docs.map(doc => doc.data());
  }

  async consolidate(): Promise<void> {
    console.log(`[MemoryFabric] Consolidating episodic into semantic memory for session ${this.sessionId}`);
  }
}
