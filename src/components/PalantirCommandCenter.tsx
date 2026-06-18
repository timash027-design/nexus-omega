import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Shield, Cpu, Zap, Globe, Layers, BarChart3, Binary, Eye, Terminal, Maximize2, RefreshCw } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

const PALANTIR_THEME = {
  accent: "#00f0ff",
  base: "#05070a",
  card: "rgba(10, 15, 25, 0.8)",
  border: "rgba(0, 240, 255, 0.15)",
  glow: "rgba(0, 240, 255, 0.05)"
};

export const PalantirCommandCenter: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<'COGNITIVE' | 'SIMULATION' | 'RESOURCE'>('COGNITIVE');
  const [isSyncing, setIsSyncing] = useState(false);
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const generateData = () => {
      const newData = Array.from({ length: 24 }).map((_, i) => ({
        time: `${i}:00`,
        throughput: 80 + Math.random() * 15,
        latency: 10 + Math.random() * 5,
        energy: 40 + Math.random() * 20
      }));
      setData(newData);
    };
    generateData();
    const interval = setInterval(generateData, 5000);
    return () => clearInterval(interval);
  }, []);

  const refreshSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1500);
  };

  return (
    <div className="min-h-full bg-[#020408] text-white p-6 font-mono relative overflow-hidden">
      {/* BACKGROUND GRID EFFECT */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#00f0ff 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 relative z-10">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded">
              <Shield className="text-[#00f0ff]" size={20} />
            </div>
            <h1 className="text-xl font-black tracking-tighter text-[#00f0ff]">PALANTIR ARCHITECTURE REEL</h1>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-[.3em]">Universal Cognitive Singularity Framework // V10.2</p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={refreshSync}
            className="flex items-center gap-2 px-3 py-1.5 border border-[#00f0ff]/20 bg-[#00f0ff]/5 hover:bg-[#00f0ff]/10 transition-all rounded text-[10px] text-[#00f0ff]"
          >
            <RefreshCw size={12} className={isSyncing ? "animate-spin" : ""} />
            {isSyncing ? "RECALIBRATING..." : "SYSTEM SYNC"}
          </button>
          <div className="px-3 py-1.5 border border-emerald-500/20 bg-emerald-500/5 rounded text-[10px] text-emerald-400 flex items-center gap-2">
            <Activity size={12} className="animate-pulse" />
            STABLE_L7_POLICY
          </div>
        </div>
      </div>

      {/* CORE BENTO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* LEFT: ARCHITECTURAL HIERARCHY (4 COL) */}
        <div className="lg:col-span-4 space-y-6">
          <SectionHeader title="Cognitive Fabric Topology" icon={<Layers size={14}/>} />
          
          <div className="space-y-3">
            <LayerCard 
              active={activeLayer === 'COGNITIVE'} 
              onClick={() => setActiveLayer('COGNITIVE')}
              title="COGNITIVE OS" 
              desc="L0 Baseline Intelligence Orchestration"
              status="OPTIMAL"
              load={42}
            />
            <LayerCard 
              active={activeLayer === 'SIMULATION'} 
              onClick={() => setActiveLayer('SIMULATION')}
              title="SIMULATION UNIVERSE" 
              desc="Multi-agent Environment & Physics Loop"
              status="STABLE"
              load={78}
            />
            <LayerCard 
              active={activeLayer === 'RESOURCE'} 
              onClick={() => setActiveLayer('RESOURCE')}
              title="INTELLIGENCE GRID" 
              desc="Cross-node Power & Cognitive Resource Balancing"
              status="NOMINAL"
              load={15}
            />
          </div>

          <div className="bg-[#05070a]/80 border border-[#00f0ff]/10 p-5 rounded-lg">
             <div className="text-[10px] text-slate-500 mb-4 uppercase">Policy Compliance Index</div>
             <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                   <svg className="w-full h-full transform -rotate-90">
                      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
                      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-[#00f0ff]" 
                              strokeDasharray={175.9} strokeDashoffset={175.9 * (1 - 0.94)} strokeLinecap="round" />
                   </svg>
                   <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold">94%</div>
                </div>
                <div className="space-y-1">
                   <div className="text-xs font-bold text-white uppercase">GDPR.89.2 Safe</div>
                   <div className="text-[9px] text-slate-500 leading-tight italic">Ex-post safety bounds maintained across all threads.</div>
                </div>
             </div>
          </div>
        </div>

        {/* CENTER: EXECUTION REEL (8 COL) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-[#05070a]/80 border border-[#00f0ff]/15 rounded-lg overflow-hidden flex flex-col h-[500px]">
             <div className="px-5 py-3 border-b border-[#00f0ff]/10 bg-[#00f0ff]/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                   <BarChart3 size={14} className="text-[#00f0ff]" />
                   <span className="text-[10px] font-bold text-[#00f0ff] uppercase tracking-wider">Historical Stability Charts</span>
                </div>
                <div className="text-[10px] text-slate-400">SESSION_RUNTIME: 14,242.02</div>
             </div>

             <div className="flex-1 p-6">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#101827" vertical={false} />
                      <XAxis dataKey="time" hide />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#020408', border: '1px solid rgba(0, 240, 255, 0.2)', borderRadius: '4px' }}
                        itemStyle={{ color: '#00f0ff', fontFamily: 'monospace', fontSize: '10px' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="throughput" 
                        stroke="#00f0ff" 
                        fillOpacity={1} 
                        fill="url(#colorThroughput)" 
                        strokeWidth={2} 
                        animationDuration={1500}
                      />
                      <Area 
                        type="step" 
                        dataKey="energy" 
                        stroke="#f59e0b" 
                        fill="transparent" 
                        strokeWidth={1} 
                        strokeDasharray="5 5"
                      />
                   </AreaChart>
                </ResponsiveContainer>
             </div>

             <div className="grid grid-cols-4 border-t border-[#00f0ff]/10 divide-x divide-[#00f0ff]/10">
                <MetricBox label="Current Load" value="84.2%" trend="+2.4" />
                <MetricBox label="Stability" value="99.98%" trend="OPT" />
                <MetricBox label="Latency" value="12.4ms" trend="-0.2" color="text-amber-400" />
                <MetricBox label="Node Count" value="1,024" trend="128" />
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-[#05070a]/80 border border-[#00f0ff]/15 p-5 rounded-lg">
                <SectionHeader title="Optimization Engine Loop" icon={<Zap size={14}/>} />
                <div className="mt-4 h-32">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.slice(0, 8)}>
                         <Bar dataKey="latency" radius={[2, 2, 0, 0]}>
                            {data.slice(0, 8).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={index === 4 ? '#ef4444' : '#1e3a8a'} />
                            ))}
                         </Bar>
                      </BarChart>
                   </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                   <div className="flex justify-between text-[9px]">
                      <span className="text-slate-500">OPTIMIZATION STATUS</span>
                      <span className="text-emerald-400 font-bold">ACTIVE</span>
                   </div>
                   <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "68%" }}
                        className="h-full bg-[#00f0ff]" 
                      />
                   </div>
                </div>
             </div>

             <div className="bg-[#05070a]/80 border border-[#00f0ff]/15 p-5 rounded-lg flex flex-col justify-between">
                <div>
                   <SectionHeader title="Tactical Projections" icon={<Eye size={14}/>} />
                   <p className="text-[10px] text-slate-500 mt-2 italic leading-relaxed">
                      High-DPI optimized vector canvases projecting orbital coordinates from the Resource Intelligence Grid.
                   </p>
                </div>
                <div className="mt-6 flex justify-between items-end">
                   <div className="space-y-4 flex-1">
                      <ProjectionStat label="NODE_ALPHA" value="ACTIVE" color="text-[#00f0ff]" />
                      <ProjectionStat label="CORE_FABRIC" value="SYNCED" color="text-emerald-400" />
                      <ProjectionStat label="SIM_WAV" value="STABLE" color="text-blue-400" />
                   </div>
                   <div className="w-20 h-20 border border-[#00f0ff]/20 rounded-full flex items-center justify-center relative">
                      <div className="absolute inset-0 border-2 border-dashed border-[#00f0ff]/10 rounded-full animate-spin-slow" />
                      <Globe size={32} className="text-[#00f0ff]/40" />
                   </div>
                </div>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const SectionHeader: React.FC<{ title: string, icon: React.ReactNode }> = ({ title, icon }) => (
  <div className="flex items-center gap-2 mb-2">
    <div className="text-[#00f0ff]">{icon}</div>
    <span className="text-[10px] font-black text-[#00f0ff] uppercase tracking-widest">{title}</span>
  </div>
);

const LayerCard: React.FC<{ active: boolean, onClick: () => void, title: string, desc: string, status: string, load: number }> = ({ active, onClick, title, desc, status, load }) => (
  <button 
    onClick={onClick}
    className={`w-full text-left p-4 rounded-lg border transition-all ${active ? 'bg-[#00f0ff]/10 border-[#00f0ff]/50' : 'bg-[#05070a] border-[#00f0ff]/10 hover:border-[#00f0ff]/30'}`}
  >
    <div className="flex justify-between items-start mb-1">
      <span className={`text-[10px] font-black ${active ? 'text-white' : 'text-slate-300'}`}>{title}</span>
      <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${status === 'OPTIMAL' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}`}>
        {status}
      </span>
    </div>
    <p className="text-[9px] text-slate-500 mb-3">{desc}</p>
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div className={`h-full ${active ? 'bg-[#00f0ff]' : 'bg-slate-600'}`} style={{ width: `${load}%` }} />
      </div>
      <span className="text-[9px] font-mono text-slate-500">{load}%</span>
    </div>
  </button>
);

const MetricBox: React.FC<{ label: string, value: string, trend: string, color?: string }> = ({ label, value, trend, color = "text-white" }) => (
  <div className="p-4 bg-[#020408]/40">
    <div className="text-[9px] text-slate-500 uppercase mb-1">{label}</div>
    <div className="flex items-baseline justify-between gap-1">
       <span className={`text-sm font-black ${color}`}>{value}</span>
       <span className="text-[8px] text-[#00f0ff] opacity-70">[{trend}]</span>
    </div>
  </div>
);

const ProjectionStat: React.FC<{ label: string, value: string, color: string }> = ({ label, value, color }) => (
  <div className="flex items-center gap-3">
     <div className="w-1 h-1 bg-slate-700 rounded-full" />
     <span className="text-[9px] text-slate-500 font-mono w-24">{label}</span>
     <span className={`text-[9px] font-bold ${color}`}>{value}</span>
  </div>
);
