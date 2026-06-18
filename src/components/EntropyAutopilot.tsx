import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, 
  Activity, 
  Shield, 
  ShieldAlert, 
  Cpu, 
  Compass, 
  Database,
  Terminal,
  Play,
  Settings,
  AlertTriangle,
  Waves,
  Crosshair,
  Layers,
  Power
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";
import { useStatePersistence } from "../lib/statePersistence";

export default function EntropyAutopilot() {
  const { persistedState, updateConfiguration, logSessionEvent } = useStatePersistence();

  // Local state for immediate responsiveness, backed up by persisted state
  const [energyDensity, setEnergyDensity] = useState(persistedState?.energyDensity ?? 1.5);
  const [stabilityOffset, setStabilityOffset] = useState(persistedState?.stabilityOffset ?? 0.0122);

  const [isDeploying, setIsDeploying] = useState(false);
  const [isDeployed, setIsDeployed] = useState(false);
  const [dispersionVector, setDispersionVector] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);

  // Sync to local state when persisted values load
  useEffect(() => {
    if (persistedState) {
      if (typeof persistedState.energyDensity === "number") {
        setEnergyDensity(persistedState.energyDensity);
      }
      if (typeof persistedState.stabilityOffset === "number") {
        setStabilityOffset(persistedState.stabilityOffset);
      }
    }
  }, [persistedState?.energyDensity, persistedState?.stabilityOffset]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 15)]);
  };

  const calculateVectors = async () => {
    setIsCalculating(true);
    addLog(`INIT_COMPUTATION: Processing density ${energyDensity} Joules/Radian...`);
    
    try {
      const res = await api.calculateDispersion(energyDensity, stabilityOffset);
      setDispersionVector(res.vector);
      addLog(`VECTOR_RESOLVED: ${res.vector.toFixed(6)} units. Status: ${res.resonance_warning ? "WARNING" : "OPTIMAL"}`);
      
      if (res.resonance_warning) {
        addLog("RESONANCE_ALERT: Harmonic feedback detected on L7 channels.");
      }
    } catch (err) {
      addLog("CALCULATION_FAULT: Kernel rejected the input parameters.");
    } finally {
      setIsCalculating(false);
    }
  };

  const deployAutopilot = async () => {
    setIsDeploying(true);
    addLog("AUTOPILOT_DEPLOY_INIT: Synchronizing with Nexus Core...");
    
    try {
      await api.deployAutopilot();
      await new Promise(r => setTimeout(r, 2000));
      setIsDeployed(true);
      addLog("AUTOPILOT_SUCCESS: System Decoherence Autopilot is now ONLINE.");
      addLog("L7_CHANNEL_STAB: Reshaping inductor magnetic fields...");
    } catch (err) {
      addLog("DEPLOY_FAILED: Security handshake failed.");
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 overflow-y-auto pb-10 custom-scrollbar px-1">
      
      {/* HEADER SECTION */}
      <div className="bg-black/90 border-b-4 border-red-500/20 p-8 rounded-t-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="flex justify-between items-start relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="p-1 px-3 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-black tracking-widest text-red-400 uppercase">
                Experimental Subsystem
              </span>
              <span className={`flex items-center gap-1.5 text-[10px] font-bold uppercase ${isDeployed ? "text-emerald-400" : "text-gray-500"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isDeployed ? "bg-emerald-400 animate-pulse" : "bg-gray-600"}`} />
                {isDeployed ? "Autopilot Active" : "Standby Mode"}
              </span>
            </div>
            <h1 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
              <ShieldAlert className="text-red-500" size={36} />
              Decoherence Autopilot
            </h1>
            <p className="text-sm text-gray-500 max-w-2xl mt-3 leading-relaxed font-medium">
              Autonomous entropy dispersion management for post-singularity lattices. Scaling physical inductors to compensate for magnetic fluctuation on L7 channels.
            </p>
          </div>
          
          <button
            onClick={deployAutopilot}
            disabled={isDeploying || isDeployed}
            className={`px-8 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all flex items-center gap-3 border-2 ${
              isDeployed 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
                : isDeploying
                  ? "bg-white/5 text-white/50 border-white/10 animate-pulse"
                  : "bg-red-500 text-black border-red-500 hover:shadow-[0_0_40px_rgba(239,68,68,0.4)] active:scale-95"
            }`}
          >
            {isDeployed ? (
              <Power size={18} />
            ) : isDeploying ? (
              <Zap size={18} className="animate-spin" />
            ) : (
              <Play size={18} />
            )}
            {isDeployed ? "ENGINE ONLINE" : isDeploying ? "DEPLOYING AUTOPILOT..." : "INITIALIZE AUTOPILOT"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT: CALCULATION CORES */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <Holostage className="p-8">
            <h2 className="text-[12px] font-black text-white uppercase tracking-[0.4em] mb-8 flex items-center gap-3">
              <Settings size={16} className="text-red-500" />
              Mathematical Calculation Cores
            </h2>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <span>Wave Energy Density</span>
                  <span className="text-red-400 font-mono">{energyDensity.toFixed(4)} J/Rad</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="50" 
                  step="0.0001" 
                  value={energyDensity}
                  onChange={(e) => setEnergyDensity(parseFloat(e.target.value))}
                  onMouseUp={() => {
                    updateConfiguration({ energyDensity });
                    logSessionEvent("CONFIG_UPDATE", `Altered energy density profile to ${energyDensity.toFixed(4)}`);
                  }}
                  onTouchEnd={() => {
                    updateConfiguration({ energyDensity });
                    logSessionEvent("CONFIG_UPDATE", `Altered energy density profile to ${energyDensity.toFixed(4)}`);
                  }}
                  className="w-full accent-red-500 h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <span>Kinetic Tensor Stability Offset</span>
                  <span className="text-red-400 font-mono">{stabilityOffset.toFixed(4)} Units</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="0.5" 
                  step="0.0001" 
                  value={stabilityOffset}
                  onChange={(e) => setStabilityOffset(parseFloat(e.target.value))}
                  onMouseUp={() => {
                    updateConfiguration({ stabilityOffset });
                    logSessionEvent("CONFIG_UPDATE", `Altered system stability threshold index to ${stabilityOffset.toFixed(4)}`);
                  }}
                  onTouchEnd={() => {
                    updateConfiguration({ stabilityOffset });
                    logSessionEvent("CONFIG_UPDATE", `Altered system stability threshold index to ${stabilityOffset.toFixed(4)}`);
                  }}
                  className="w-full accent-red-500 h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer"
                />
              </div>

              <button
                onClick={calculateVectors}
                disabled={isCalculating}
                className="w-full py-5 bg-white/5 border border-white/10 hover:border-red-500/50 rounded-3xl text-[10px] font-black text-white uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 mt-4"
              >
                {isCalculating ? (
                  <Zap size={16} className="animate-spin text-red-500" />
                ) : (
                  <Crosshair size={16} className="text-red-500" />
                )}
                {isCalculating ? "RESOLVING ENTROPY VECTORS..." : "CALCULATE DISPERSION VECTORS"}
              </button>
            </div>
          </Holostage>

          {/* STATUS CARDS */}
          <div className="grid grid-cols-2 gap-4">
             <div className="p-6 bg-black/40 border border-white/5 rounded-[2rem] flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                   <Waves size={14} className="text-blue-400" />
                   L7 Resonance
                </div>
                <div className="text-2xl font-black text-white font-mono">
                   {dispersionVector ? (dispersionVector * 1.2).toFixed(2) : "0.00"}%
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                     className="h-full bg-blue-400"
                     initial={{ width: 0 }}
                     animate={{ width: dispersionVector ? `${Math.min(100, dispersionVector * 10)}%` : 0 }}
                   />
                </div>
             </div>
             <div className="p-6 bg-black/40 border border-white/5 rounded-[2rem] flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                   <Layers size={14} className="text-purple-400" />
                   Harmonic Load
                </div>
                <div className="text-2xl font-black text-white font-mono">
                   {dispersionVector ? (dispersionVector * 0.85).toFixed(2) : "0.00"}
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                     className="h-full bg-purple-400"
                     initial={{ width: 0 }}
                     animate={{ width: dispersionVector ? `${Math.min(100, dispersionVector * 12)}%` : 0 }}
                   />
                </div>
             </div>
          </div>
        </div>

        {/* RIGHT: OUTPUT & REASONING */}
        <div className="lg:col-span-7 flex flex-col gap-6 h-full">
           
           {/* VECTOR VISUALIZATION */}
           <div className="flex-1 min-h-[400px] bg-black/40 border-2 border-white/5 rounded-[3rem] p-10 flex flex-col relative overflow-hidden group">
              <div className="absolute inset-0 bg-red-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-between items-center relative z-10 mb-8">
                 <div className="flex items-center gap-3">
                    <Activity size={20} className="text-red-500" />
                    <span className="text-[11px] font-black text-white uppercase tracking-widest">Intel Resolution Matrix</span>
                 </div>
                 {dispersionVector && (
                   <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                     dispersionVector > 8.0 ? "border-red-500 text-red-500 bg-red-500/10" : "border-emerald-500 text-emerald-500 bg-emerald-500/10"
                   }`}>
                     {dispersionVector > 8.0 ? "Critical Resonance" : "Stable Lattice"}
                   </span>
                 )}
              </div>

              <div className="flex-1 flex flex-col items-center justify-center relative">
                 {dispersionVector ? (
                   <motion.div 
                     initial={{ scale: 0.8, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className="flex flex-col items-center gap-8"
                   >
                     <div className="relative">
                        <motion.div 
                          className="w-48 h-48 rounded-full border-4 border-dashed border-red-500/30 flex items-center justify-center"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="text-5xl font-black text-white tracking-widest font-mono">
                              {dispersionVector.toFixed(4)}
                           </div>
                        </div>
                        {dispersionVector > 8.0 && (
                          <motion.div 
                            className="absolute inset-0 rounded-full border-4 border-red-500"
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                     </div>
                     <div className="text-center space-y-2">
                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">Resolved Entropy Vector</div>
                        <div className="text-xs text-red-400 font-mono tracking-widest uppercase">
                          B-parameter: [{dispersionVector.toFixed(1)} / 8.0] Control Ceiling
                        </div>
                     </div>
                   </motion.div>
                 ) : (
                   <div className="text-center space-y-4 opacity-30">
                      <Compass size={64} className="mx-auto text-gray-600" />
                      <div className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em]">Awaiting Simulation Data</div>
                   </div>
                 )}
              </div>

              <div className="mt-8 bg-white/5 border border-white/10 rounded-[2rem] p-6 relative z-10">
                 <div className="flex items-center gap-2 mb-3">
                    <Terminal size={14} className="text-red-500" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Kernel Reasoning Synthesis</span>
                 </div>
                 <p className="text-[11px] text-gray-400 leading-relaxed italic font-medium">
                   {dispersionVector 
                     ? (dispersionVector > 8.0 
                        ? "DANGER: Vector exceeds harmonic ceiling. Scaling inductors to maximum flux compensation. L7 channels approaching saturation point. Divert all kinetic energy to stability tensors immediately." 
                        : "SYSTEM_OPTIMAL: Entropy dispersion within sustainable coefficients. Inductors operating in high-efficiency B-range. No significant magnetic fluctuation detected on frontal node subsystems.")
                     : "Executive summary standby. Run calculation core to synthesize reasoning output."}
                 </p>
              </div>
           </div>

           {/* LOGS */}
           <div className="h-48 bg-black/60 border border-white/5 rounded-[2rem] p-6 flex flex-col gap-3 font-mono text-[9px]">
              <div className="flex justify-between items-center text-gray-600 uppercase tracking-widest border-b border-white/5 pb-2">
                 <span>Autopilot Event Stream</span>
                 <span className="text-red-500 animate-pulse">Live</span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1.5 text-gray-500">
                 {logs.length > 0 ? (
                   logs.map((log, i) => (
                     <div key={i} className={log.includes("RESONANCE") || log.includes("FAILED") ? "text-red-400" : log.includes("ONLINE") ? "text-emerald-400" : ""}>
                        <span className="text-white/20 mr-2">»</span> {log}
                     </div>
                   ))
                 ) : (
                   <div className="text-gray-700 italic">No activity detected. Autopilot idle.</div>
                 )}
              </div>
           </div>

        </div>
      </div>
    </div>
  );
}
