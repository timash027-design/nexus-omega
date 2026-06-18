import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Database, Eye, Activity, Shield, 
  MapPin, Layers, Server, Cpu, 
  TrendingUp, AlertTriangle, CheckCircle 
} from 'lucide-react';

export default function RealityFabric() {
  const [activeStream, setActiveStream] = useState<any[]>([]);
  const [entities] = useState([
    { id: 'E-102', type: 'SOLAR_GRID', state: 'OPERATIONAL', health: 98 },
    { id: 'E-441', type: 'LOGISTICS_NODE', state: 'DEGRADED', health: 76 },
    { id: 'E-001', type: 'CORE_KERNEL', state: 'OPERATIONAL', health: 99 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newObs = {
        id: Math.random().toString(36).substring(7).toUpperCase(),
        source: ['SENS_01', 'ERP_EXPORT', 'IOT_STREAM'][Math.floor(Math.random() * 3)],
        ts: new Date().toLocaleTimeString(),
        val: (Math.random() * 100).toFixed(2)
      };
      setActiveStream(prev => [newObs, ...prev].slice(0, 5));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 bg-zinc-950 text-white min-h-screen space-y-8 font-sans">
      <div className="flex justify-between items-end border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">REALITY ACQUISITION</h1>
          <p className="text-zinc-500 font-mono text-sm">OBSERVATION FABRIC v1.0 // ENTERPRISE CONTEXT RECONSTRUCTION</p>
        </div>
        <div className="flex gap-4">
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Ingestion Rate</div>
              <div className="text-xl font-bold text-blue-400">1.4 GB/s</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Observation Stream */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <Activity size={16} className="text-blue-400" /> Event Stream
            </h3>
            <span className="text-[10px] font-mono text-emerald-500 underline">LIVE</span>
          </div>
          
          <div className="space-y-3">
             <AnimatePresence initial={false}>
                {activeStream.map((obs) => (
                  <motion.div 
                    key={obs.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <div className="text-[10px] text-zinc-500 font-mono">{obs.ts} // {obs.source}</div>
                      <div className="text-xs font-bold text-zinc-300">Observation Data Payload: {obs.val}</div>
                    </div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                  </motion.div>
                ))}
             </AnimatePresence>
          </div>

          <div className="pt-4 border-t border-zinc-800 space-y-2">
             <div className="text-[10px] text-zinc-500 uppercase font-bold">Source Confidence Mapping</div>
             <div className="flex gap-1 h-1">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className={`flex-1 ${i < 10 ? 'bg-emerald-500/50' : 'bg-zinc-800'}`} />
                ))}
             </div>
          </div>
        </div>

        {/* World Model Status */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-8 opacity-5">
              <Layers size={120} />
           </div>
           
           <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Reality State Model</h3>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {entities.map(entity => (
                <div key={entity.id} className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl relative group overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div className="flex justify-between items-start mb-4 relative z-10">
                      <div className="text-[10px] text-zinc-500 font-mono">{entity.id}</div>
                      {entity.state === 'OPERATIONAL' ? <CheckCircle size={14} className="text-emerald-500" /> : <AlertTriangle size={14} className="text-amber-500" />}
                   </div>
                   <div className="text-lg font-bold mb-4 relative z-10">{entity.type}</div>
                   <div className="space-y-1 relative z-10">
                      <div className="flex justify-between text-[10px] uppercase text-zinc-500 font-bold">
                         <span>Integrity</span>
                         <span>{entity.health}%</span>
                      </div>
                      <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                         <div className={`h-full ${entity.health > 90 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${entity.health}%` }} />
                      </div>
                   </div>
                </div>
              ))}
           </div>

           <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="bg-zinc-950/50 border border-zinc-800 p-6 rounded-2xl space-y-4">
                 <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                    <Shield size={12} className="text-blue-400" /> Data Sovereignty
                 </div>
                 <div className="text-xs text-zinc-400 font-mono leading-relaxed">
                    BOUNDARY_PROTECTION: <span className="text-emerald-400">ACTIVE</span><br/>
                    ENCRYPTION_LAYER: <span className="text-blue-400">SHA-256V2</span><br/>
                    ACCESS_POLICE: <span className="text-amber-400">SOVEREIGN_ONLY</span>
                 </div>
              </div>
              <div className="bg-zinc-950/50 border border-zinc-800 p-6 rounded-2xl space-y-4 text-center flex flex-col justify-center">
                 <div className="text-4xl font-black text-amber-500">0.12</div>
                 <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Reality Drift Index</div>
              </div>
           </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
         <div className="flex justify-between items-center mb-12">
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Contextual Reconstruction Pipeline</h3>
            <div className="flex items-center gap-6 text-[10px] text-zinc-500 uppercase font-black tracking-[0.2em]">
               <span>Observe</span>
               <TrendingUp size={12} />
               <span>Understand</span>
               <TrendingUp size={12} />
               <span>Model</span>
               <TrendingUp size={12} />
               <span>Reason</span>
            </div>
         </div>
         
         <div className="relative h-24">
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-zinc-800 -translate-y-1/2" />
            <div className="flex justify-between relative z-10 h-full items-center px-12">
               {[
                 { icon: Eye, label: 'Sensory', state: 'SYNCHRONIZED' },
                 { icon: Database, label: 'Metadata', state: 'SYNCHRONIZED' },
                 { icon: Cpu, label: 'Semantic', state: 'VAL_PENDING' },
                 { icon: Globe, label: 'Holistic', state: 'IDLE' },
               ].map((step, i) => (
                 <div key={i} className="flex flex-col items-center gap-4 group">
                    <div className={`w-12 h-12 bg-zinc-950 border-2 rounded-2xl flex items-center justify-center transition-all ${
                      step.state === 'SYNCHRONIZED' ? 'border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'border-zinc-800'
                    }`}>
                       <step.icon size={20} className={step.state === 'SYNCHRONIZED' ? 'text-emerald-500' : 'text-zinc-600'} />
                    </div>
                    <div className="text-center">
                       <div className="text-[8px] font-black uppercase text-zinc-400">{step.label}</div>
                       <div className={`text-[6px] font-mono ${step.state === 'SYNCHRONIZED' ? 'text-emerald-500' : 'text-zinc-600'}`}>{step.state}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}

import { Globe } from 'lucide-react';
