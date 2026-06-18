import React, { useState, useEffect } from 'react';
import { EvolutionLoop } from '../lib/evolution/evolutionLoop';

export function EvolutionCenter() {
  const [fitness, setFitness] = useState<any>(null);
  const [metrics, setMetrics] = useState<any[]>([]);

  useEffect(() => {
    const loop = new EvolutionLoop();
    loop.runCycle().then(result => {
        setFitness(result.fitness);
        setMetrics(result.metrics);
    });
  }, []);

  return (
    <div className="p-2 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#0a0f1c] p-3 rounded border border-[#3b82f6]/20">
                <div className="text-[9px] text-gray-500 font-bold mb-1">SYSTEM FITNESS</div>
                <div className="text-xl font-bold text-emerald-400">{fitness ? (fitness.overall * 100).toFixed(0) : 0}%</div>
            </div>
            <div className="bg-[#0a0f1c] p-3 rounded border border-[#3b82f6]/20">
                <div className="text-[9px] text-gray-500 font-bold mb-1">STABILITY</div>
                <div className="text-xl font-bold text-[#00f0ff]">{fitness ? (fitness.stability * 100).toFixed(0) : 0}%</div>
            </div>
        </div>
        <div className="text-[9px] text-gray-500 font-bold tracking-widest mt-2 border-t border-[#3b82f6]/20 pt-2">EVOLUTION RECOMMENDATIONS</div>
        <div className="text-[10px] text-gray-300 bg-[#1a1f33] p-2 rounded">
            Optimize Planner DAG in Cognitive OS
        </div>
    </div>
  );
}
