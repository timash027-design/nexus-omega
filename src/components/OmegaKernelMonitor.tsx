import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, ShieldAlert, Target, Database, 
  Cpu, Activity, Lock, Globe, Share2, 
  Terminal, Layers, Hexagon
} from 'lucide-react';
import { KernelState } from '../types/kernel';

export default function OmegaKernelMonitor() {
  const [kernelState, setKernelState] = useState<Partial<KernelState>>({
    kernelId: "OMEGA-KERNEL-V9-01",
    optimizationTarget: 'INTELLIGENCE_ACCUMULATION',
    agents: { total: 1242, active: 842, tasksPerAgent: {} },
    constraints: [
      { id: 'C-01', type: 'PRIVACY', description: 'Zero-knowledge pattern extraction only', isStrict: true },
      { id: 'C-02', type: 'SAFETY', description: 'GDPR Article 89.2 compliance', isStrict: true }
    ],
    objectives: [
      { id: 'O-01', target: 'Contextual Reality Reconstruction', priority: 1, status: 'ACTIVE', deadline: Date.now() + 3600000 },
      { id: 'O-02', target: 'Neural Path Optimization', priority: 2, status: 'PENDING', deadline: Date.now() + 7200000 }
    ],
    uptime: Date.now() - 3600000
  });

  return (
    <div className="p-8 bg-black text-white min-h-screen space-y-12 font-sans overflow-x-hidden selection:bg-amber-500/30">
      <div className="flex justify-between items-start border-b border-zinc-900 pb-10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-white rounded-2xl text-black">
                <Hexagon size={32} strokeWidth={2.5} />
             </div>
             <div>
                <h1 className="text-5xl font-black uppercase tracking-tighter">OMEGA KERNEL</h1>
                <div className="text-[10px] text-zinc-500 font-mono tracking-[0.4em] uppercase">System Runtime Hardware // Sovereign OS</div>
             </div>
          </div>
        </div>
        
        <div className="flex items-center gap-12">
           <div className="text-right">
              <div className="text-[10px] text-zinc-600 uppercase tracking-widest font-black mb-1">Optimization Target</div>
              <div className="text-xl font-black text-blue-400 uppercase tracking-tight">{kernelState.optimizationTarget?.replace('_', ' ')}</div>
           </div>
           <div className="h-10 w-[1px] bg-zinc-800" />
           <div className="text-right">
              <div className="text-[10px] text-zinc-600 uppercase tracking-widest font-black mb-1">Agent Civilization</div>
              <div className="text-xl font-black text-white">{kernelState.agents?.active} / {kernelState.agents?.total} ACTIVE</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Objectives Section */}
        <div className="lg:col-span-2 space-y-8">
           <div className="flex justify-between items-center px-4">
              <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                 <Target size={20} className="text-amber-500" /> Active Objectives
              </h2>
           </div>
           <div className="grid grid-cols-1 gap-4">
              {kernelState.objectives?.map(obj => (
                <div key={obj.id} className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-[32px] group hover:border-amber-500/50 transition-all">
                   <div className="flex justify-between items-start mb-6">
                      <div>
                         <div className="text-lg font-bold group-hover:text-amber-400 transition-colors uppercase italic">{obj.target}</div>
                         <div className="text-[10px] text-zinc-600 font-mono mt-1">ID: {obj.id} // PRIORITY: {obj.priority}</div>
                      </div>
                      <div className="px-3 py-1 bg-zinc-950 border border-zinc-800 rounded-full text-[8px] font-black uppercase tracking-widest text-emerald-400">
                        {obj.status}
                      </div>
                   </div>
                   <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: obj.status === 'ACTIVE' ? '65%' : '0%' }}
                        className="h-full bg-amber-500" 
                      />
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Constraints & Governance */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-[40px] p-10 space-y-8 h-fit">
           <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
              <Lock size={20} className="text-zinc-400" /> Policy Constraints
           </h2>
           <div className="space-y-4">
              {kernelState.constraints?.map(c => (
                <div key={c.id} className="p-6 bg-black border border-zinc-900 rounded-3xl space-y-3">
                   <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                      <span className="text-zinc-600">{c.type}</span>
                      <span className="text-amber-500/70">{c.isStrict ? 'STRICT_ENFORCE' : 'ADVISORY'}</span>
                   </div>
                   <p className="text-xs text-zinc-400 leading-relaxed font-bold tracking-tight">
                     {c.description}
                   </p>
                </div>
              ))}
           </div>
           
           <div className="pt-6 border-t border-zinc-800">
              <div className="flex items-center gap-4 p-6 bg-zinc-800/30 rounded-3xl border border-zinc-700/30">
                 <ShieldAlert className="text-amber-500" size={24} />
                 <div>
                    <div className="text-[8px] font-black uppercase tracking-widest text-zinc-500 mb-1">Integrity Authority</div>
                    <div className="text-[10px] font-bold text-zinc-300">NEXUS_GOV_PROTOCOL_882 ACTIVE</div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Internal Knowledge Registry */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-[40px] p-10 space-y-8">
         <div className="flex justify-between items-center">
            <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
               <Database size={20} className="text-blue-500" /> Intelligence Registry
            </h2>
            <div className="text-[10px] text-zinc-600 font-mono">1.2 EB SYNCED</div>
         </div>
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Reality Assets', val: '4.2M' },
              { label: 'Reasoning Traces', val: '128K' },
              { label: 'Causal Mappings', val: '4.1M' },
              { label: 'Strategy Genomes', val: '1.2K' }
            ].map(reg => (
              <div key={reg.label} className="p-6 bg-black border border-zinc-900 rounded-3xl text-center group hover:border-blue-500/50 transition-all cursor-default">
                 <div className="text-3xl font-black mb-1 group-hover:scale-110 transition-transform">{reg.val}</div>
                 <div className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">{reg.label}</div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
