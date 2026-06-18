import React from 'react';
import { Play, Zap } from 'lucide-react';
import { useOmega } from '../contexts/OmegaOrchestrator';

export default function OmegaExecutionEngine() {
  const { state, executeWorkflow } = useOmega();

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center gap-3">
        <Zap className="text-purple-400" />
        <h2 className="text-lg font-bold text-white uppercase tracking-wider">
          Autonomous Execution Layer™
        </h2>
      </div>

      <div className="space-y-4">
        {state.workflows.map(wf => (
          <div key={wf.id} className="bg-zinc-900 p-4 rounded border border-zinc-800 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-zinc-300">{wf.task}</span>
              <span className={`font-mono ${wf.status === 'Complete' ? 'text-emerald-400' : 'text-purple-400'}`}>{wf.status}</span>
            </div>
            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-purple-500" 
                style={{ width: `${wf.progress}%` }} 
              />
            </div>
          </div>
        ))}
        <button 
            onClick={() => executeWorkflow("Automated Optimization")}
            className="w-full py-2 bg-purple-900/30 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider rounded hover:bg-purple-900/50 transition-colors flex items-center justify-center gap-2"
        >
          <Play size={14} /> Orchestrate Next Sequence
        </button>
      </div>
    </div>
  );
}
