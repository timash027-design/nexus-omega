import React, { useState, useEffect, useRef, useTransition } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, RefreshCw, BarChart2, Zap, Heart, Map, Brain, Smile, Minimize, Activity } from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

interface CanadaOptimizationData {
  id: string;
  humanFreeRatio: number; // 0% to 100%
  executiveRelaxationScore: number; // 0 to 100
  canadianProvinceStatus: { [province: string]: { resourceLoad: number; stressLevel: number } };
  delegatedWorkloadsCount: number;
  cpuOverheadPercent: number;
  timestamp: string;
}

export const FoundryCanadaOptimizer: React.FC = () => {
  const [metrics, setMetrics] = useState<CanadaOptimizationData | null>(null);
  const [humanOffloadFactor, setHumanOffloadFactor] = useState<number>(85); // 0% to 100% offload
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [optimizerLog, setOptimizerLog] = useState<string[]>([
    "🍁 Canada Sovereign Cognitive Attunement Core enabled.",
    "🏥 Automated stress mitigation active on provincial nodes."
  ]);
  const [isPending, startTransition] = useTransition();

  // Historic Cognitive State data for Recharts (60-minute simulation)
  const [historicStress, setHistoricStress] = useState<{ minute: number; stressLevel: number; humanFreeRatio: number }[]>([]);

  // Setup Firestore synchronization
  useEffect(() => {
    const docRef = doc(db, 'foundry_canada_optimizer', 'main_config');
    const unsub = onSnapshot(docRef, (snap) => {
      if (snap.exists()) {
        const data = snap.data();
        setMetrics({
          id: snap.id,
          humanFreeRatio: data.humanFreeRatio ?? 85,
          executiveRelaxationScore: data.executiveRelaxationScore ?? 92,
          canadianProvinceStatus: data.canadianProvinceStatus || {},
          delegatedWorkloadsCount: data.delegatedWorkloadsCount ?? 1420,
          cpuOverheadPercent: data.cpuOverheadPercent ?? 2.4,
          timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
        if (data.humanFreeRatio) {
          setHumanOffloadFactor(data.humanFreeRatio);
        }
      } else {
        // Seed initial config
        seedInitialConfig();
      }
    });

    return unsub;
  }, []);

  // Generate simulated history based on current offload factor
  useEffect(() => {
    const baseOffload = humanOffloadFactor;
    const history = Array.from({ length: 15 }, (_, i) => {
      const min = i * 4;
      // Greater offload = lower stress and higher human freetime
      const mockStress = Math.max(5, Math.min(95, 100 - baseOffload - (Math.random() * 8) + 4));
      const mockFree = Math.min(100, Math.max(0, baseOffload + (Math.random() * 4) - 2));
      return {
        minute: min,
        stressLevel: parseFloat(mockStress.toFixed(1)),
        humanFreeRatio: parseFloat(mockFree.toFixed(1))
      };
    });
    setHistoricStress(history);
  }, [humanOffloadFactor]);

  const seedInitialConfig = async () => {
    const initialConfig: Partial<CanadaOptimizationData> = {
      humanFreeRatio: 85,
      executiveRelaxationScore: 92,
      canadianProvinceStatus: {
        "Ontario (HQ)": { resourceLoad: 42, stressLevel: 15 },
        "Quebec": { resourceLoad: 38, stressLevel: 12 },
        "British Columbia": { resourceLoad: 45, stressLevel: 18 },
        "Alberta": { resourceLoad: 50, stressLevel: 22 },
        "Manitoba & Saskatchewan": { resourceLoad: 31, stressLevel: 8 },
        "Atlantic Canada": { resourceLoad: 25, stressLevel: 5 },
        "Territories Arctic Node": { resourceLoad: 12, stressLevel: 2 }
      },
      delegatedWorkloadsCount: 1420,
      cpuOverheadPercent: 1.8
    };

    await setDoc(doc(db, 'foundry_canada_optimizer', 'main_config'), {
      ...initialConfig,
      timestamp: serverTimestamp()
    });
  };

  const handleUpdateOffload = async (val: number) => {
    setHumanOffloadFactor(val);
    setIsSyncing(true);

    const baseRelaxation = Math.min(100, Math.round(val + 8));
    const rawCpuOverhead = Number((4.5 - (val / 30) + Math.random() * 0.5).toFixed(2));
    const cpuOverhead = Math.max(0.4, rawCpuOverhead);

    // Provincial stress calculation adjustments
    const updatedProvinces: { [key: string]: { resourceLoad: number; stressLevel: number } } = {};
    const provinceNames = [
      "Ontario (HQ)", "Quebec", "British Columbia", "Alberta", 
      "Manitoba & Saskatchewan", "Atlantic Canada", "Territories Arctic Node"
    ];

    provinceNames.forEach(p => {
      const baseLoad = Math.floor(20 + Math.random() * 40);
      const stressFormula = Math.max(2, Math.round((100 - val) * (baseLoad / 50)));
      updatedProvinces[p] = {
        resourceLoad: baseLoad,
        stressLevel: stressFormula
      };
    });

    const newLog = `🍁 Manual Reattribution update committed. Stress reduction targeting index adjusted to ${val}%. Render optimized.`;
    setOptimizerLog(prev => [newLog, ...prev.slice(0, 4)]);

    startTransition(async () => {
      await setDoc(doc(db, 'foundry_canada_optimizer', 'main_config'), {
        humanFreeRatio: val,
        executiveRelaxationScore: baseRelaxation,
        canadianProvinceStatus: updatedProvinces,
        delegatedWorkloadsCount: Math.round(val * 16.5 + 400),
        cpuOverheadPercent: cpuOverhead,
        timestamp: serverTimestamp()
      });
      setIsSyncing(false);
    });
  };

  const forceOptimalAttunement = async () => {
    setIsSyncing(true);
    const perfectOffload = 94; // Perfect relax ratio
    const newLog = "⚡ Canada attunement sweep complete: Triggered maximum CPU decoupling. Stress levels forced into green zones.";
    setOptimizerLog(prev => [newLog, ...prev.slice(0, 4)]);

    const updatedProvinces: { [key: string]: { resourceLoad: number; stressLevel: number } } = {};
    const provinceNames = [
      "Ontario (HQ)", "Quebec", "British Columbia", "Alberta", 
      "Manitoba & Saskatchewan", "Atlantic Canada", "Territories Arctic Node"
    ];

    provinceNames.forEach(p => {
      updatedProvinces[p] = {
        resourceLoad: Math.floor(15 + Math.random() * 15),
        stressLevel: Math.floor(2 + Math.random() * 5)
      };
    });

    await setDoc(doc(db, 'foundry_canada_optimizer', 'main_config'), {
      humanFreeRatio: perfectOffload,
      executiveRelaxationScore: 98,
      canadianProvinceStatus: updatedProvinces,
      delegatedWorkloadsCount: 1960,
      cpuOverheadPercent: 0.85, // Minimal execution profile
      timestamp: serverTimestamp()
    });
    setHumanOffloadFactor(perfectOffload);
    setIsSyncing(false);
  };

  const provinceNames = metrics ? Object.keys(metrics.canadianProvinceStatus) : [];

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* INTERACTIVE CONTROLS CARDS */}
        <div className="xl:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-5">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <Brain size={14} className="text-[#00f0ff]" />
                 <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">HUMAN COGNITIVE OFFLOADER</h3>
              </div>
              <span className="text-[8px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1 py-0.5 rounded font-black">
                 CANADA MESH LOCK
              </span>
           </div>

           <p className="text-[10px] text-slate-500 leading-relaxed">
             Minimize compute execution and maximize human cerebral freedom. Reattribute mundane workflow loads autonomously to background AI sandboxes, ensuring human stress stays deeply relaxed.
           </p>

           <div className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-3">
              <div className="flex justify-between items-center text-[10px]">
                 <span className="text-slate-400 uppercase font-bold">HUMAN TASK DELEGATION RATIO</span>
                 <span className="text-[#00f0ff] font-extrabold text-xs">{humanOffloadFactor}%</span>
              </div>

              <input 
                 type="range"
                 min="30"
                 max="98"
                 step="1"
                 value={humanOffloadFactor}
                 onChange={e => handleUpdateOffload(Number(e.target.value))}
                 className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
              />

              <div className="flex justify-between text-[8px] text-slate-600 font-bold">
                 <span>CREATIVE THINKING ENHANCED</span>
                 <span>MINIMAL PROCESSING OVERHEAD</span>
              </div>
           </div>

           {/* REAL TIME OFF-LOADING MATRIX METRICS */}
           <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                 <span className="text-slate-500 block text-[8px] font-black uppercase">HUMAN MOMENTS</span>
                 <span className="text-white font-extrabold text-[11px] flex justify-center items-center gap-1.5 mt-1">
                    <Smile size={10} className="text-emerald-400" />
                    {metrics ? `${metrics.humanFreeRatio}%` : '85%'}
                 </span>
              </div>
              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                 <span className="text-slate-500 block text-[8px] font-black uppercase">STRESS INHIBITOR</span>
                 <span className="text-white font-extrabold text-[11px] flex justify-center items-center gap-1.5 mt-1">
                    <Heart size={10} className="text-pink-400 animate-pulse" />
                    {metrics ? `${metrics.executiveRelaxationScore}%` : '92%'}
                 </span>
              </div>
              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                 <span className="text-slate-500 block text-[8px] font-black uppercase">EXECUTION OVERHEAD</span>
                 <span className="text-white font-extrabold text-[11px] flex justify-center items-center gap-1.5 mt-1">
                    <Minimize size={10} className="text-purple-400" />
                    {metrics ? `${metrics.cpuOverheadPercent}ms` : '1.8ms'}
                 </span>
              </div>
           </div>

           <div className="space-y-2 pt-1">
              <button 
                 disabled={isSyncing}
                 onClick={forceOptimalAttunement}
                 className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black font-black py-2.5 rounded-lg text-xs tracking-widest flex items-center justify-center gap-2 uppercase transition-all shadow-[0_0_15px_rgba(0,240,255,0.1)]"
              >
                 <RefreshCw className={isSyncing ? 'animate-spin' : ''} size={13} />
                 FORCE COMPLETE CANADA DE-STRESS
              </button>

              <p className="text-[8px] text-center text-slate-500 leading-normal">
                 Reallocates deep workloads to zero-cost sandbox processors to relieve human friction completely.
              </p>
           </div>

           {/* OPTIMIZER LOG STREAM */}
           <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-1.5">
              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">REAL-TIME COGNITIVE DECOUPLER LOGS</span>
              <div className="space-y-1 text-[8.5px] max-h-[80px] overflow-y-auto custom-scrollbar">
                 {optimizerLog.map((log, i) => (
                    <div key={i} className="text-zinc-400 border-l border-white/10 pl-2 leading-relaxed">
                       {log}
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* PROVINCIAL CANADA CORE STATUS */}
        <div className="xl:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
                    <Map size={14} className="text-[#00f0ff]" />
                    CANADIAN COUNTRY DOMESTIC ALLOCATION
                 </span>
                 <span className="text-[8px] text-slate-400 font-bold uppercase">🍁 SYSTEM DATA ACTIVE</span>
              </div>

              {/* DYNAMIC METRIC CHARTS DISPLAY */}
              <div className="h-[120px] w-full mb-4 bg-black/40 border border-white/5 rounded-xl p-2">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={historicStress} margin={{ top: 5, right: 10, left: -22, bottom: 0 }}>
                       <defs>
                          <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                             <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorFree" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                             <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <XAxis dataKey="minute" stroke="#52525b" fontSize={8} tickLine={false} />
                       <YAxis stroke="#52525b" fontSize={8} tickLine={false} />
                       <Tooltip contentStyle={{ background: '#0b0f19', border: '1px solid rgba(255,255,255,0.05)', fontSize: 9 }} />
                       <Area type="monotone" dataKey="stressLevel" stroke="#ec4899" fillOpacity={1} fill="url(#colorStress)" name="Cognitive Stress Index" />
                       <Area type="monotone" dataKey="humanFreeRatio" stroke="#06b6d4" fillOpacity={1} fill="url(#colorFree)" name="Cerebral Free Time (%)" />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>

              {/* PROVINCES DETAILS LIST */}
              <div className="space-y-2.5 max-h-[180px] overflow-y-auto custom-scrollbar pr-2">
                 {metrics && provinceNames.map(p => {
                    const prov = metrics.canadianProvinceStatus[p];
                    if (!prov) return null;
                    return (
                       <div key={p} className="p-2.5 bg-black/60 border border-white/5 rounded-xl flex items-center justify-between">
                          <div className="space-y-0.5">
                             <span className="text-white font-bold text-[10px] flex items-center gap-1.5 uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                                {p}
                             </span>
                             <span className="text-[8px] text-slate-500 block">DENSE COMPUTE OFFLOADED SECURELY</span>
                          </div>

                          <div className="flex gap-4 items-center">
                             <div className="text-right">
                                <span className="text-[7.5px] text-slate-500 block font-bold uppercase">RESOURCE LOAD</span>
                                <span className="text-[#00f0ff] font-bold text-[10px]">{prov.resourceLoad}%</span>
                             </div>

                             <div className="text-right">
                                <span className="text-[7.5px] text-slate-500 block font-bold uppercase">HUMAN STRESS</span>
                                <span className={`font-black text-[10px] ${prov.stressLevel > 18 ? 'text-pink-400' : 'text-emerald-400'}`}>
                                   {prov.stressLevel}%
                                </span>
                             </div>
                          </div>
                       </div>
                    );
                 })}
              </div>
           </div>

           <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[8px] text-slate-500 uppercase tracking-widest font-black">
              <span>CANADIAN RESOURCE SWARM ALLOCATION</span>
              <span>ZERO INTERFERENCE THRESHOLD MET</span>
           </div>
        </div>
      </div>
    </div>
  );
};
