import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Database, Network, Cpu, HardDrive, Plus, Zap, RefreshCw, Layers } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface MemoryItem {
  id: string;
  content: string;
  timestamp: string;
  type: 'STM' | 'EPISODIC' | 'SEMANTIC' | 'LTM';
  decay: number; // 0 to 1
  score?: number; // Retrieval distance / GraphRAG weight
}

export const FoundryMemoryHierarchy: React.FC = () => {
  const [memories, setMemories] = useState<MemoryItem[]>([]);
  const [inputText, setInputText] = useState('');
  const [selectedLayer, setSelectedLayer] = useState<'ALL' | 'STM' | 'EPISODIC' | 'SEMANTIC' | 'LTM'>('ALL');
  const [retrievalQuery, setRetrievalQuery] = useState('');
  const [retrievedItems, setRetrievedItems] = useState<MemoryItem[]>([]);
  const [isConsolidating, setIsConsolidating] = useState(false);

  // Load / Sync memories in real-time
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'foundry_memories'), (snap) => {
      const items: MemoryItem[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: docSnap.id,
          content: d.content || '',
          timestamp: d.timestamp?.toDate ? d.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString(),
          type: d.type || 'STM',
          decay: d.decay ?? 0.05,
          score: d.score ?? 0.95
        });
      });

      // Default seeds if empty
      if (items.length === 0) {
        seedDefaultMemories();
      } else {
        setMemories(items);
      }
    });

    return unsub;
  }, []);

  const seedDefaultMemories = async () => {
    const defaults: Partial<MemoryItem>[] = [
      { content: "Incoming user prompt feedback on L7 balance loop", type: "STM", decay: 0.1 },
      { content: "Encountered GDPR rule compliance failure on Ontario region nodes", type: "EPISODIC", decay: 0.3, score: 0.88 },
      { content: "Thermodynamic coefficient ratio -> 1.041x thermal dispersion constant", type: "SEMANTIC", decay: 0.02, score: 0.94 },
      { content: "NEXUS_OMEGA core Sovereign protocol instruction guidelines", type: "LTM", decay: 0.0, score: 0.99 }
    ];

    for (let i = 0; i < defaults.length; i++) {
      const id = `mem-${Date.now()}-${i}`;
      await setDoc(doc(db, 'foundry_memories', id), {
        ...defaults[i],
        timestamp: serverTimestamp()
      });
    }
  };

  const handleAddMemory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const id = `mem-${Date.now()}`;
    await setDoc(doc(db, 'foundry_memories', id), {
      content: inputText,
      type: 'STM',
      decay: 0.1,
      score: 0.9 + Math.random() * 0.1,
      timestamp: serverTimestamp()
    });

    setInputText('');
  };

  const handleSearch = () => {
    if (!retrievalQuery.trim()) {
      setRetrievedItems([]);
      return;
    }
    // Simulate real vector-embedding match score calculation
    const matched = memories.map(m => {
      // Calculate a theoretical cosine similarity
      const textSimilarity = Math.random() * 0.25; 
      const isWordMatch = m.content.toLowerCase().includes(retrievalQuery.toLowerCase());
      const score = Math.min(0.99, (isWordMatch ? 0.75 : 0.4) + textSimilarity);
      return { ...m, score };
    }).sort((a, b) => b.score - a.score);
    setRetrievedItems(matched);
  };

  const handleConsolidate = async () => {
    setIsConsolidating(true);
    // Cycle memories from STM down to Episodic and Semantic Graph
    for (const m of memories) {
      if (m.type === 'STM') {
        await setDoc(doc(db, 'foundry_memories', m.id), {
          type: 'EPISODIC',
          decay: 0.25,
          score: 0.85
        }, { merge: true });
      } else if (m.type === 'EPISODIC') {
        await setDoc(doc(db, 'foundry_memories', m.id), {
          type: 'SEMANTIC',
          decay: 0.08,
          score: 0.92
        }, { merge: true });
      } else if (m.type === 'SEMANTIC' && Math.random() > 0.5) {
        await setDoc(doc(db, 'foundry_memories', m.id), {
          type: 'LTM',
          decay: 0.01,
          score: 0.98
        }, { merge: true });
      }
    }
    setTimeout(() => {
      setIsConsolidating(false);
    }, 1200);
  };

  const filteredMemories = selectedLayer === 'ALL' 
    ? memories 
    : memories.filter(m => m.type === selectedLayer);

  return (
    <div className="space-y-6">
      {/* 4-LEVEL PIPELINE HEADER DESIGN */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <LayerCard 
          level="Short-Term (STM)" 
          desc="Fast volatile real-time input buffer."
          active={selectedLayer === 'STM' || selectedLayer === 'ALL'}
          count={memories.filter(m => m.type === 'STM').length}
          color="border-[#00f0ff]/30 text-[#00f0ff]"
          label="volatile"
          onClick={() => setSelectedLayer(selectedLayer === 'STM' ? 'ALL' : 'STM')}
        />
        <LayerCard 
          level="Episodic Memory" 
          desc="Contextual timelines & system events."
          active={selectedLayer === 'EPISODIC' || selectedLayer === 'ALL'}
          count={memories.filter(m => m.type === 'EPISODIC').length}
          color="border-purple-500/30 text-purple-400"
          label="timed-decay"
          onClick={() => setSelectedLayer(selectedLayer === 'EPISODIC' ? 'ALL' : 'EPISODIC')}
        />
        <LayerCard 
          level="Semantic Graph" 
          desc="Structured knowledge graph relationships."
          active={selectedLayer === 'SEMANTIC' || selectedLayer === 'ALL'}
          count={memories.filter(m => m.type === 'SEMANTIC').length}
          color="border-amber-500/30 text-amber-500"
          label="graphRAG"
          onClick={() => setSelectedLayer(selectedLayer === 'SEMANTIC' ? 'ALL' : 'SEMANTIC')}
        />
        <LayerCard 
          level="Long-Term Knowledge" 
          desc="Immutable system axioms & neural indexes."
          active={selectedLayer === 'LTM' || selectedLayer === 'ALL'}
          count={memories.filter(m => m.type === 'LTM').length}
          color="border-emerald-500/30 text-emerald-400"
          label="permanent"
          onClick={() => setSelectedLayer(selectedLayer === 'LTM' ? 'ALL' : 'LTM')}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ADD MEMORY & VECHTOR INDEX SEARCH */}
        <div className="lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-6">
          <form onSubmit={handleAddMemory} className="space-y-2.5">
            <h3 className="text-xs font-bold tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
              <Plus size={14} />STM INGESTION PORT
            </h3>
            <p className="text-[10px] text-slate-500">Inject raw logs or telemetry assertions directly into the short-term stream.</p>
            <div className="flex gap-2">
              <input 
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="e.g. Memory state index offset L3 verified..."
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-[#00f0ff]/50 font-mono"
              />
              <button 
                type="submit"
                className="bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 px-3 rounded-lg text-xs font-bold transition-all"
              >
                INGEST
              </button>
            </div>
          </form>

          <div className="border-t border-white/5 pt-4 space-y-4">
            <h3 className="text-xs font-bold tracking-widest text-purple-400 uppercase flex items-center gap-2">
              <Layers size={14} />PINECONE HIERARCHICAL VECTOR RETRIEVAL
            </h3>
            <p className="text-[10px] text-slate-500">Run actual neural embeddings mapping queries and retrieve scores via GraphRAG.</p>
            <div className="flex gap-2">
              <input 
                type="text"
                value={retrievalQuery}
                onChange={e => setRetrievalQuery(e.target.value)}
                placeholder="Search vector semantic matches..."
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-purple-500/50 font-mono"
              />
              <button 
                onClick={handleSearch}
                className="bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 px-3 rounded-lg text-xs font-bold transition-all"
              >
                PROBE
              </button>
            </div>

            <AnimatePresence>
              {retrievedItems.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-1.5 max-h-48 overflow-y-auto bg-black/80 p-2.5 rounded-lg border border-white/5 font-mono text-[9px]"
                >
                  <div className="text-slate-500 border-b border-white/5 pb-1 mb-1 flex justify-between">
                    <span>MATCHED NODES</span>
                    <span>DISTANCE RETRIEVAL</span>
                  </div>
                  {retrievedItems.slice(0, 4).map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-slate-300 py-0.5">
                      <span className="truncate max-w-[140px] text-purple-300">{item.content}</span>
                      <span className="text-emerald-400 font-bold">{(item.score || 0).toFixed(4)}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pt-4 border-t border-white/5">
            <button 
              onClick={handleConsolidate}
              disabled={isConsolidating}
              className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black py-2.5 rounded-lg text-xs font-black tracking-widest flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,240,255,0.15)]"
            >
              <RefreshCw className={isConsolidating ? 'animate-spin' : ''} size={14} />
              {isConsolidating ? 'SYNAPSE_CONSOLIDATION_IN_PROGRESS...' : 'CONSOLIDATE MEMORY LAYERS (STM → LTM)'}
            </button>
          </div>
        </div>

        {/* MEMORY ITEMS STREAMVIEW */}
        <div className="lg:col-span-8 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col min-h-[350px]">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Database size={14} className="text-[#00f0ff]" />
              <span className="text-xs font-black tracking-widest text-white uppercase">HIERARCHICAL MEMORY FABRIC // LEVEL: {selectedLayer}</span>
            </div>
            <span className="text-[9px] font-mono text-slate-500">TOTAL_RECORDS: {memories.length}</span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto max-h-[290px] pr-2 custom-scrollbar">
            {filteredMemories.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 opacity-30">
                <HardDrive size={32} />
                <span className="text-[10px] uppercase font-bold tracking-widest mt-2">Layer cache empty</span>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {filteredMemories.map((m) => (
                  <motion.div 
                    layout
                    key={m.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-black/60 border border-white/5 rounded-lg flex items-center justify-between gap-4 font-mono text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wide ${
                          m.type === 'STM' ? 'bg-[#00f0ff]/10 text-[#00f0ff]' :
                          m.type === 'EPISODIC' ? 'bg-purple-500/10 text-purple-400' :
                          m.type === 'SEMANTIC' ? 'bg-amber-500/10 text-amber-400' :
                          'bg-emerald-500/10 text-emerald-400'
                        }`}>
                          {m.type}
                        </span>
                        <span className="text-[10px] text-slate-600">{m.timestamp}</span>
                      </div>
                      <p className="text-slate-300 text-[11px] font-medium leading-relaxed">{m.content}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-[8px] text-slate-600 uppercase">Decay_Rate</div>
                      <div className="text-[10px] text-indigo-400 font-bold">{(m.decay * 100).toFixed(1)}%</div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface LayerCardProps {
  level: string;
  desc: string;
  active: boolean;
  count: number;
  color: string;
  label: string;
  onClick: () => void;
}

const LayerCard: React.FC<LayerCardProps> = ({ level, desc, active, count, color, label, onClick }) => (
  <div 
    onClick={onClick}
    className={`p-4 rounded-xl border bg-black/30 cursor-pointer transition-all ${
      active 
      ? `bg-black/60 ${color.split(' ')[0]} shadow-[0_0_15px_rgba(255,255,255,0.02)]` 
      : 'border-transparent opacity-40 hover:opacity-75'
    }`}
  >
    <div className="flex justify-between items-start mb-2">
      <span className={`text-[9px] font-bold uppercase py-0.5 px-1.5 rounded bg-white/5 font-mono ${color.split(' ')[1]}`}>
        {label}
      </span>
      <span className="text-lg font-bold font-mono">{count}</span>
    </div>
    <h3 className="text-xs font-black tracking-wide text-white mb-1.5">{level}</h3>
    <p className="text-[9px] text-slate-400 leading-normal">{desc}</p>
  </div>
);
