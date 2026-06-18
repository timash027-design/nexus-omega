import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, TrendingUp, FlaskConical, Dna, ArrowUpRight, 
  Target, Activity, Layers, Boxes, RefreshCw, BarChart3,
  Cpu, Database, Sparkles, Orbit, Gauge
} from 'lucide-react';
import { CapabilityMutationUnit, ECAMetrics } from '../types/eca';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function ECADashboard() {
  const [metrics, setMetrics] = useState<ECAMetrics>({
    eca: 14.28,
    ecar: 2.15,
    multiplier: 3.82,
    compoundingFactor: 1.15,
    futureCapacityEstimate: 852000000,
    resourceEfficiency: 0.92
  });

  const [mutations] = useState<CapabilityMutationUnit[]>([
    {
      id: 'CMU-RECURSIVE-01',
      sourceAssetId: 'ASSET-PRED-MAINT',
      mutationType: 'CAPABILITY_EXPANSION',
      capabilityAdded: 'Autonomous Fault Rectification',
      performanceDelta: 12.4,
      futureImpactScore: 92,
      adoptionThreshold: 0.4,
      survivalProbability: 0.95,
      timestamp: Date.now() - 5000000
    },
    {
      id: 'CMU-STRAT-09',
      sourceAssetId: 'ASSET-ENRG-GRID',
      mutationType: 'LOGIC_MUTATION',
      capabilityAdded: 'Multi-Step Strategic Anticipation',
      performanceDelta: 18.2,
      futureImpactScore: 88,
      adoptionThreshold: 0.35,
      survivalProbability: 0.89,
      timestamp: Date.now() - 12000000
    }
  ]);

  const chartData = [
    { time: 'T-10', eca: 10.2, capacity: 500 },
    { time: 'T-9', eca: 10.8, capacity: 540 },
    { time: 'T-8', eca: 11.1, capacity: 580 },
    { time: 'T-7', eca: 11.5, capacity: 620 },
    { time: 'T-6', eca: 12.2, capacity: 660 },
    { time: 'T-5', eca: 12.8, capacity: 710 },
    { time: 'T-4', eca: 13.4, capacity: 750 },
    { time: 'T-3', eca: 13.9, capacity: 790 },
    { time: 'T-2', eca: 14.1, capacity: 820 },
    { time: 'T-1', eca: 14.2, capacity: 852 },
  ];

  return (
    <div id="eca-dashboard-container" className="p-10 bg-zinc-950 text-white min-h-screen space-y-12 font-sans selection:bg-indigo-500/30">
      {/* Header with ECA Focus */}
      <div className="flex justify-between items-center border-b border-zinc-900 pb-12">
        <div className="flex items-center gap-8">
           <div className="w-20 h-20 bg-indigo-600 rounded-[32px] flex items-center justify-center shadow-[0_0_50px_rgba(79,70,229,0.3)]">
              <Zap size={40} className="text-white fill-white animate-pulse" />
           </div>
           <div>
              <h1 className="text-6xl font-black uppercase tracking-tighter italic">ECA ACCELERATOR</h1>
              <p className="text-zinc-500 font-mono text-sm tracking-[0.4em] mt-2 underline decoration-zinc-800">EVOLUTION CAPABILITY ACCELERATION™ ENGINE</p>
           </div>
        </div>
        
        <div className="flex gap-16">
           <HeaderMetric label="ECA Multiplier" val={`${metrics.multiplier.toFixed(2)}x`} sub="COMPOUND_EFFICIENCY" />
           <HeaderMetric label="Acceleration Rate" val={`+${metrics.ecar.toFixed(2)}%`} sub="ECAR_QUOTIENT" />
           <HeaderMetric label="Survival Prob" val="94.2%" sub="MUTATION_RETAIN" />
        </div>
      </div>

      {/* Main Acceleration Matrix */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        
        {/* Left: Key Metrics & Resources */}
        <div id="eca-metrics-sidebar" className="xl:col-span-4 space-y-8">
           <div className="p-10 bg-zinc-900 border border-zinc-800 rounded-[48px] space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
                 <Orbit size={160} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-3">
                 <Gauge size={16} className="text-indigo-500" /> Current Trajectory
              </h3>
              
              <div className="space-y-12">
                 <BigMetric label="ECA INDEX" val={metrics.eca.toFixed(2)} unit="PTS" color="text-indigo-400" />
                 <BigMetric label="FUTURE CAPACITY" val={`${(metrics.futureCapacityEstimate / 1e6).toFixed(0)}M`} unit="INT_UNITS" color="text-emerald-400" />
              </div>

              <div className="pt-8 border-t border-zinc-800 space-y-6">
                 <div className="flex justify-between items-center text-[10px] uppercase font-black text-zinc-500 tracking-widest">
                    <span>Resource Efficiency</span>
                    <span className="text-white">{(metrics.resourceEfficiency * 100).toFixed(1)}%</span>
                 </div>
                 <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${metrics.resourceEfficiency * 100}%` }} className="h-full bg-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
                 </div>
              </div>
           </div>

           <div className="p-8 bg-indigo-600 rounded-[40px] text-white space-y-4 shadow-[0_20px_50px_rgba(79,70,229,0.3)] group hover:scale-[1.02] transition-transform">
              <div className="flex justify-between items-center">
                 <Sparkles size={24} />
                 <ArrowUpRight size={24} />
              </div>
              <h4 className="text-2xl font-black uppercase italic tracking-tighter leading-none">Compounding Intelligence</h4>
              <p className="text-xs text-indigo-100 font-medium leading-relaxed">
                 NEXUS OMEGA™ is currently operating in "Self-Recursive" mode, where each capability mutation decreases future unit cost of intelligence by 0.12%.
              </p>
           </div>
        </div>

        {/* Center: Charts & Future Projection */}
        <div id="eca-visualization-main" className="xl:col-span-8 space-y-10">
           <div className="p-10 bg-zinc-900 border border-zinc-800 rounded-[60px] space-y-8">
              <div className="flex justify-between items-center">
                 <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500">Capability Growth Curve</h3>
                 <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-indigo-500" />
                       <span className="text-[10px] font-black uppercase text-zinc-400">ECA</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-emerald-500" />
                       <span className="text-[10px] font-black uppercase text-zinc-400">Capacity</span>
                    </div>
                 </div>
              </div>

              <div className="h-[350px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                       <defs>
                          <linearGradient id="colorEca" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                             <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <XAxis dataKey="time" stroke="#3f3f46" fontSize={10} axisLine={false} tickLine={false} />
                       <Tooltip 
                          contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '12px' }}
                          itemStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }}
                       />
                       <Area type="monotone" dataKey="eca" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorEca)" />
                       <Area type="monotone" dataKey="capacity" stroke="#10b981" strokeWidth={2} fillOpacity={0} />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </div>

           {/* Capability Mutation Units */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {mutations.map(cmu => (
                <div key={cmu.id} className="p-8 bg-zinc-900/50 border border-zinc-900 rounded-[40px] space-y-6 hover:bg-zinc-900 transition-colors border-l-4 border-l-indigo-600">
                   <div className="flex justify-between items-start">
                      <div>
                         <div className="text-[8px] text-indigo-400 font-black uppercase tracking-widest mb-1">CAPABILITY_MUTATION</div>
                         <h4 className="text-xl font-black italic tracking-tighter uppercase">{cmu.capabilityAdded}</h4>
                      </div>
                      <div className="text-right">
                         <div className="text-[8px] text-zinc-600 uppercase font-bold">Future Impact</div>
                         <div className="text-lg font-black text-white">{cmu.futureImpactScore} / 100</div>
                      </div>
                   </div>
                   
                   <div className="flex gap-8 border-t border-zinc-800 pt-6">
                      <SmallStat label="Perf Delta" val={`+${cmu.performanceDelta}%`} color="text-emerald-400" />
                      <SmallStat label="Survival" val={`${(cmu.survivalProbability * 100).toFixed(0)}%`} />
                      <SmallStat label="Adoption" val="HIGH" color="text-indigo-400" />
                   </div>

                   <p className="text-[10px] text-zinc-500 italic leading-relaxed border-l border-zinc-800 pl-4 py-1">
                      Mutation successfully transitioned from simulated environment to distributed production fabric.
                   </p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

function HeaderMetric({ label, val, sub }: any) {
  return (
    <div className="text-right space-y-1">
      <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-black leading-none">{label}</div>
      <div className="text-3xl font-black tracking-tighter text-white">{val}</div>
      <div className="text-[8px] text-zinc-700 font-mono tracking-widest font-bold uppercase">{sub}</div>
    </div>
  );
}

function BigMetric({ label, val, unit, color }: any) {
  return (
    <div className="space-y-1">
       <div className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-black">{label}</div>
       <div className="flex items-baseline gap-3">
          <div className={`text-6xl font-black italic tracking-tighter ${color}`}>{val}</div>
          <div className="text-xs font-black text-zinc-600 uppercase">{unit}</div>
       </div>
    </div>
  );
}

function SmallStat({ label, val, color = 'text-white' }: any) {
  return (
    <div>
      <div className="text-[8px] text-zinc-600 uppercase font-black tracking-widest mb-1">{label}</div>
      <div className={`text-xs font-black uppercase ${color}`}>{val}</div>
    </div>
  );
}
