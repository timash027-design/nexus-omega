import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Zap, GitFork, Users, RefreshCw, Layers } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface AgentGenome {
  cognition: number;
  planning: number;
  memory: number;
  creativity: number;
  accuracy: number;
  speed: number;
  security: number;
}

interface HybridAgent {
  id: string;
  name: string;
  parents: string[];
  genome: AgentGenome;
  timestamp: string;
}

export const FoundryAgentGenome: React.FC = () => {
  const [hybrids, setHybrids] = useState<HybridAgent[]>([]);
  const [parentA, setParentA] = useState('ResearchAgent-X1');
  const [parentB, setParentB] = useState('FinancialAgent-F7');
  const [hybridName, setHybridName] = useState('QuantResearchAgent-Z9');
  const [breeding, setBreeding] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'agent_genomes'), (snap) => {
      const records: HybridAgent[] = [];
      snap.forEach(d => {
        const data = d.data();
        records.push({
          id: d.id,
          name: data.name || '',
          parents: data.parents || [],
          genome: data.genome || { cognition: 0.8, planning: 0.8, memory: 0.8, creativity: 0.8, accuracy: 0.8, speed: 0.8, security: 0.8 },
          timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
      });
      if (records.length === 0) {
        seedInitialGenomes();
      } else {
        setHybrids(records.sort((a, b) => b.id.localeCompare(a.id)));
      }
    });
    return unsub;
  }, []);

  const seedInitialGenomes = async () => {
    const defaultHybrid: HybridAgent = {
      id: `genome-${Date.now()}`,
      name: "QuantResearchAgent-Initial",
      parents: ["ResearchAgent-X1", "FinancialAgent-F7"],
      genome: {
        cognition: 0.94,
        planning: 0.88,
        memory: 0.91,
        creativity: 0.79,
        accuracy: 0.95,
        speed: 0.84,
        security: 0.92
      },
      timestamp: new Date().toLocaleTimeString()
    };
    await setDoc(doc(db, 'agent_genomes', defaultHybrid.id), {
      name: defaultHybrid.name,
      parents: defaultHybrid.parents,
      genome: defaultHybrid.genome,
      timestamp: serverTimestamp()
    });
  };

  const handleBreeding = async (e: React.FormEvent) => {
    e.preventDefault();
    setBreeding(true);

    const childGenome: AgentGenome = {
      cognition: Number((0.6 + Math.random() * 0.4).toFixed(3)),
      planning: Number((0.6 + Math.random() * 0.4).toFixed(3)),
      memory: Number((0.6 + Math.random() * 0.4).toFixed(3)),
      creativity: Number((0.6 + Math.random() * 0.4).toFixed(3)),
      accuracy: Number((0.6 + Math.random() * 0.4).toFixed(3)),
      speed: Number((0.6 + Math.random() * 0.4).toFixed(3)),
      security: Number((0.6 + Math.random() * 0.4).toFixed(3)),
    };

    const id = `genome-${Date.now()}`;
    await setDoc(doc(db, 'agent_genomes', id), {
      name: hybridName,
      parents: [parentA, parentB],
      genome: childGenome,
      timestamp: serverTimestamp()
    });

    setHybridName(`QuantResearchAgent-${Math.floor(100 + Math.random() * 900)}`);
    setBreeding(false);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CROSS BREED LAB CONTROLS */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
           <div className="flex items-center gap-2 mb-1">
             <GitFork size={14} className="text-[#00f0ff]" />
             <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">CROSS-AGENT GENOME LAB</h3>
           </div>
           <p className="text-[10px] text-slate-500 leading-normal">
             Hybridize capabilities and parameters of distinct parental agents to formulate state-persisted hybrid configurations for downstream tasks.
           </p>

           <form onSubmit={handleBreeding} className="space-y-4 font-mono text-[11px]">
             <div className="grid grid-cols-2 gap-2">
               <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase block text-[8px] font-bold">PARENT A GENOME</label>
                  <select 
                    value={parentA} 
                    onChange={e => setParentA(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none"
                  >
                     <option value="ResearchAgent-X1">ResearchAgent-X1</option>
                     <option value="SecurityAgent-Sec9">SecurityAgent-Sec9</option>
                     <option value="ManagerAgent-M1">ManagerAgent-M1</option>
                  </select>
               </div>
               <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase block text-[8px] font-bold">PARENT B GENOME</label>
                  <select 
                    value={parentB} 
                    onChange={e => setParentB(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none"
                  >
                     <option value="FinancialAgent-F7">FinancialAgent-F7</option>
                     <option value="GovernanceAgent-G2">GovernanceAgent-G2</option>
                     <option value="DeveloperAgent-Dev5">DeveloperAgent-Dev5</option>
                  </select>
               </div>
             </div>

             <div className="space-y-1.5">
                <label className="text-slate-500 block text-[8px] font-bold uppercase">OFFSPRING CODENAME</label>
                <input 
                  type="text"
                  required
                  value={hybridName}
                  onChange={e => setHybridName(e.target.value)}
                  className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none focus:border-[#00f0ff]/50"
                />
             </div>

             <button 
               type="submit"
               disabled={breeding}
               className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2"
             >
               <RefreshCw className={breeding ? 'animate-spin' : ''} size={14} />
               {breeding ? 'HYBRIDIZING GENOMES...' : 'BREED CROSS-AGENT HYBRID'}
             </button>
           </form>
        </div>

        {/* PERSISTED HYBRID SPECIES */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
                    <Users size={14} className="text-[#00f0ff]" />
                    HYBRID COGNITIVE GENOMES REGISTRY
                 </span>
                 <span className="text-[8px] text-slate-600 font-bold uppercase">{hybrids.length} SPECIES ACTIVE</span>
              </div>

              <div className="space-y-3.5 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                 {hybrids.map((hyb) => (
                    <div key={hyb.id} className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-2">
                       <div className="flex justify-between items-center pb-1.5 border-b border-white/5">
                          <span className="text-[#00f0ff] font-bold text-[10px] uppercase">{hyb.name}</span>
                          <span className="text-[8px] text-slate-500 font-bold uppercase">TIME: {hyb.timestamp}</span>
                       </div>

                       <div className="grid grid-cols-4 gap-2 text-[8px] tracking-tight font-mono text-zinc-300">
                          <div>COG: <span className="text-emerald-400 font-bold">{Math.round(hyb.genome.cognition * 100)}%</span></div>
                          <div>PLAN: <span className="text-pink-400 font-bold">{Math.round(hyb.genome.planning * 100)}%</span></div>
                          <div>MEM: <span className="text-blue-400 font-bold">{Math.round(hyb.genome.memory * 100)}%</span></div>
                          <div>CRE: <span className="text-yellow-400 font-bold">{Math.round(hyb.genome.creativity * 100)}%</span></div>
                          <div>ACC: <span className="text-indigo-400 font-bold">{Math.round(hyb.genome.accuracy * 100)}%</span></div>
                          <div>SPD: <span className="text-[#00f0ff] font-bold">{Math.round(hyb.genome.speed * 100)}%</span></div>
                          <div>SEC: <span className="text-purple-400 font-bold">{Math.round(hyb.genome.security * 100)}%</span></div>
                       </div>

                       <div className="text-[8px] text-slate-500 font-bold">
                          PARENTS: <span className="text-slate-400">{hyb.parents.join(' x ')}</span>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
