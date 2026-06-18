import React from "react";
import { Play, Loader2, Target } from "lucide-react";
import { useOmega } from "../contexts/OmegaOrchestrator";

export default function AutonomousDiscoveryLab() {
  const { state, runSimulation } = useOmega();

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Target className="text-[#00f0ff]" /> Autonomous Discovery Lab
        </h2>
        {state.status === 'idle' && (
          <button 
            onClick={() => runSimulation("Enterprise Optimization")}
            className="px-4 py-2 bg-emerald-600 text-white font-bold rounded hover:bg-emerald-500 transition-colors flex items-center gap-2"
          >
            <Play size={14} /> Start Discovery
          </button>
        )}
      </div>

      {state.status === 'running' && (
        <div className="flex items-center gap-3 text-zinc-400 p-4 border border-dashed border-zinc-700 rounded text-sm">
          <Loader2 className="animate-spin" /> Simulating 10,000 scenarios...
        </div>
      )}

      {state.status === 'complete' && state.report && (
        <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-500">
            <div className="bg-zinc-900 p-4 rounded border border-emerald-900/50">
                <span className="text-xs text-zinc-500 block uppercase">Opportunity Impact</span>
                <span className="text-2xl font-black text-emerald-400">${state.report.opportunity} CAD</span>
            </div>
            <div className="bg-zinc-900 p-4 rounded border border-zinc-800">
                <span className="text-xs text-zinc-500 block uppercase">Confidence Score</span>
                <span className="text-2xl font-black text-white">{state.report.confidence}%</span>
            </div>
        </div>
      )}
    </div>
  );
}
