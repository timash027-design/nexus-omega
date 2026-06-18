import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  Search, 
  Globe, 
  Brain, 
  ShieldCheck, 
  Dna, 
  Trophy, 
  GitMerge, 
  Layers, 
  ArrowRight,
  Zap,
  RefreshCw,
  Activity
} from "lucide-react";
import Holostage from "./Holostage";
import HolographicBrain from "./HolographicBrain";

const STAGES = [
  { id: "SENSORS", name: "Multi-Modal Sensor", icon: Search, color: "#00f0ff", description: "Crawl text, data streams, and external APIs" },
  { id: "WORLD_MODEL", name: "World Model Engine", icon: Globe, color: "#a855f7", description: "Constructing dynamic knowledge ontologies" },
  { id: "REASONING", name: "Reasoning Core", icon: Brain, color: "#ffffff", description: "Recursive MCT Planning & Formal Logic" },
  { id: "SELF_CRITIC", name: "Self-Critic Agent", icon: ShieldCheck, color: "#fbbf24", description: "Hyper-accurate error detection & analysis" },
  { id: "EVOLUTION", name: "Evolution Engine", icon: Dna, color: "#ec4899", description: "Strategic mutation of reasoning kernels" },
  { id: "BENCHMARK", name: "Benchmark Arena", icon: Trophy, color: "#3b82f6", description: "Evaluating 100+ competing variants" },
  { id: "MERGE", name: "Best Version Merge", icon: GitMerge, color: "#10b981", description: "Consolidating state into master genome" },
  { id: "MEMORY", name: "Memory Consolidator", icon: Layers, color: "#6366f1", description: "Long-term episodic compression" },
];

