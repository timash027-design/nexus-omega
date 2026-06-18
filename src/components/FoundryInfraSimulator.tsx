import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Server, Grid, Cpu, Database, Sliders, ChevronRight } from 'lucide-react';

interface QueueJob {
  id: string;
  name: string;
  state: 'queued' | 'active' | 'completed';
  latency: string;
}

export const FoundryInfraSimulator: React.FC = () => {
  const [load, setLoad] = useState(45);
  const [replicas, setReplicas] = useState(3);
  const [jobs, setJobs] = useState<QueueJob[]>([
    { id: 'job-1', name: 'Pinecone_Index_Flush', state: 'active', latency: '12ms' },
    { id: 'job-2', name: 'GraphRAG_Weights_Score', state: 'queued', latency: '...' },
    { id: 'job-3', name: 'Presidio_PII_Scan_Event_4031', state: 'completed', latency: '4ms' }
  ]);

  // Handle replica autoscaling simulation based on workload slider
  useEffect(() => {
    const calculatedReplicas = Math.max(1, Math.ceil(load / 25));
    if (calculatedReplicas !== replicas) {
      setReplicas(calculatedReplicas);
    }
  }, [load]);

  const addSimulatedJob = () => {
    const names = ['L7_Enforce_GigaPolicy', 'Sovereign_State_Snapshot', 'Audit_Report_Generate', 'Ontology_Graph_Traverse'];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const newJob: QueueJob = {
      id: `job-${Date.now()}`,
      name: randomName,
      state: 'queued',
      latency: '...'
    };

    setJobs(prev => [newJob, ...prev].slice(0, 5));

    // Simulate completion
    setTimeout(() => {
      setJobs(prev => prev.map(j => j.id === newJob.id ? { ...j, state: 'active' } : j));
    }, 1000);

    setTimeout(() => {
      setJobs(prev => prev.map(j => j.id === newJob.id ? { ...j, state: 'completed', latency: `${10 + Math.floor(Math.random() * 20)}ms` } : j));
    }, 2200);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* WORKLOAD SLIDER & REPLICAS COUNT */}
        <div className="lg:col-span-5 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
             <Server size={14} className="text-[#00f0ff]" />
             <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">KUBERNETES RAY CLUSTER</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
             Monitor simulated container scaling bounds. Ray cluster scales individual agent processes as task demand fluctuates.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 uppercase">CLUSTER WORKLOAD PROFILE</span>
              <span className="text-emerald-400 font-bold">{load}%</span>
            </div>
            <input 
              type="range"
              min="10"
              max="100"
              value={load}
              onChange={e => setLoad(Number(e.target.value))}
              className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
             <div className="p-3 bg-black/40 border border-white/5 rounded-lg">
                <span className="text-slate-600 font-bold block text-[8px]">REPLICAS DEMANDED</span>
                <span className="text-[16px] text-purple-400 font-black tracking-tight">{replicas} PODS</span>
             </div>
             <div className="p-3 bg-black/40 border border-white/5 rounded-lg">
                <span className="text-slate-600 font-bold block text-[8px]">HPA THRESHOLD LIMIT</span>
                <span className="text-[16px] text-[#00f0ff] font-black tracking-tight">4 PODS MAX</span>
             </div>
          </div>
        </div>

        {/* DISTRIBUTED REDIS QUEUE STATUS */}
        <div className="lg:col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
           <div>
              <div className="flex justify-between items-center mb-4">
                 <span className="text-xs font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
                    <Grid size={14} className="text-[#00f0ff]" />
                    REDIS STREAMS / BULLMQ COMPTROLLER
                 </span>
                 <button 
                   onClick={addSimulatedJob}
                   className="bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 px-3 py-1 rounded text-[9px] font-bold tracking-widest"
                 >
                    QUEUE NEW INTEGRATION TASK
                 </button>
              </div>

              <div className="space-y-2 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
                 {jobs.map((j) => (
                    <div key={j.id} className="p-2.5 bg-black/60 border border-white/5 rounded-lg flex items-center justify-between font-mono text-[10px]">
                       <div className="flex items-center gap-2">
                          <ChevronRight size={12} className="text-slate-600" />
                          <span className="text-slate-200 font-bold">{j.name}</span>
                       </div>

                       <div className="flex items-center gap-4">
                          <span className="text-slate-600 text-[8px] uppercase">Latency: <span className="text-indigo-400 font-bold">{j.latency}</span></span>
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wide ${
                            j.state === 'completed' ? 'bg-emerald-500/10 text-emerald-400' :
                            j.state === 'active' ? 'bg-[#00f0ff]/10 text-[#00f0ff] animate-pulse' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {j.state}
                          </span>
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
