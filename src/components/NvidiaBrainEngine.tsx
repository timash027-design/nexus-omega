import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, 
  Zap, 
  Layers, 
  Activity, 
  CheckCircle2, 
  Sparkles, 
  Network, 
  RefreshCw, 
  Compass, 
  Server, 
  Flame, 
  Play, 
  Terminal,
  ChevronRight,
  Database,
  Sliders
} from "lucide-react";

interface NvidiaTask {
  id: string;
  name: string;
  status: "QUEUE" | "PROCESSING" | "RESOLVED";
  progress: number;
  gpuLayer: number;
  durationMs: number;
  complexity: string;
}

export default function NvidiaBrainEngine() {
  const [activeLayer, setActiveLayer] = useState<number>(0);
  const [renderResolution, setRenderResolution] = useState<"4K" | "8K" | "12K">("12K");
  const [isOverclocked, setIsOverclocked] = useState<boolean>(true);
  const [vramUsage, setVramUsage] = useState<number>(84.2); // %
  const [temperature, setTemperature] = useState<number>(68); // °C
  const [hashRate, setHashRate] = useState<number>(1420.5); // T-flops
  const [tasks, setTasks] = useState<NvidiaTask[]>([
    { id: "nv-101", name: "Cerebral Synthesis Mesh", status: "PROCESSING", progress: 65, gpuLayer: 4, durationMs: 420, complexity: "Heavy" },
    { id: "nv-102", name: "Multi-Agent L7 Policy Scan", status: "PROCESSING", progress: 28, gpuLayer: 1, durationMs: 180, complexity: "Medium" },
    { id: "nv-103", name: "Quebec Grid Flow Prediction", status: "QUEUE", progress: 0, gpuLayer: 9, durationMs: 950, complexity: "Ultra 12K" },
    { id: "nv-104", name: "Isolate Sandbox Phase Drift", status: "QUEUE", progress: 0, gpuLayer: 11, durationMs: 512, complexity: "Critical" },
    { id: "nv-105", name: "L7 ex-post compliance check", status: "RESOLVED", progress: 100, gpuLayer: 2, durationMs: 250, complexity: "Standard" }
  ]);
  const [customFeedbackMsg, setCustomFeedbackMsg] = useState<string>("/// NVIDIA MULTICOUCHE COGNITIVE STAGE IDLE.");
  const [pipelineCount, setPipelineCount] = useState<number>(84);

  // Auto incrementing & cycle logic for tasks, layer pulse, temperature/hashrate fluctuation
  useEffect(() => {
    const timer = setInterval(() => {
      // Rotate active rendering multicouche layer
      setActiveLayer(prev => (prev + 1) % 12);

      // Fluctuate stats
      setVramUsage(prev => {
        const delta = (Math.random() - 0.5) * 1.5;
        return parseFloat(Math.min(99, Math.max(30, prev + delta)).toFixed(1));
      });

      setTemperature(prev => {
        const base = isOverclocked ? 72 : 54;
        const delta = (Math.random() - 0.5) * 2;
        return Math.floor(Math.min(105, Math.max(35, base + delta)));
      });

      setHashRate(prev => {
        const mult = isOverclocked ? 1.6 : 1.0;
        const base = 1200 * mult;
        return parseFloat((base + Math.random() * 150).toFixed(1));
      });

      // Advance task processing
      setTasks(prevTasks => {
        return prevTasks.map(task => {
          if (task.status === "PROCESSING") {
            const nextProg = task.progress + Math.floor(Math.random() * 15) + 5;
            if (nextProg >= 100) {
              return { ...task, progress: 100, status: "RESOLVED" };
            }
            return { ...task, progress: nextProg };
          } else if (task.status === "QUEUE" && Math.random() > 0.6) {
            return { ...task, status: "PROCESSING", progress: 10 };
          }
          return task;
        });
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [isOverclocked]);

  // Inject a new futuristic animated task to the processing multicouche system
  const handleTriggerTaskExec = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const taskNames = [
      "GDPR ex-post Safety Balance",
      "Vector Synapse Recalibration",
      "Quantum Shield Hardening",
      "Dynamic L7 Directives Shift",
      "Thermal Flow Micro-Correction",
      "NVIDIA 12K Raytracing Raster"
    ];
    const pickedName = taskNames[Math.floor(Math.random() * taskNames.length)];
    const chosenGpuLayer = Math.floor(Math.random() * 12);
    const complexTypes = ["Normal", "Heavy", "Quantum-12K", "Ultra-High Core"];
    const chosenComplexity = complexTypes[Math.floor(Math.random() * complexTypes.length)];

    const newTask: NvidiaTask = {
      id: `nv-${Math.floor(Math.random() * 900) + 200}`,
      name: pickedName,
      status: "QUEUE",
      progress: 0,
      gpuLayer: chosenGpuLayer,
      durationMs: Math.floor(Math.random() * 800) + 200,
      complexity: chosenComplexity
    };

    setTasks(prev => [newTask, ...prev.slice(0, 7)]);
    setPipelineCount(prev => prev + 1);
    setCustomFeedbackMsg(`>>> Dispatched: [${pickedName}] targeting GPU Layer #${chosenGpuLayer} inside 12K container.`);

    // Dispatch synthetic system log
    fetch("/api/system/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: `NVIDIA Multicouche Layer: dispatched execution task '${pickedName}'`, level: "SUCCESS" })
    }).catch(() => {});
  };

  const handlePruneResolved = () => {
    setTasks(prev => prev.filter(t => t.status !== "RESOLVED"));
    setCustomFeedbackMsg("/// Pruned completed execution traces from the active frame buffer. Coherence optimal.");
  };

  return (
    <div className="w-full h-full flex flex-col gap-5 p-1 relative z-10 select-none text-white">
      
      {/* Upper Grid Layout: 12-Layer Brain Graphic + Stats Dashboard */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch min-h-[380px]">
        
        {/* NVIDIA multi-layer visualizer stage (Triangle Area + Holobrain) */}
        <div className="xl:col-span-7 panel-container bg-black/60 border border-white/5 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle grid mesh background */}
          <div className="absolute inset-0 bg-[#00f0ff]/[0.01] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.06)_0%,transparent_75%)] pointer-events-none" />
          
          <div className="flex justify-between items-start border-b border-white/5 pb-3 mb-2 z-10">
            <div>
              <span className="text-[7px] font-mono text-[#00f0ff] font-black uppercase tracking-[0.2em] block">NVIDIA DGX SUPERCELL</span>
              <h3 className="text-xs font-black tracking-widest text-white uppercase mt-0.5">12-LAYER MULTICOUCHE RENDERING PIPELINE</h3>
            </div>
            <div className="flex items-center gap-1.5 bg-[#00f0ff]/10 border border-[#00f0ff]/20 px-2 py-0.5 rounded-full text-[8px] font-mono text-[#00f0ff] font-bold animate-pulse">
              <Sparkles size={10} />
              <span>{renderResolution} LIVE RENDER</span>
            </div>
          </div>

          {/* Central Sandbox Display Canvas: High Futurist Brain in Triangle Shield */}
          <div className="flex-1 flex items-center justify-center relative min-h-[220px]">
             
             {/* Rotational Holographic Rings */}
             <div className="absolute w-56 h-56 rounded-full border border-white/5 animate-[spin_30s_linear_infinite]" />
             <div className="absolute w-44 h-44 rounded-full border border-[#00f0ff]/20 animate-[spin_12s_linear_infinite_reverse] border-dashed" />
             <div className="absolute w-32 h-32 rounded-full border-2 border-dashed border-[#8b5cf6]/20 animate-[spin_8s_linear_infinite]" />

             {/* Dynamic Triangle Shell Bounds */}
             <div className="absolute text-[#00f0ff]/15 flex items-center justify-center animate-[pulse_4s_ease-in-out_infinite]">
                <svg width="240" height="240" viewBox="0 0 100 100" className="opacity-40">
                  <polygon 
                    points="50,12 88,82 12,82" 
                    fill="none" 
                    stroke="url(#nvidia-gradient)" 
                    strokeWidth="1.2"
                    strokeDasharray="2,2" 
                  />
                  <defs>
                    <linearGradient id="nvidia-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00f0ff" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
             </div>

             {/* Dynamic Brain Layers Mapping Core */}
             <div className="absolute w-32 h-32 flex items-center justify-center z-10 transition-transform duration-500 hover:scale-105 cursor-pointer">
                {/* 12 multilayer lines (stacked horizontally/diagonally with depth offset) */}
                <svg width="130" height="130" viewBox="0 0 100 100" className="drop-shadow-[0_0_20px_rgba(0,240,255,0.15)]">
                   {/* Realistic Brain SVG Contour Nodes in Center */}
                   <g transform="translate(0, -2)">
                     {/* Left hemisphere brain lobes with neon trace */}
                     <path 
                       d="M48 22 C34 22, 22 28, 22 42 C22 52, 28 58, 26 68 C24 78, 38 84, 48 84 Z" 
                       fill="none" 
                       stroke={isOverclocked ? "#00f0ff" : "#3b82f6"} 
                       strokeWidth="1.5" 
                       strokeLinecap="round"
                       className="animate-pulse"
                     />
                     {/* Right hemisphere lobes */}
                     <path 
                       d="M52 22 C66 22, 78 28, 78 42 C78 52, 72 58, 74 68 C76 78, 62 84, 52 84 Z" 
                       fill="none" 
                       stroke={isOverclocked ? "#8b5cf6" : "#4f46e5"} 
                       strokeWidth="1.5" 
                       strokeLinecap="round"
                       className="animate-pulse"
                     />
                     {/* Internal Cerebrum Core (represented by high tech dots/synapses) */}
                     <circle cx="50" cy="35" r="3" fill="#ffffff" className="animate-ping" />
                     <circle cx="36" cy="46" r="1.5" fill="#00f0ff" />
                     <circle cx="64" cy="46" r="1.5" fill="#8b5cf6" />
                     <circle cx="38" cy="62" r="2" fill="#ec4899" />
                     <circle cx="62" cy="62" r="2" fill="#00f0ff" />
                     <circle cx="50" cy="53" r="1.5" fill="#ffffff" />
                     <circle cx="50" cy="74" r="2.5" fill="#f59e0b" />

                     {/* Synaptical connections lines animate */}
                     <line x1="36" y1="46" x2="50" y2="35" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                     <line x1="64" y1="46" x2="50" y2="35" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                     <line x1="38" y1="62" x2="50" y2="53" stroke="rgba(200,200,255,0.2)" strokeWidth="0.8" />
                     <line x1="62" y1="62" x2="50" y2="53" stroke="rgba(200,200,255,0.2)" strokeWidth="0.8" />
                     <line x1="50" y1="53" x2="50" y2="74" stroke="rgba(200,200,255,0.2)" strokeWidth="0.8" />
                     <line x1="36" y1="46" x2="38" y2="62" stroke="rgba(0,240,255,0.35)" strokeWidth="1" strokeDasharray="1,1" />
                     <line x1="64" y1="46" x2="62" y2="62" stroke="rgba(139,92,246,0.35)" strokeWidth="1" strokeDasharray="1,1" />
                   </g>
                </svg>
             </div>

             {/* 12 Multicouche HUD Side Indicator: glowing indicator blocks for each of the 12 GPU stack layers */}
             <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-1 select-none pointer-events-none">
               <span className="text-[6.5px] text-gray-500 font-mono scale-95 font-bold mb-1 block">12 LAYERS STACK</span>
               {Array.from({ length: 12 }).map((_, idx) => (
                 <div key={idx} className="flex items-center gap-1.5">
                   <div className={`w-3.5 h-1.5 border transition-all duration-300 rounded-[2px] ${
                     activeLayer === idx ? "bg-[#00f0ff] border-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,1)]" : "bg-black/80 border-white/10"
                   }`} />
                   <span className={`text-[6px] font-mono ${activeLayer === idx ? "text-[#00f0ff] font-bold" : "text-gray-600"}`}>L_{String(idx).padStart(2, "0")}</span>
                 </div>
               ))}
             </div>

             {/* HUD Metrics Indicators on bottom with real-time numeric readouts */}
             <div className="absolute right-4 bottom-4 text-right font-mono text-[8px] space-y-1 text-gray-400 select-none">
                <div className="flex gap-2 justify-end">
                   <span>NVIDIA RASTER_BUFFER:</span>
                   <span className="text-white font-bold">12K SHIFT-8</span>
                </div>
                <div className="flex gap-2 justify-end">
                   <span>MULTICOUCHE LATENCY:</span>
                   <span className="text-[#00f0ff] font-bold">0.038ms</span>
                </div>
                <div className="flex gap-2 justify-end">
                   <span>RAY_MAPPING DENSITY:</span>
                   <span className="text-purple-400 font-bold">16.8M / cm²</span>
                </div>
             </div>

          </div>

          <div className="flex items-center justify-between mt-3 bg-black/40 border border-white/5 p-2 rounded-xl text-[8px] font-mono text-gray-500 font-black uppercase">
             <span>PHYSICAL PLATFORM: DGX-H100-SUPERCLUSTER</span>
             <span className="text-[#00f0ff]">STATUS: {isOverclocked ? "OVERCLOCKED 12K" : "OPTIMAL_NORMAL"}</span>
          </div>

        </div>

        {/* Nvidia Core Stats Controller & Optimization widgets */}
        <div className="xl:col-span-5 flex flex-col justify-between gap-4">
          
          {/* Quick system status parameters metric cards */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="panel-container bg-black/60 border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[7.5px] font-mono uppercase text-gray-500 block">VRAM UTILIZATION</span>
                <span className="text-base text-white font-black block mt-1">{vramUsage}%</span>
              </div>
              <Cpu className="text-[#00f0ff]/60" size={16} />
            </div>

            <div className="panel-container bg-black/60 border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[7.5px] font-mono uppercase text-gray-500 block">DGX COMPUTE TEMP</span>
                <span className={`text-base font-black block mt-1 ${temperature > 85 ? "text-red-500" : temperature > 65 ? "text-[#f59e0b]" : "text-emerald-400"}`}>{temperature}°C</span>
              </div>
              <Flame className={temperature > 70 ? "text-[#f59e0b] animate-bounce" : "text-gray-600"} size={16} />
            </div>

            <div className="panel-container bg-black/60 border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[7.5px] font-mono uppercase text-gray-500 block">12K SYNAPSE HASHES</span>
                <span className="text-base text-purple-400 font-black block mt-1">{hashRate} T-FLOPS</span>
              </div>
              <Activity className="text-purple-500 animate-pulse" size={16} />
            </div>

            <div className="panel-container bg-black/60 border border-white/5 p-4 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[7.5px] font-mono uppercase text-gray-500 block">TOTAL Mapped tasks</span>
                <span className="text-base text-emerald-400 font-black block mt-1">{pipelineCount} RUNNING</span>
              </div>
              <Network className="text-emerald-400" size={16} />
            </div>
          </div>

          {/* Core Controls Dashboard */}
          <div className="panel-container bg-black/60 border border-white/5 p-5 rounded-2xl flex-1 flex flex-col justify-between gap-4">
             <div className="border-b border-white/5 pb-2">
                <span className="text-[8px] font-mono text-gray-400 font-black uppercase">NVIDIA CONTROL MATRIX</span>
             </div>

             <div className="space-y-3 font-mono text-[9.5px]">
                {/* Resolution trigger toggles */}
                <div className="flex justify-between items-center bg-black/40 p-2 border border-white/5 rounded-xl">
                   <span className="text-gray-500 uppercase">Super Resolution Grade:</span>
                   <div className="flex gap-1">
                      {(["4K", "8K", "12K"] as const).map(res => (
                        <button
                          key={res}
                          onClick={() => {
                            setRenderResolution(res);
                            setCustomFeedbackMsg(`>>> Altered Super-Render matrix density to standard ${res} mesh raster.`);
                          }}
                          className={`px-2 py-0.5 border text-[7px] font-bold rounded cursor-pointer transition-all ${
                            renderResolution === res ? "border-[#00f0ff] bg-[#00f0ff]/10 text-[#00f0ff]" : "border-white/5 text-gray-500 hover:text-white"
                          }`}
                        >
                          {res}
                        </button>
                      ))}
                   </div>
                </div>

                {/* Overclock switch */}
                <div className="flex justify-between items-center bg-black/40 p-2 border border-white/5 rounded-xl">
                   <span className="text-gray-500 uppercase">GPU core Overclock (12K boost):</span>
                   <button
                     onClick={() => {
                       setIsOverclocked(!isOverclocked);
                       setCustomFeedbackMsg(isOverclocked ? "/// Disabled high intensity Core Overclock." : ">>> Overclocking DGX multithread architecture. 12K Synaptic output stabilized.");
                     }}
                     className={`px-3 py-1 border text-[7.5px] font-black uppercase rounded cursor-pointer transition-all ${
                       isOverclocked ? "border-red-500 bg-red-500/10 text-red-400" : "border-white/10 text-gray-500 hover:text-white"
                     }`}
                   >
                     {isOverclocked ? "OVERCLOCK ACTIVE" : "CPU SAFE_BYPASS"}
                   </button>
                </div>
             </div>

             {/* Trigger Action dispatchers */}
             <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleTriggerTaskExec()}
                  className="py-2.5 bg-gradient-to-r from-blue-600 to-[#00f0ff] text-black font-black uppercase tracking-widest text-[8.5px] rounded-xl flex items-center justify-center gap-1.5 hover:from-[#00f0ff] hover:to-white cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.1)] transition-all"
                >
                  <Play size={11} />
                  <span>EXECUTE GPU TASK</span>
                </button>
                
                <button
                  onClick={handlePruneResolved}
                  className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white font-mono text-[8.5px] uppercase tracking-widest rounded-xl border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                >
                  CLEAR COMPLETED
                </button>
             </div>

          </div>

        </div>

      </div>

      {/* Task Queue Execution Terminal (Bottom pipeline trace details) */}
      <div className="panel-container bg-black/60 border border-white/5 p-4 rounded-xl space-y-3 shrink-0">
         <div className="flex justify-between items-center text-[7.5px] text-gray-500 font-mono tracking-wider font-bold mb-1 uppercase">
            <span>ACTIVE 12-LAYER MULTICOUCHE TASK WORKFLOWS</span>
            <span className="text-slate-500">Auto balancing active grids...</span>
         </div>

         {/* Grid queue representing tasks actively executing in the brain lobes */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
           {tasks.slice(0, 5).map((task) => (
             <div key={task.id} className="p-3 bg-white/[0.01] border border-white/5 hover:border-[#00f0ff]/20 rounded-xl flex flex-col justify-between transition-all select-none">
                <div className="flex justify-between items-start mb-2">
                  <div className="min-w-0 pr-1">
                     <span className="text-[10px] font-black text-white uppercase tracking-tight block truncate">{task.name}</span>
                     <span className="text-[7px] font-mono text-gray-600 uppercase block mt-0.5">{task.id}</span>
                  </div>
                  <span className={`px-1.5 py-0.5 border text-[6px] font-mono rounded font-black ${
                    task.status === "RESOLVED" ? "text-emerald-400 border-emerald-400/20 bg-emerald-400/5" :
                    task.status === "PROCESSING" ? "text-yellow-400 border-yellow-400/20 bg-yellow-400/5 animate-pulse" :
                    "text-blue-400 border-blue-400/20 bg-blue-400/5"
                  }`}>
                    {task.status}
                  </span>
                </div>

                {/* Progress bar info mapping */}
                <div className="space-y-1.5">
                   <div className="flex justify-between text-[7px] font-mono text-gray-500">
                      <span>LOAD LAYER: L_{task.gpuLayer}</span>
                      <span>{task.progress}%</span>
                   </div>
                   <div className="w-full bg-[#101424] h-1 rounded-full overflow-hidden p-[0.5px]">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${task.status === "RESOLVED" ? "bg-emerald-400" : "bg-[#00f0ff]"}`} 
                        style={{ width: `${task.progress}%` }} 
                      />
                   </div>
                   <span className="text-[7.5px] font-mono text-gray-500 block">Class: {task.complexity}</span>
                </div>
             </div>
           ))}
         </div>

         {/* Floating system feedback code console logs */}
         <div className="p-3 bg-black/90 border border-white/5 rounded-lg text-[8.5px] font-mono text-[#00f0ff] p-2 select-text font-black truncate">
            {customFeedbackMsg}
         </div>
         
      </div>

    </div>
  );
}
