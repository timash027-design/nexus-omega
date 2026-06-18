import React from 'react';
import { motion } from 'motion/react';
import { 
  Network, Activity, Cpu, Database, Zap, 
  ShieldCheck, Infinity as InfinityIcon, Share2, 
  Binary, GitBranch, Search, FlaskConical, Boxes, Eye, TrendingUp, Landmark, Layers, Globe, Brain, Hexagon
} from 'lucide-react';

export default function SovereignCommandCenter() {
  return (
    <div className="p-8 bg-black text-white min-h-screen space-y-12 font-sans overflow-x-hidden selection:bg-amber-500/30">
      {/* Header Section */}
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-amber-500 rounded-lg text-black">
                <Hexagon size={24} strokeWidth={3} />
             </div>
             <h1 className="text-6xl font-black uppercase tracking-tighter italic">NEXUS OMEGA CORE</h1>
          </div>
          <p className="text-zinc-500 font-mono text-sm tracking-[0.4em] pl-1">V9.0 // SOVEREIGN INTELLIGENCE INFRASTRUCTURE</p>
        </div>
        
        <div className="flex gap-8">
           <div className="text-right border-r border-zinc-800 pr-8">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">System OSI Index</div>
              <div className="text-5xl font-black text-amber-500 tracking-tighter underline decoration-zinc-800 decoration-4 underline-offset-8">97.4</div>
           </div>
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mb-1">Network Capacity</div>
              <div className="text-5xl font-black text-white tracking-tighter">1.2 EB</div>
           </div>
        </div>
      </div>

      {/* Main Architecture Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ArchitectureCard 
          title="Reality Fabric" 
          status="SYNCHRONIZED" 
          icon={Eye} 
          metrics={['INGESTION: 1.4 GB/s', 'DRIFT: 0.12%', 'ENTITIES: 4.2M']}
          color="border-blue-500"
        />
        <ArchitectureCard 
          title="Cognitive Core" 
          status="EVOLVING" 
          icon={Brain} 
          metrics={['HYPOTHESES: 12.4K/hr', 'REASONING: 98.4%', 'DISCOVERY: ACTIVE']}
          color="border-indigo-500"
        />
        <ArchitectureCard 
          title="Proof Fabric" 
          status="VERIFIED" 
          icon={ShieldCheck} 
          metrics={['DENSITY: 99.2%', 'CERTIFICATES: 1.2M', 'TRUST: MAX']}
          color="border-emerald-500"
        />
        <ArchitectureCard 
          title="Capital Layer" 
          status="ACCUMULATING" 
          icon={Landmark} 
          metrics={['ASSET VALUE: $42.1B', 'ROI: +12.4%', 'REUSE RATE: 82%']}
          color="border-amber-500"
        />
      </div>

      {/* Central Visualizers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Live Intelligence Feed */}
         <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 space-y-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none" />
            <div className="flex justify-between items-center relative z-10">
               <h2 className="text-3xl font-black uppercase tracking-tighter italic">Intelligence Memory Stream</h2>
               <div className="px-4 py-1 bg-indigo-500/10 border border-indigo-500/30 rounded-full text-[10px] font-black text-indigo-400 uppercase tracking-widest">Cross-Domain Transfer Active</div>
            </div>
            
            <div className="h-64 flex items-end justify-between gap-4 px-2 relative z-10">
               {[65, 42, 78, 92, 54, 88, 76, 95, 44, 67, 82, 91, 58, 73, 85, 96, 42, 66].map((val, i) => (
                 <div key={i} className="flex-1 space-y-3 group cursor-crosshair">
                   <motion.div 
                     initial={{ height: 0 }}
                     animate={{ height: `${val}%` }}
                     transition={{ delay: i * 0.05, duration: 1 }}
                     className="w-full bg-zinc-800 group-hover:bg-indigo-500 transition-all rounded-t-lg shadow-xl"
                   />
                   <div className="text-[10px] text-zinc-700 font-mono text-center group-hover:text-white transition-colors">{i}</div>
                 </div>
               ))}
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-zinc-800 relative z-10">
               <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold underline decoration-indigo-500">Learning Velocity</div>
                  <div className="text-xl font-black">+1.24%/hr</div>
               </div>
               <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold underline decoration-amber-500">Pattern Density</div>
                  <div className="text-xl font-black">94.8%</div>
               </div>
               <div className="space-y-1 text-right">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold underline decoration-emerald-500">System Stability</div>
                  <div className="text-xl font-black text-emerald-400">NOMINAL</div>
               </div>
            </div>
         </div>

         {/* Sector Trust Graph */}
         <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 space-y-8 relative overflow-hidden">
            <h2 className="text-3xl font-black uppercase tracking-tighter italic">Trust Architecture</h2>
            <div className="space-y-6">
               {[
                 { label: 'Energy Nexus', val: 99.2, color: 'bg-blue-500' },
                 { label: 'Logistics Fabric', val: 96.8, color: 'bg-purple-500' },
                 { label: 'Finance Arbiter', val: 98.4, color: 'bg-amber-500' },
                 { label: 'Manufacturing Twin', val: 94.1, color: 'bg-emerald-500' },
               ].map((sector) => (
                 <div key={sector.label} className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] uppercase font-black tracking-widest">
                       <span className="text-zinc-500">{sector.label}</span>
                       <span className="text-zinc-300 italic">{sector.val}% CERTIFIED</span>
                    </div>
                    <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-zinc-800">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${sector.val}%` }}
                        className={`h-full ${sector.color} shadow-[0_0_15px_rgba(255,255,255,0.1)]`}
                       />
                    </div>
                 </div>
               ))}
            </div>
            
            <div className="p-6 bg-black rounded-3xl border border-zinc-800 space-y-4">
               <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck size={16} className="text-emerald-500" />
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-400">Certification Authority</span>
               </div>
               <p className="text-[10px] text-zinc-500 uppercase leading-relaxed font-bold tracking-tighter">
                  NEXUS OMEGA™ Certification is immutable and verified via the sovereign proof fabric. No data exits the boundary without audit hash completion.
               </p>
            </div>
         </div>
      </div>

      {/* Global Navigation Hub */}
      <div className="flex justify-center gap-12 pt-12 border-t border-zinc-900">
         <div className="flex gap-4">
           {[Layers, Globe, Binary, Hexagon].map((Icon, i) => (
             <div key={i} className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center hover:border-amber-500 transition-all cursor-pointer group">
                <Icon size={24} className="text-zinc-500 group-hover:text-amber-500 transition-colors" />
             </div>
           ))}
         </div>
      </div>
    </div>
  );
}

function ArchitectureCard({ title, status, icon: Icon, metrics, color }: any) {
  return (
    <div className={`bg-zinc-900/50 border border-zinc-800 rounded-[32px] p-8 space-y-6 hover:bg-zinc-900 transition-all cursor-default border-b-4 ${color}`}>
       <div className="flex justify-between items-start">
          <div className="p-3 bg-black rounded-2xl border border-zinc-800">
             <Icon size={24} className="text-zinc-400" />
          </div>
          <div className="text-right">
             <div className="text-[8px] font-black uppercase text-zinc-600 tracking-widest mb-1">State</div>
             <div className="text-[10px] font-bold text-emerald-500 font-mono tracking-widest underline underline-offset-4 decoration-zinc-800">{status}</div>
          </div>
       </div>
       <div className="space-y-1">
          <h3 className="text-xl font-black uppercase tracking-tight">{title}</h3>
          <div className="space-y-1 mt-4">
             {metrics.map((m: string, i: number) => (
               <div key={i} className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter">{m}</div>
             ))}
          </div>
       </div>
    </div>
  );
}
