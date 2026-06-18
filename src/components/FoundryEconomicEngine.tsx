import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DollarSign, BarChart2, TrendingUp, ShieldAlert, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface FinancialMetrics {
  id: string;
  taskName: string;
  allocatedBudget: number;
  expectedROI: number;
  actualCost: number;
  estimatedRevenue: number;
  riskRating: 'LOW' | 'MEDIUM' | 'HIGH';
  opportunityScore: number; // 0 to 1
  timestamp: string;
}

export const FoundryEconomicEngine: React.FC = () => {
  const [metrics, setMetrics] = useState<FinancialMetrics[]>([]);
  const [taskName, setTaskName] = useState('');
  const [budget, setBudget] = useState(5000);
  const [riskValue, setRiskValue] = useState<'LOW' | 'MEDIUM' | 'HIGH'>('MEDIUM');
  const [opportunity, setOpportunity] = useState(0.85);
  const [isCalculating, setIsCalculating] = useState(false);

  // Sync state in real time with Firestore
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'foundry_economic_metrics'), (snap) => {
      const items: FinancialMetrics[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        items.push({
          id: docSnap.id,
          taskName: d.taskName || '',
          allocatedBudget: d.allocatedBudget ?? 0,
          expectedROI: d.expectedROI ?? 0,
          actualCost: d.actualCost ?? 0,
          estimatedRevenue: d.estimatedRevenue ?? 0,
          riskRating: d.riskRating || 'MEDIUM',
          opportunityScore: d.opportunityScore ?? 0.8,
          timestamp: d.timestamp?.toDate ? d.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
      });

      if (items.length === 0) {
        seedInitialEconomicData();
      } else {
        setMetrics(items.sort((a, b) => b.id.localeCompare(a.id)));
      }
    });

    return unsub;
  }, []);

  const seedInitialEconomicData = async () => {
    const defaults: Partial<FinancialMetrics>[] = [
      { taskName: "Compute Sovereign Sandbox Parallel Shard Runs", allocatedBudget: 12000, expectedROI: 2.45, actualCost: 11200, estimatedRevenue: 27440, riskRating: "MEDIUM", opportunityScore: 0.92 },
      { taskName: "Ex-Post Jailbreak Prompt Scans for Ontario Cluster", allocatedBudget: 4500, expectedROI: 1.88, actualCost: 4100, estimatedRevenue: 7700, riskRating: "LOW", opportunityScore: 0.84 }
    ];

    for (let i = 0; i < defaults.length; i++) {
      const id = `eco-${Date.now()}-${i}`;
      await setDoc(doc(db, 'foundry_economic_metrics', id), {
        ...defaults[i],
        timestamp: serverTimestamp()
      });
    }
  };

  const handleProcessEconomicAssessment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;

    setIsCalculating(true);
    const id = `eco-${Date.now()}`;

    // Compute synthetic outputs
    const actualCost = budget * (0.9 + Math.random() * 0.2);
    const ROI = 1.2 + Math.random() * 2.1;
    const estimatedRevenue = actualCost * ROI;

    await setDoc(doc(db, 'foundry_economic_metrics', id), {
      taskName,
      allocatedBudget: budget,
      expectedROI: Number(ROI.toFixed(2)),
      actualCost: Math.round(actualCost),
      estimatedRevenue: Math.round(estimatedRevenue),
      riskRating: riskValue,
      opportunityScore: Number(opportunity.toFixed(3)),
      timestamp: serverTimestamp()
    });

    setTaskName('');
    setIsCalculating(false);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ECONOMIC AUDIT FORM */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign size={14} className="text-[#00f0ff]" />
            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase font-sans">ECONOMIC REASONING MATRIX</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
            Analyze raw system workload parameters against financial heuristics. Assess allocated capital, projected ROI, real-time compute cost profiles, and opportunity coefficients.
          </p>

          <form onSubmit={handleProcessEconomicAssessment} className="space-y-4 font-mono text-[11px]">
             <div className="space-y-1.5">
               <label className="text-slate-500 uppercase tracking-widest block text-[9px]">MISSION OR TASK NOMENCLATURE</label>
               <input 
                 type="text"
                 required
                 value={taskName}
                 onChange={e => setTaskName(e.target.value)}
                 className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none focus:border-[#00f0ff]/50"
                 placeholder="e.g. Swarm Arbitration Protocol..."
               />
             </div>

             <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-widest block text-[9px]">CAPITAL BUDGET ($)</label>
                  <input 
                    type="number"
                    value={budget}
                    onChange={e => setBudget(Number(e.target.value))}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 uppercase tracking-widest block text-[9px]">RISK CLASSIFICATION</label>
                  <select 
                    value={riskValue}
                    onChange={e => setRiskValue(e.target.value as any)}
                    className="w-full bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-white outline-none"
                  >
                     <option value="LOW">LOW THREAT</option>
                     <option value="MEDIUM">MEDIUM VULNERABLE</option>
                     <option value="HIGH">HIGH EXPOSURE</option>
                  </select>
                </div>
             </div>

             <div className="space-y-1.5">
                <div className="flex justify-between text-[9px]">
                   <span className="text-slate-500 uppercase">OPPORTUNITY DENSITY</span>
                   <span className="text-amber-400 font-bold">{Math.round(opportunity * 100)}%</span>
                </div>
                <input 
                   type="range"
                   min="0.1"
                   max="1"
                   step="0.05"
                   value={opportunity}
                   onChange={e => setOpportunity(Number(e.target.value))}
                   className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                />
             </div>

             <button 
               type="submit"
               disabled={isCalculating}
               className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2 uppercase transition-all"
             >
               <RefreshCw className={isCalculating ? 'animate-spin' : ''} size={14} />
               REASON FINANCIAL VIABILITY
             </button>
          </form>
        </div>

        {/* FINANCIAL RECORDS OUTPUT */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2">
                    <BarChart2 size={14} className="text-[#00f0ff]" />
                    ACTIVE ECONOMIC LOGS & ROI LEDGER
                 </span>
                 <span className="text-[8px] text-slate-600 font-bold uppercase">{metrics.length} PARSED ACCOUNTS</span>
              </div>

              <div className="space-y-3.5 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                 {metrics.map((m) => (
                    <div key={m.id} className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-2">
                       <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="text-white font-bold text-[10px] uppercase block truncate max-w-[280px]">{m.taskName}</span>
                            <span className="text-[8px] text-slate-500 font-bold uppercase block">COMPUTED: {m.timestamp}</span>
                          </div>
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${
                             m.riskRating === 'LOW' ? 'bg-emerald-500/10 text-emerald-400' :
                             m.riskRating === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400' :
                             'bg-red-500/10 text-red-400 animate-pulse'
                          }`}>
                             {m.riskRating} RISK
                          </span>
                       </div>

                       <div className="grid grid-cols-3 gap-2 text-[10px]">
                          <div className="p-1 px-2 border border-white/5 bg-white/5 rounded">
                             <span className="text-slate-600 font-bold block text-[8px]">BUDGET:</span>
                             <span className="text-white font-bold">${m.allocatedBudget.toLocaleString()}</span>
                          </div>
                          <div className="p-1 px-2 border border-white/5 bg-white/5 rounded">
                             <span className="text-slate-600 font-bold block text-[8px]">EST. REVENUE:</span>
                             <span className="text-[#00f0ff] font-bold">${m.estimatedRevenue.toLocaleString()}</span>
                          </div>
                          <div className="p-1 px-2 border border-white/5 bg-white/5 rounded">
                             <span className="text-slate-600 font-bold block text-[8px]">EXPECTED ROI:</span>
                             <span className="text-purple-400 font-extrabold">{m.expectedROI}x</span>
                          </div>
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
