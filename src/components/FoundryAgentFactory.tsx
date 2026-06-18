import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Plus, Sparkles, UserCheck, Shield, Award, Terminal, RefreshCw } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp, deleteDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface DynamicAgent {
  id: string;
  name: string;
  role: 'FinancialAgent' | 'SecurityAgent' | 'ResearchAgent' | 'SalesAgent' | 'Custom';
  specialization: string;
  model: string;
  arenaRating: number;
  cognitiveEfficiency: number;
  status: 'IDLE' | 'BUSY' | 'EVOLVING';
  createdAt: string;
}

export const FoundryAgentFactory: React.FC = () => {
  const [agents, setAgents] = useState<DynamicAgent[]>([]);
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState<'FinancialAgent' | 'SecurityAgent' | 'ResearchAgent' | 'SalesAgent' | 'Custom'>('ResearchAgent');
  const [specInput, setSpecInput] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'foundry_agents'), (snap) => {
      const items: DynamicAgent[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: docSnap.id,
          name: d.name || '',
          role: d.role || 'Custom',
          specialization: d.specialization || '',
          model: d.model || 'NEXUS_MATRIX_v3_9',
          arenaRating: d.arenaRating ?? 1200,
          cognitiveEfficiency: d.cognitiveEfficiency ?? 0.85,
          status: d.status || 'IDLE',
          createdAt: d.createdAt?.toDate ? d.createdAt.toDate().toLocaleDateString() : new Date().toLocaleDateString()
        });
      });

      if (items.length === 0) {
        seedDefaultAgents();
      } else {
        setAgents(items);
      }
    });

    return unsub;
  }, []);

  const seedDefaultAgents = async () => {
    const defaults: Partial<DynamicAgent>[] = [
      { name: "Sovereign-F1", role: "FinancialAgent", specialization: "Stochastic pricing optimization", model: "NEXUS_MATRIX_o1_PRO", arenaRating: 1420, cognitiveEfficiency: 0.94, status: "IDLE" },
      { name: "Sentinel-S2", role: "SecurityAgent", specialization: "Presidio NLP jailbreak interception", model: "NEXUS_MATRIX_v4_0", arenaRating: 1390, cognitiveEfficiency: 0.92, status: "IDLE" },
      { name: "Pythagoras-R3", role: "ResearchAgent", specialization: "GraphRAG logical symbolic traversal", model: "NEXUS_MATRIX_v3_9", arenaRating: 1250, cognitiveEfficiency: 0.88, status: "IDLE" }
    ];

    for (let i = 0; i < defaults.length; i++) {
      const id = `agent-${Date.now()}-${i}`;
      await setDoc(doc(db, 'foundry_agents', id), {
        ...defaults[i],
        createdAt: serverTimestamp()
      });
    }
  };

  const handleCreateAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    setIsSynthesizing(true);
    const id = `agent-${Date.now()}`;
    
    // Auto preset specialization if blank
    let spec = specInput;
    if (!spec.trim()) {
      if (roleInput === 'FinancialAgent') spec = 'Arbitrage & portfolio yield matrix';
      else if (roleInput === 'SecurityAgent') spec = 'Guardrails & prompt defense system';
      else if (roleInput === 'ResearchAgent') spec = 'Semantic vector knowledge expansion';
      else if (roleInput === 'SalesAgent') spec = 'Conversational outbound stream synthesis';
      else spec = 'General autonomous workflow runtime';
    }

    try {
      await setDoc(doc(db, 'foundry_agents', id), {
        name: nameInput,
        role: roleInput,
        specialization: spec,
        model: 'GEMINI_v3.5_OPTIMAL',
        arenaRating: 1000 + Math.floor(Math.random() * 300),
        cognitiveEfficiency: 0.8 + Math.random() * 0.17,
        status: 'IDLE',
        createdAt: serverTimestamp()
      });

      setNameInput('');
      setSpecInput('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleDeleteAgent = async (id: string) => {
    await deleteDoc(doc(db, 'foundry_agents', id));
  };

  const triggerEvolveAgent = async (id: string) => {
    await setDoc(doc(db, 'foundry_agents', id), {
      status: 'EVOLVING'
    }, { merge: true });

    setTimeout(async () => {
      // Complete evolution with slightly improved stats
      const randomRatingBoost = 15 + Math.floor(Math.random() * 45);
      const randomEffBoost = Math.min(0.99, 0.01 + Math.random() * 0.03);

      const agentDoc = agents.find(a => a.id === id);
      if (agentDoc) {
        await setDoc(doc(db, 'foundry_agents', id), {
          status: 'IDLE',
          arenaRating: agentDoc.arenaRating + randomRatingBoost,
          cognitiveEfficiency: Math.min(0.99, agentDoc.cognitiveEfficiency + randomEffBoost)
        }, { merge: true });
      }
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CREATE AGENT FORM */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <Cpu size={14} className="text-[#00f0ff]" />
            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">DYNAMIC AGENT FACTORY CORE</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
            Synthesize self-assembling swarm specialists to perform distributed tasks. Agents will auto-register on the global system registry.
          </p>

          <form onSubmit={handleCreateAgent} className="space-y-4 font-mono text-[11px]">
            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wider block">Agent Identifier Name</label>
              <input 
                type="text"
                required
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                placeholder="e.g. Vulcan-AI"
                className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-[#00f0ff]/50 placeholder:text-slate-700"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wider block">Role Template Schema</label>
              <select 
                value={roleInput}
                onChange={e => setRoleInput(e.target.value as any)}
                className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-[#00f0ff]/50"
              >
                <option value="ResearchAgent">Physicist / ResearchAgent (VectorGraph)</option>
                <option value="FinancialAgent">Quant / FinancialAgent (Portfolio Yield)</option>
                <option value="SecurityAgent">Auditor / SecurityAgent (Jailbreak Shield)</option>
                <option value="SalesAgent">Streamer / SalesAgent (Voice Inbound)</option>
                <option value="Custom">Custom / General Autonomous Swarm Worker</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-500 uppercase tracking-wider block">Core Specialization Range</label>
              <input 
                type="text"
                value={specInput}
                onChange={e => setSpecInput(e.target.value)}
                placeholder="Leave blank for automatic specialized role schema"
                className="w-full bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-[#00f0ff]/50 placeholder:text-slate-700"
              />
            </div>

            <button 
              disabled={isSynthesizing}
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.2)]"
            >
              <Sparkles size={14} />
              {isSynthesizing ? 'SYNTHESIZING AGENT VECTORS...' : 'ASSEMBLE SELF-EVOLVING WEB SWARM'}
            </button>
          </form>
        </div>

        {/* ACTIVE AGENTS ROSTER */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col min-h-[350px]">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
              <UserCheck size={14} className="text-emerald-400" />
              DYNAMIC SWARM REGISTRY ROSTER ({agents.length})
            </span>
            <span className="text-[9px] font-mono text-slate-600 bg-white/5 px-2 py-0.5 rounded uppercase">V8.0 OPTIMAL</span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto max-h-[290px] pr-2 custom-scrollbar">
            {agents.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 opacity-20">
                <Terminal size={32} />
                <span className="text-[9px]">Awaiting Dynamic Syntheses...</span>
              </div>
            ) : (
              <AnimatePresence mode="popLayout">
                {agents.map((ag) => (
                  <motion.div 
                    layout
                    key={ag.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 bg-black/50 border border-white/5 rounded-xl grid grid-cols-1 md:grid-cols-12 gap-3 items-center font-mono text-xs"
                  >
                    <div className="md:col-span-4 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-[#00f0ff] uppercase text-[12px]">{ag.name}</span>
                        <span className={`w-1.5 h-1.5 rounded-full ${ag.status === 'EVOLVING' ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 animate-pulse'}`} />
                      </div>
                      <div className="text-[9px] text-slate-500 uppercase">{ag.role}</div>
                    </div>

                    <div className="md:col-span-5 space-y-1.5">
                      <div className="text-[9px] text-slate-600 uppercase">Specialization</div>
                      <p className="text-slate-300 text-[10px] leading-tight line-clamp-1">{ag.specialization}</p>
                      <div className="flex gap-4 text-[9px]">
                        <span className="text-slate-500">EFF: <span className="text-emerald-400 font-bold">{(ag.cognitiveEfficiency * 100).toFixed(0)}%</span></span>
                        <span className="text-slate-500">ARENA: <span className="text-purple-400 font-bold">{ag.arenaRating}</span></span>
                      </div>
                    </div>

                    <div className="md:col-span-3 flex md:flex-col gap-2 justify-end">
                      <button 
                        onClick={() => triggerEvolveAgent(ag.id)}
                        disabled={ag.status === 'EVOLVING'}
                        className={`px-2.5 py-1 rounded text-[9px] font-bold tracking-widest border transition-all flex items-center justify-center gap-1.5 ${
                          ag.status === 'EVOLVING' 
                          ? 'border-amber-400/30 text-amber-400/50 cursor-not-allowed bg-amber-400/5' 
                          : 'border-purple-500/30 text-purple-400 hover:bg-purple-500/10'
                        }`}
                      >
                        <RefreshCw size={10} className={ag.status === 'EVOLVING' ? 'animate-spin' : ''} />
                        EVOLVE
                      </button>
                      <button 
                        onClick={() => handleDeleteAgent(ag.id)}
                        disabled={ag.status === 'EVOLVING'}
                        className="px-2.5 py-1 rounded text-[9px] font-bold tracking-widest border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
                      >
                        RECALL
                      </button>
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