export default function RegenerativeLoopView() {
  const [activeStage, setActiveStage] = useState(0);
  const [iterations, setIterations] = useState(0);
  const [intelligenceLevel, setIntelligenceLevel] = useState(1240.42);
  const [isAuto, setIsAuto] = useState(true);

  useEffect(() => {
    if (!isAuto) return;
    const interval = setInterval(() => {
      setActiveStage((prev) => {
        if (prev === STAGES.length - 1) {
          setIterations(i => i + 1);
          setIntelligenceLevel(lvl => lvl + Math.random() * 25.5);
          return 0;
        }
        return prev + 1;
      });
    }, 1200); // Accelerated from 2500ms
    return () => clearInterval(interval);
  }, [isAuto]);

  return (
    <div className="flex flex-col gap-8 h-full max-w-[2200px] mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        
        {/* Left Control & Stats */}
        <div className="lg:col-span-3 xl:col-span-2 2xl:col-span-2 flex flex-col gap-6">
          <Holostage className="p-6 flex flex-col justify-between" allowModes={false}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <RefreshCw 
                  className={`text-[#00f0ff] ${isAuto ? "animate-spin-slow" : ""}`} 
                  size={24} 
                />
                <h2 className="text-sm font-black tracking-widest text-white uppercase">Loop_Dynamics</h2>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-gray-500 uppercase">
                  <span>Current_Iter</span>
                  <span className="text-white font-mono">{iterations}</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#00f0ff]" 
                    animate={{ width: `${(activeStage / STAGES.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-1">
                <span className="text-[9px] text-[#00f0ff] font-black uppercase">Intelligence_Index (I_t)</span>
                <span className="text-2xl font-black text-white tracking-tighter tabular-nums">
                  {intelligenceLevel.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[8px] text-emerald-400 font-mono mt-1">
                  +{(Math.random() * 0.1).toFixed(4)}% Acceleration
                </span>
              </div>
            </div>

            <button 
              onClick={() => setIsAuto(!isAuto)}
              className={`w-full py-3 rounded-xl font-black text-xs tracking-[0.2em] uppercase transition-all border ${
                isAuto 
                  ? "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20" 
                  : "bg-[#00f0ff]/10 border-[#00f0ff]/20 text-[#00f0ff] hover:bg-[#00f0ff]/20"
              }`}
            >
              {isAuto ? "Suspend_Loop" : "Initiate_Cycle"}
            </button>
          </Holostage>

          <Holostage className="p-6 flex-1 min-h-[300px]" allowModes={false}>
            <div className="h-full flex flex-col gap-4">
               <h3 className="text-[10px] font-black tracking-widest text-gray-500 uppercase">Neural_Substrate_Sync</h3>
               <div className="flex-1 w-full relative overflow-hidden rounded-2xl border border-white/5 bg-black/20">
                  <HolographicBrain className="scale-125" />
               </div>
               <div className="text-[8px] font-mono text-cyan-400/60 leading-relaxed">
                  [SYSTEM] BRAIN_CORE synchronizing with REASONING_ENGINE v4.0.21... 
                  [SYNC] Causal_Validation: 99.8% Confidence.
               </div>
            </div>
          </Holostage>
        </div>

        {/* Center: The Pipeline */}
        <div className="lg:col-span-9 xl:col-span-10 2xl:col-span-10 relative flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-4 gap-4 flex-1">
            {STAGES.map((stage, index) => {
              const isActive = activeStage === index;
              const Icon = stage.icon;
              
              return (
                <Holostage 
                  key={stage.id} 
                  className={`p-5 group transition-all duration-500 border-2 ${
                    isActive ? "border-[#00f0ff] bg-[#00f0ff]/5" : "border-white/5 hover:border-white/10"
                  }`}
                  allowModes={false}
                >
                  <div className="h-full flex flex-col justify-between relative overflow-hidden">
                    {isActive && (
                      <>
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#00f0ff]/20 blur-[40px] pointer-events-none" />
                        <motion.div 
                          layoutId="activeGlow"
                          className="absolute bottom-0 left-0 h-[2px] bg-[#00f0ff]"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                        />
                      </>
                    )}

                    <div className="flex justify-between items-start">
                      <div className={`p-2 rounded-lg transition-all duration-500 ${isActive ? "bg-[#00f0ff] text-black" : "bg-white/5 text-gray-500"}`}>
                        <Icon size={18} />
                      </div>
                      <span className="text-[10px] font-mono opacity-20">0{index + 1}</span>
                    </div>

                    <div className="mt-4">
                      <h4 className={`text-xs font-black tracking-wider transition-colors duration-500 ${isActive ? "text-white" : "text-gray-400"}`}>
                        {stage.name.replace(/ /g, "_").toUpperCase()}
                      </h4>
                      <p className="text-[10px] text-gray-500 mt-2 leading-relaxed">
                        {stage.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5">
                      <div className="flex justify-between items-center">
                        <div className="flex gap-1">
                           {[1,2,3].map(i => (
                             <div key={i} className={`w-1 h-3 rounded-full ${isActive ? "bg-[#00f0ff] animate-pulse" : "bg-white/5"}`} style={{ animationDelay: `${i * 0.2}s` }} />
                           ))}
                        </div>
                        {isActive && (
                          <motion.div 
                            initial={{ x: -10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="text-[9px] font-black text-[#00f0ff] flex items-center gap-1 italic"
                          >
                            PROCESSING <ArrowRight size={10} />
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                </Holostage>
              );
            })}
          </div>

          {/* Bottom Execution Log / Equation Display */}
          <Holostage className="p-4 h-[120px]" allowModes={false}>
             <div className="flex h-full gap-8">
                <div className="flex-1 flex flex-col gap-2">
                   <div className="flex items-center gap-2 text-[#00f0ff]">
                      <Zap size={14} />
                      <span className="text-[9px] font-black tracking-widest uppercase">Mathematical_Convergence</span>
                   </div>
                   <div className="bg-black/40 rounded-xl p-4 flex items-center justify-center border border-white/5">
                      <code className="text-lg md:text-xl font-mono text-white tracking-widest">
                        I<sub className="text-gray-500">t+1</sub> = I<sub className="text-gray-500">t</sub> + αL<sub className="text-gray-500">t</sub> + βR<sub className="text-gray-500">t</sub> + γE<sub className="text-gray-500">t</sub>
                      </code>
                   </div>
                </div>
                
                <div className="w-1/3 flex flex-col gap-2 p-2 border-l border-white/5">
                   <div className="flex justify-between text-[8px] text-gray-500 uppercase">
                      <span>Reasoning_R_t</span>
                      <span className="text-white">+8.42</span>
                   </div>
                   <div className="flex justify-between text-[8px] text-gray-500 uppercase">
                      <span>Learning_L_t</span>
                      <span className="text-white">+12.18</span>
                   </div>
                   <div className="flex justify-between text-[8px] text-gray-500 uppercase">
                      <span>Evolution_E_t</span>
                      <span className="text-white">+4.55</span>
                   </div>
                </div>
             </div>
          </Holostage>
        </div>
      </div>
    </div>
  );
}
