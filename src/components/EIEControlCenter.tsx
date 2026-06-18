import React, { useState, useEffect } from "react";
import { engineInstance } from "../lib/eie";
import { motion } from "motion/react";
import { Zap, Activity, TrendingUp } from "lucide-react";

export default function EIEControlCenter() {
  const [metrics, setMetrics] = useState(engineInstance.getMetrics());
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (running) {
      interval = setInterval(async () => {
        await engineInstance.executeCycle("Optimize Workspace");
        setMetrics(engineInstance.getMetrics());
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="bg-black/80 border border-purple-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
          <Zap className="text-purple-400" /> Exponential Intelligence Engine
        </h2>
        <button 
          onClick={() => setRunning(!running)}
          className={`px-4 py-1 rounded-full text-xs font-bold uppercase ${running ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`}
        >
          {running ? "Pause" : "Activate"}
        </button>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/5 p-3 rounded-lg border border-white/10">
          <p className="text-[9px] text-gray-500 uppercase">Act Pot</p>
          <p className="font-mono text-lg text-purple-300">{metrics.actPot}</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg border border-white/10">
          <p className="text-[9px] text-gray-500 uppercase">Iterations</p>
          <p className="font-mono text-lg text-white">{metrics.iteration}</p>
        </div>
        <div className="bg-white/5 p-3 rounded-lg border border-white/10">
          <p className="text-[9px] text-gray-500 uppercase">Stability</p>
          <p className="font-mono text-lg text-emerald-300">{metrics.stability.toFixed(1)}%</p>
        </div>
      </div>
    </div>
  );
}
