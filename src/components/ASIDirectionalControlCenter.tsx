import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, ShieldCheck, Activity, Cpu, Database, 
  Binary, GitBranch, Search, FlaskConical, Boxes, 
  Eye, TrendingUp, Landmark, Layers, Globe, 
  Brain, Hexagon, Terminal, Server, Satellite, 
  Microchip, Radio, Wifi, Settings, Bell, Maximize2
} from 'lucide-react';

export default function ASIDirectionalControlCenter() {
  const [activeSegment, setActiveSegment] = useState<'METRICS' | 'DIAGNOSTICS' | 'TRAJECTORIES'>('METRICS');
  const [telemetry, setTelemetry] = useState<string[]>([]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const logs = [
        `SYSCAP_SYNC_COMPLETE :: NODE_${Math.floor(Math.random() * 999)}`,
        `RECURSIVE_EXPANSION_STABLE :: DEPTH_142`,
        `CROSS_DOMAIN_TRANSFER_INIT :: ENERGY -> LOGISTICS`,
        `CAUSAL_PARITY_VERIFIED :: AGENT_GOV_1`,
        `STRATEGIC_PULL_DETECTION :: T_01_REACTIVE`,
        `KNOWLEDGE_CAPITAL_VALUATION :: $42.1B -> $42.2B`
      ];
      setTelemetry(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev].slice(0, 8));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-10 bg-black text-white min-h-screen space-y-12 font-sans selection:bg-amber-500/30 selection:text-black">
      {/* Supercomputer Header */}
      <div className="flex justify-between items-start border-b border-zinc-900 pb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 bg-amber-500 blur-xl opacity-20 animate-pulse" />
              <div className="relative p-4 bg-amber-500 rounded-3xl text-black shadow-[0_0_40px_rgba(245,158,11,0.3)]">
                <Hexagon size={40} strokeWidth={3} />
              </div>
            </div>
            <div>
              <h1 className="text-7xl font-black uppercase tracking-tighter italic leading-none">ASI DIRECTIONAL</h1>
              <p className="text-zinc-500 font-mono text-sm tracking-[0.5em] mt-2 uppercase flex items-center gap-3">
                <Server size={14} /> Supercomputer Infrastructure // Omni-Domain Kernel
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-12">
          <StatBox label="Evolution Velocity" value="+1.24%" sub="PER_CYCLE" color="text-amber-500" />
          <StatBox label="Causal Parity" value="99.2%" sub="GLOBAL_SYNC" color="text-emerald-500" />
          <StatBox label="Autonomous Pull" value="88.4%" sub="STRATEGIC_GOAL" color="text-indigo-500" />
        </div>
      </div>

      {/* Main Control Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        
        {/* Left Side: System Telemetry & Logs */}
        <div className="xl:col-span-3 space-y-8">
          <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[40px] space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                <Terminal size={16} /> Kernel Logs
              </h3>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            <div className="space-y-3 font-mono">
              <AnimatePresence initial={false}>
                {telemetry.map((log, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-[10px] text-zinc-500 border-l border-zinc-800 pl-3 py-1"
                  >
                    {log}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-[40px] space-y-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <Radio size={120} />
            </div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-500">Node Sync Topology</h3>
            <div className="flex flex-wrap gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(node => (
                <div key={node} className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                   <div className="absolute inset-x-0 bottom-0 h-[2px] bg-amber-500/50 animate-shimmer" />
                   <Globe size={18} className="text-zinc-600 group-hover:text-amber-500 transition-colors" />
                </div>
              ))}
            </div>
            <p className="text-[10px] text-zinc-600 font-bold leading-relaxed">
              Global synchronization active across 8 primary industrial clusters. Causal propagation delay: <span className="text-white">12ms</span>.
            </p>
          </div>
        </div>

        {/* Center: The Core Intelligence Visualizer */}
        <div className="xl:col-span-6 space-y-10">
          <div className="relative p-12 bg-zinc-900 border border-zinc-800 rounded-[60px] overflow-hidden min-h-[600px] flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_70%)]" />
            
            <div className="relative z-10 flex justify-between items-start">
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter italic">ASI Central Core</h2>
                <div className="flex gap-4 mt-2">
                  <span className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[8px] font-black uppercase tracking-widest text-zinc-500">Recursive Mode v9.2</span>
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-[8px] font-black uppercase tracking-widest text-amber-500">Directional High-Pull</span>
                </div>
              </div>
              <Maximize2 size={24} className="text-zinc-700 hover:text-white transition-colors cursor-pointer" />
            </div>

            {/* Simulated 3D Core */}
            <div className="relative flex-1 flex items-center justify-center">
               <motion.div 
                 animate={{ rotate: 360 }}
                 transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                 className="relative w-80 h-80"
               >
                 <div className="absolute inset-0 border-4 border-zinc-800/30 rounded-full border-t-amber-500/50" />
                 <div className="absolute inset-10 border border-zinc-800/30 rounded-full border-b-blue-500/50 animate-pulse" />
                 <div className="absolute inset-20 border-2 border-zinc-900 rounded-full flex items-center justify-center">
                    <Brain size={80} strokeWidth={1} className="text-zinc-500 animate-pulse" />
                 </div>
               </motion.div>
               {/* Orbital Particles */}
               {[...Array(6)].map((_, i) => (
                 <motion.div 
                  key={i}
                  animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                  transition={{ duration: 15 + i * 5, repeat: Infinity, ease: 'linear' }}
                  className="absolute"
                  style={{ width: 400 + i * 60, height: 400 + i * 60 }}
                 >
                   <div className="w-2 h-2 bg-amber-500/30 rounded-full absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                 </motion.div>
               ))}
            </div>

            <div className="relative z-10 grid grid-cols-3 gap-12 pt-10 border-t border-zinc-800/50">
               <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                     <Microchip size={14} className="text-amber-500" /> Computing Logic
                  </div>
                  <div className="text-2xl font-black tracking-tighter">94.8% EFF</div>
               </div>
               <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                     <Satellite size={14} className="text-blue-500" /> Signal Fidelity
                  </div>
                  <div className="text-2xl font-black tracking-tighter underline decoration-zinc-800 underline-offset-8 decoration-4">MAXIMAL</div>
               </div>
               <div>
                  <div className="text-[10px] text-zinc-500 uppercase font-black tracking-widest mb-2 flex items-center gap-2">
                     <Wifi size={14} className="text-emerald-500" /> Mesh Integrity
                  </div>
                  <div className="text-2xl font-black tracking-tighter">100% SYNC</div>
               </div>
            </div>
          </div>
        </div>

        {/* Right Side: Directional Trajectories */}
        <div className="xl:col-span-3 space-y-8">
           <div className="p-10 bg-zinc-900/40 border border-zinc-800 rounded-[48px] space-y-10">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 flex items-center gap-3">
                 <Radio size={16} className="text-indigo-500" /> Evolution Path
              </h3>
              
              <div className="space-y-10">
                 <TrajectoryCard 
                    label="Semantic Depth" 
                    current={76} 
                    target={100} 
                    sub="DOMAIN_SYNTHESIS"
                    icon={Binary}
                 />
                 <TrajectoryCard 
                    label="Autonomy Engine" 
                    current={88} 
                    target={100} 
                    sub="SELF_TASKING"
                    icon={GitBranch}
                 />
                 <TrajectoryCard 
                    label="Causal Parity" 
                    current={99} 
                    target={100} 
                    sub="REALITY_ANCHOR"
                    icon={Activity}
                 />
              </div>

              <div className="pt-6 border-t border-zinc-800">
                 <div className="flex items-center gap-4 p-5 bg-indigo-500/5 border border-indigo-500/20 rounded-3xl group hover:border-indigo-500/50 transition-all">
                    <Radio className="text-indigo-500 animate-pulse" size={24} />
                    <div>
                       <div className="text-[8px] font-black uppercase tracking-widest text-zinc-600 mb-1">ASI Pull Direction</div>
                       <div className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Global Industrial Parity</div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="p-8 bg-zinc-950 border border-zinc-800 rounded-[40px] flex items-center justify-between group hover:border-amber-500/50 transition-colors cursor-pointer">
              <div className="flex flex-col">
                 <div className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Next Evolution Stage</div>
                 <div className="text-lg font-black text-amber-500 uppercase italic">v10.0 // OMNI</div>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-2xl group-hover:bg-amber-500 group-hover:text-black transition-colors">
                 <Activity size={20} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, sub, color }: any) {
  return (
    <div className="text-right space-y-1">
      <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-black leading-none">{label}</div>
      <div className={`text-5xl font-black tracking-tighter ${color}`}>{value}</div>
      <div className="text-[8px] text-zinc-700 font-mono tracking-widest font-bold uppercase">{sub}</div>
    </div>
  );
}

function TrajectoryCard({ label, current, target, sub, icon: Icon }: any) {
  return (
    <div className="space-y-4 group">
       <div className="flex justify-between items-end">
          <div className="space-y-1">
             <div className="flex items-center gap-2">
                <Icon size={14} className="text-zinc-600 group-hover:text-indigo-400 transition-colors" />
                <div className="text-[10px] text-zinc-400 font-black uppercase tracking-widest">{label}</div>
             </div>
             <div className="text-[8px] text-zinc-700 font-mono uppercase tracking-[0.2em]">{sub}</div>
          </div>
          <div className="text-right">
             <div className="text-lg font-black text-white italic">{current}%</div>
          </div>
       </div>
       <div className="w-full h-[3px] bg-black rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${current}%` }}
            className="h-full bg-indigo-500 group-hover:bg-amber-500 transition-colors shadow-[0_0_10px_rgba(79,70,229,0.5)]" 
          />
       </div>
    </div>
  );
}
