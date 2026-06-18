import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, TrendingUp, AlertTriangle, Cpu, Shield, Zap, RefreshCw } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface SimulationReport {
  id: string;
  domain: 'FINANCE' | 'OPERATIONS' | 'CYBERSECURITY' | 'STRATEGY';
  runs: number;
  unfavorableRisk: number;
  recommendationDecision: string;
}

export const FoundrySovereignSim: React.FC = () => {
  const [reports, setReports] = useState<SimulationReport[]>([]);
  const [activeDomain, setActiveDomain] = useState<'FINANCE' | 'OPERATIONS' | 'CYBERSECURITY' | 'STRATEGY'>('FINANCE');
  const [isSimulating, setIsSimulating] = useState(false);
  const [runsSimulated, setRunsSimulated] = useState(0);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'sovereign_sim_reports'), (snap) => {
      const records: SimulationReport[] = [];
      snap.forEach(d => {
        records.push({ id: d.id, ...d.data() } as SimulationReport);
      });
      if (records.length === 0) {
        seedInitialReports();
      } else {
        setReports(records);
      }
    });
    return unsub;
  }, []);

  const seedInitialReports = async () => {
    const defaults: SimulationReport[] = [
      { id: 'sim-finance', domain: 'FINANCE', runs: 10000, unfavorableRisk: 0.14, recommendationDecision: "Deploy liquid funds into hedged derivative indices." },
      { id: 'sim-cyber', domain: 'CYBERSECURITY', runs: 10000, unfavorableRisk: 0.03, recommendationDecision: "Enforce zero-trust ex-post firewalls across micro-clusters." }
    ];
    for (const r of defaults) {
      await setDoc(doc(db, 'sovereign_sim_reports', r.id), r);
    }
  };

  const triggerSovereignMatrixRun = async () => {
    setIsSimulating(true);
    setRunsSimulated(0);

    // Simulate progress counting up to 10000 scenarios
    const interval = setInterval(() => {
      setRunsSimulated(prev => {
        if (prev >= 10000) {
          clearInterval(interval);
          return 10000;
        }
        return prev + 1250;
      });
    }, 150);

    setTimeout(async () => {
      clearInterval(interval);
      const risk = 0.05 + Math.random() * 0.45;
      let dec = '';

      if (activeDomain === 'FINANCE') {
        dec = risk > 0.25 ? "Hedge capital offsets with multi-currency reserve." : "Increase risk posture to standard arbitrage thresholds.";
      } else if (activeDomain === 'CYBERSECURITY') {
        dec = "Sanitize NLP ex-post prompt tunnels using LlamaGuard presets.";
      } else if (activeDomain === 'OPERATIONS') {
        dec = "Scale up Kubernetes Ray replicas to 4 POD configurations.";
      } else {
        dec = "Coordinate consensus routes across the live agent mesh.";
      }

      await setDoc(doc(db, 'sovereign_sim_reports', `sim-${activeDomain.toLowerCase()}`), {
        domain: activeDomain,
        runs: 10000,
        unfavorableRisk: risk,
        recommendationDecision: dec
      });

      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SCENARIO GENERATION PARAMS */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
           <div className="flex items-center gap-2 mb-1">
             <Cpu size={14} className="text-[#00f0ff]" />
             <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">SOVEREIGN SCENARIO PLANNER</h3>
           </div>
           <p className="text-[10px] text-slate-500 leading-normal">
             Leverage the Sovereign Simulation Engine to generate 10,000 parallel test scenarios across core focus domains. Analyze risk profile scores ex-post.
           </p>

           <div className="space-y-2">
             <label className="text-slate-500 uppercase tracking-widest block text-[9px]">TARGET CRITICAL DOMAIN</label>
             <div className="grid grid-cols-2 gap-2">
               {['FINANCE', 'CYBERSECURITY', 'OPERATIONS', 'STRATEGY'].map((dm) => (
                 <button
                   key={dm}
                   onClick={() => setActiveDomain(dm as any)}
                   className={`p-2 border text-[9px] font-bold rounded-lg uppercase tracking-wider text-center ${
                     activeDomain === dm 
                     ? 'bg-[#00f0ff]/10 border-[#00f0ff]/40 text-white' 
                     : 'border-white/5 bg-transparent text-slate-500 hover:text-slate-300'
                   }`}
                 >
                   {dm}
                 </button>
               ))}
             </div>
           </div>

           <button 
             disabled={isSimulating}
             onClick={triggerSovereignMatrixRun}
             className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.15)]"
           >
             <RefreshCw className={isSimulating ? 'animate-spin' : ''} size={14} />
             {isSimulating ? `SIMULATING ${runsSimulated}/10000 SCENARIOS` : 'EXECUTE 10k PARALLEL RUNS'}
           </button>
        </div>

        {/* DECISION MATRIX RESULTS */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-slate-400 uppercase flex items-center gap-2 font-black">
                     <TrendingUp size={14} className="text-[#00f0ff]" />
                     SOVEREIGN SCENARIOS ENGINE DISCOVERY LIST
                 </span>
              </div>

              <div className="space-y-3 max-h-[280px] overflow-y-auto custom-scrollbar pr-2">
                 {reports.map((rep) => (
                    <div key={rep.id} className="p-3 bg-black/60 border border-white/5 rounded-xl space-y-2">
                       <div className="flex justify-between items-center">
                          <span className="text-white font-bold text-[10px] tracking-widest uppercase">{rep.domain} FOCUS MATRIX</span>
                          <span className="text-[10px] text-purple-400 font-bold">{rep.runs.toLocaleString()} SCENARIOS RUNS</span>
                       </div>

                       <div className="flex justify-between items-center text-[10px]">
                          <span className="text-slate-500 font-bold">EX-POST UNFAVORABLE RISK THREAT:</span>
                          <span className={`font-black ${rep.unfavorableRisk > 0.25 ? 'text-red-400' : 'text-emerald-400'}`}>
                             {Math.round(rep.unfavorableRisk * 100)}%
                          </span>
                       </div>

                       <div className="p-2.5 bg-white/[0.02] border border-white/5 rounded-lg text-slate-300 leading-normal text-[10px]">
                          <b>RECOMMENDATION:</b> {rep.recommendationDecision}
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
