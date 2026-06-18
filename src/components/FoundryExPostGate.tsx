import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shuffle, CheckCircle, AlertTriangle, RefreshCw, Layers, TrendingUp, Cpu } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface DecisionRecord {
  id: string;
  mission: string;
  routerType: 'MISSION_ROUTER' | 'DOMAIN_ROUTER' | 'SKILL_ROUTER' | 'AGENT_ROUTER';
  selectedAgent: string;
  status: 'PENDING' | 'SUCCESS' | 'FAULT_COMPENSATED';
  criticScore: number;
  compensationApplied?: string;
  timestamp: string;
}

export const FoundryExPostGate: React.FC = () => {
  const [decisions, setDecisions] = useState<DecisionRecord[]>([]);
  const [missionInput, setMissionInput] = useState('');
  const [routerSelection, setRouterSelection] = useState<'MISSION_ROUTER' | 'DOMAIN_ROUTER' | 'SKILL_ROUTER' | 'AGENT_ROUTER'>('MISSION_ROUTER');
  const [agentInput, setAgentInput] = useState('Sovereign-F1');
  const [isRouting, setIsRouting] = useState(false);

  // Sync with Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'routing_decisions'), (snap) => {
      const List: DecisionRecord[] = [];
      snap.forEach(d => {
        const data = d.data();
        List.push({
          id: d.id,
          mission: data.mission || '',
          routerType: data.routerType || 'MISSION_ROUTER',
          selectedAgent: data.selectedAgent || '',
          status: data.status || 'SUCCESS',
          criticScore: data.criticScore ?? 0.85,
          compensationApplied: data.compensationApplied || '',
          timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
      });

      if (List.length === 0) {
        seedDefaultDecisions();
      } else {
        setDecisions(List.sort((a, b) => b.id.localeCompare(a.id)));
      }
    });
    return unsub;
  }, []);

  const seedDefaultDecisions = async () => {
    const defaults: Partial<DecisionRecord>[] = [
      { mission: "Stress-test balance sheets during peak volatility", routerType: "MISSION_ROUTER", selectedAgent: "Sovereign-F1", status: "FAULT_COMPENSATED", criticScore: 0.52, compensationApplied: "Redirect computed matrix weights through Pythagoras-R3" },
      { mission: "Filter regional NLP ex-post prison-break vectors", routerType: "SKILL_ROUTER", selectedAgent: "Sentinel-S2", status: "SUCCESS", criticScore: 0.98 }
    ];

    for (let i = 0; i < defaults.length; i++) {
      const id = `route-${Date.now()}-${i}`;
      await setDoc(doc(db, 'routing_decisions', id), {
        ...defaults[i],
        timestamp: serverTimestamp()
      });
    }
  };

  const executeAdaptiveRouting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!missionInput.trim()) return;

    setIsRouting(true);
    const id = `route-${Date.now()}`;
    
    // Simulate scoring and ex-post compensations
    const criticScore = 0.4 + Math.random() * 0.6;
    const isFault = criticScore < 0.7;
    const status = isFault ? 'FAULT_COMPENSATED' : 'SUCCESS';
    const compensationApplied = isFault 
      ? `Gate triggered ex-post override: rerouted via secondary neural pathway node`
      : '';

    await setDoc(doc(db, 'routing_decisions', id), {
      mission: missionInput,
      routerType: routerSelection,
      selectedAgent: agentInput,
      status,
      criticScore,
      compensationApplied,
      timestamp: serverTimestamp()
    });

    setMissionInput('');
    setIsRouting(false);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* INPUT FORM */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <Shuffle size={14} className="text-[#00f0ff]" />
            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">EX-POST ADAPTIVE ROUTING</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
            This module represents Phase 1 & 2. Incoming prompts are parsed by the 4-Level Router Hierarchy, evaluated post-execution by the Critic Area, and if threshold falls below 0.70, autonomous Ex-Post compensation adjustments are triggered.
          </p>

          <form onSubmit={executeAdaptiveRouting} className="space-y-4 font-mono text-[11px]">
             <div className="space-y-1.5">
               <label className="text-slate-500 uppercase tracking-widest block text-[9px]">TARGET MISSION SPECIFICATION</label>
               <input 
                 type="text"
                 required
                 value={missionInput}
                 onChange={e => setMissionInput(e.target.value)}
                 className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none focus:border-[#00f0ff]/50"
                 placeholder="e.g. Map regulatory sandbox parameters..."
               />
             </div>

             <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-widest block text-[9px]">ROUTER HIERARCHY LAYER</label>
                  <select 
                    value={routerSelection}
                    onChange={e => setRouterSelection(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-2 py-1.5 text-white outline-none"
                  >
                     <option value="MISSION_ROUTER">1. Mission Router</option>
                     <option value="DOMAIN_ROUTER">2. Domain Router</option>
                     <option value="SKILL_ROUTER">3. Skill Router</option>
                     <option value="AGENT_ROUTER">4. Agent Router</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                   <label className="text-slate-500 uppercase tracking-widest block text-[9px]">DESIGNATED PRIMARY TARGET</label>
                   <select 
                     value={agentInput}
                     onChange={e => setAgentInput(e.target.value)}
                     className="w-full bg-black/60 border border-white/10 rounded-lg px-2 py-1.5 text-white outline-none"
                   >
                     <option value="Sovereign-F1">Sovereign-F1 (Quant)</option>
                     <option value="Sentinel-S2">Sentinel-S2 (Audit)</option>
                     <option value="Pythagoras-R3">Pythagoras-R3 (Semantic)</option>
                   </select>
                </div>
             </div>

             <button 
               type="submit"
               disabled={isRouting}
               className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2"
             >
               <RefreshCw className={isRouting ? 'animate-spin' : ''} size={14} />
               ROUTE & PROFILE POST-COMPENSATION
             </button>
          </form>
        </div>

        {/* DECISION RECORDS FEEDBACK */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                    <Layers size={14} className="text-[#00f0ff]" />
                    ROUTING OUTCOMES & ADAPTIVITY MATRIX
                 </span>
                 <span className="text-[8px] text-slate-600 font-bold uppercase">{decisions.length} TRACKED PROCESSES</span>
              </div>

              <div className="space-y-3 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                 {decisions.map((dec) => (
                    <div key={dec.id} className="p-3 bg-black/50 border border-white/5 rounded-xl space-y-1.5">
                       <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="text-[#00f0ff] font-bold text-[10px] uppercase">{dec.mission}</span>
                            <div className="flex gap-2 text-[8px] text-slate-500">
                               <span>ROUTER: <b>{dec.routerType}</b></span>
                               <span>ASSIGNED: <b>{dec.selectedAgent}</b></span>
                               <span>TIME: <b>{dec.timestamp}</b></span>
                            </div>
                          </div>

                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${
                            dec.status === 'SUCCESS' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400 animate-pulse'
                          }`}>
                            {dec.status}
                          </span>
                       </div>

                       <div className="flex gap-4 items-center">
                          <div className="text-[9px] text-slate-600 uppercase font-bold flex items-center gap-1">
                             Critic Quality Score:  
                             <span className={dec.criticScore >= 0.7 ? 'text-emerald-400' : 'text-amber-400'}>
                                {Math.round(dec.criticScore * 100)}%
                             </span>
                          </div>
                       </div>

                       {dec.compensationApplied && (
                          <div className="p-2 bg-amber-500/5 text-amber-400/90 border border-amber-500/20 rounded font-mono text-[9px] flex items-start gap-1.5">
                             <AlertTriangle size={12} className="shrink-0 mt-0.5" />
                             <span>COMPENSATION: {dec.compensationApplied}</span>
                          </div>
                       )}
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
