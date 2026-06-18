import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldCheck, 
  ChevronsUp, 
  Wind, 
  Flame, 
  Droplet, 
  Activity, 
  Zap, 
  RefreshCw, 
  Cpu, 
  AlertOctagon,
  Wrench,
  CheckCircle2,
  Gauge,
  Thermometer,
  RotateCcw
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";

interface RegenerativeControlProps {
  telemetry?: any;
  onRefresh?: () => void;
}

export default function RegenerativeControl({ telemetry, onRefresh }: RegenerativeControlProps) {
  const [pulseLoading, setPulseLoading] = useState<boolean>(false);
  const [toggleLoading, setToggleLoading] = useState<boolean>(false);
  const [localFeedback, setLocalFeedback] = useState<string>("");

  const regenState = telemetry?.telemetry?.regenerative_loop || {
    active: false,
    power: 0.0,
    coolant_pressure: 0.85,
    repaired_times: 14,
    cooldown_index: 1.0,
    fluid_vector: "NITROGEN_L9"
  };

  const stabilityIndex = telemetry?.telemetry?.stability_index ?? 0.99;
  const isCritical = stabilityIndex < 0.70;

  // Track CPU temperatures
  const cpuMatrix = telemetry?.telemetry?.hardware?.CPU_CORE_MATRIX || [
    { id: "CL-01", status: "ACTIVE", load: 0.45, temp: 42 },
    { id: "CL-02", status: "ACTIVE", load: 0.12, temp: 38 },
    { id: "CL-03", status: "OVERCLOCKED", load: 0.95, temp: 88 },
    { id: "CL-04", status: "ACTIVE", load: 0.22, temp: 39 }
  ];

  const handleToggleLoop = async () => {
    setToggleLoading(true);
    setLocalFeedback("");
    try {
      const nextActiveState = !regenState.active;
      const response = await api.engageRegenerativeLoop(nextActiveState);
      if (response && response.success) {
        setLocalFeedback(nextActiveState 
          ? "REGENERATIVE COOLDOWN ACTIVATED: Liquid nitrogen injectors engaged." 
          : "REGENERATIVE MODE INERT: Switched back to high-load operational substrate."
        );
        if (onRefresh) onRefresh();
      }
    } catch (err: any) {
      setLocalFeedback(`Action potential failed: ${err.message}`);
    } finally {
      setToggleLoading(false);
    }
  };

  const handleManualPulse = async () => {
    setPulseLoading(true);
    setLocalFeedback("");
    try {
      const response = await api.pulseRegenerativeLoop();
      if (response && response.success) {
        setLocalFeedback("RECONSTITUTION_PULSE_INJECTED: Repaired 1.2M sub-logic cache sectors.");
        if (onRefresh) onRefresh();
      }
    } catch (err: any) {
      setLocalFeedback(`Pulse failed: ${err.message}`);
    } finally {
      setPulseLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 overflow-y-auto pb-8 custom-scrollbar">
      
      {/* Banner / Summary Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 p-4 rounded-3xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 px-1.5 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 rounded-lg text-[9px] font-black tracking-widest uppercase">REG_MODULE_V4</span>
            <span className={`text-[9px] font-mono font-bold uppercase flex items-center gap-1 ${regenState.active ? "text-yellow-400 animate-pulse" : "text-emerald-400"}`}>
              {regenState.active ? "● System Cooldown Engage Active" : "● Standard Core Operation Mode"}
            </span>
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Wind className={`text-[#00f0ff] ${regenState.active ? "animate-spin" : ""}`} style={{ animationDuration: '3s' }} size={18} />
            Sovereign_Regeneration_Loop_Substrate
          </h2>
          <p className="text-[10px] text-gray-400 capitalize mt-1 font-mono">
             Dynamic liquid cooling system, component restoration framework, and full stability repair triggers.
          </p>
        </div>

        {/* Indicators */}
        <div className="flex items-center gap-2">
           <div className="bg-black/60 border border-white/5 px-3 py-1.5 rounded-2xl text-center min-w-[90px]">
              <div className="text-[7px] text-gray-500 font-extrabold uppercase">Repaired Tasks</div>
              <div className="text-sm font-black text-emerald-400 font-mono">{regenState.repaired_times ?? 14} times</div>
           </div>
           <div className="bg-black/60 border border-white/5 px-3 py-1.5 rounded-2xl text-center min-w-[90px]">
              <div className="text-[7px] text-gray-500 font-extrabold uppercase">Telemetry Jitter</div>
              <div className="text-sm font-black text-purple-400 font-mono">{(1 - stabilityIndex).toFixed(4)} fs</div>
           </div>
        </div>
      </div>

      {localFeedback && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }} 
          animate={{ opacity: 1, y: 0 }}
          className="p-3.5 rounded-2xl bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-[9.5px] font-mono flex items-center gap-2"
        >
          <CheckCircle2 size={13} className="shrink-0" />
          <span>{localFeedback}</span>
        </motion.div>
      )}

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Core controls column (5 cols) */}
        <Holostage className="lg:col-span-5 p-5 flex flex-col justify-between overflow-hidden relative group min-h-[380px]">
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f0ff]/10 blur-[50px] -mr-16 -mt-16 pointer-events-none" />

           <div>
              <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-2 mb-4">
                 <Gauge size={12} className="text-[#00f0ff]" />
                 INTEGRAL REPAIRE CONTROLS
              </span>

              <div className="p-4 bg-black/60 border border-white/5 rounded-2xl space-y-4 mb-4">
                 <div className="flex justify-between items-center">
                    <span className="text-[10px] font-black text-white uppercase font-sans tracking-wide">ACTIVE REGENERATOR STATUS</span>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded-md ${regenState.active ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" : "bg-gray-500/10 text-gray-400 border border-white/5"} uppercase font-bold`}>
                       {regenState.active ? "Repairing Cores" : "Ambient State"}
                    </span>
                 </div>
                 
                 <p className="text-[9px] text-gray-400 leading-relaxed font-mono">
                    When active, the regeneration pipeline gradually dumps excess core thermal friction, boosts integrity score to 100%, and lowers component loads. Standard operations remain running at calibrated safe boundaries.
                 </p>

                 {/* Visual state representation loop */}
                 <div className="h-3 bg-white/5 rounded-full overflow-hidden relative">
                    <motion.div 
                       className="h-full bg-gradient-to-r from-[#00f0ff] to-emerald-400"
                       initial={{ width: "0%" }}
                       animate={{ width: regenState.active ? "100%" : `${(stabilityIndex * 100)}%` }}
                       transition={{ duration: regenState.active ? 10 : 1, ease: "linear" }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-[7.5px] font-black font-mono text-white mix-blend-difference uppercase">
                       {regenState.active ? "Cooling Phase Power Output: " + Math.round((regenState.power || 0.1) * 100) + "%" : "Stability At " + Math.round(stabilityIndex * 100) + "%"}
                    </div>
                 </div>
              </div>
           </div>

           <div className="space-y-2">
              <button
                onClick={handleToggleLoop}
                disabled={toggleLoading}
                className={`w-full py-3 rounded-xl text-[10px] font-black tracking-widest uppercase transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                  regenState.active 
                    ? "bg-red-500/10 hover:bg-red-500 hover:text-black border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)]" 
                    : "bg-[#00f0ff] hover:brightness-110 text-black border-[#00f0ff] font-extrabold shadow-[0_0_20px_rgba(0,240,255,0.25)]"
                }`}
              >
                {toggleLoading ? (
                  <RefreshCw size={13} className="animate-spin" />
                ) : regenState.active ? (
                  <>
                    <AlertOctagon size={13} />
                    ABORT REGENERATIVE COOLDOWN
                  </>
                ) : (
                  <>
                    <Wrench size={13} />
                    ENGAGE SYSTEM REGENERATION LOOP
                  </>
                )}
              </button>

              <button
                onClick={handleManualPulse}
                disabled={pulseLoading}
                className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white hover:text-[#00f0ff] border border-white/5 hover:border-[#00f0ff]/30 rounded-xl text-[9px] font-black tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {pulseLoading ? (
                  <RefreshCw size={12} className="animate-spin" />
                ) : (
                  <>
                    <Zap size={12} className="text-[#00f0ff]" />
                    INJECT INSTANT REPAIR PULSE
                  </>
                )}
              </button>
           </div>
        </Holostage>

        {/* Dynamic Telemetry Matrix Area for real calibration telemetry (7 cols) */}
        <Holostage className="lg:col-span-7 p-5 flex flex-col justify-between overflow-hidden relative group min-h-[380px]">
           <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] -mr-16 -mt-16 pointer-events-none" />

           <div className="w-full">
              <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-2 mb-4">
                 <Thermometer size={12} className="text-emerald-400" />
                 COMPONENT THERMOMETRY & CORE LOADS
              </span>

              {/* Dynamic core load matrix */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                 {cpuMatrix.map((cpu: any) => {
                    const tempVal = typeof cpu.temp === 'number' ? cpu.temp : parseFloat(cpu.temp || "30");
                    const loadVal = typeof cpu.load === 'number' ? cpu.load : parseFloat(cpu.load || "0.1");
                    const isHot = tempVal > 70;
                    const isCooling = regenState.active;

                    return (
                      <div key={cpu.id} className="p-3 bg-black/50 border border-white/5 rounded-xl flex flex-col justify-between h-[100px]">
                         <div className="flex justify-between items-center">
                            <span className="text-[8.5px] font-black text-white/50">{cpu.id}</span>
                            <span className={`text-[7px] font-mono font-bold px-1 py-0.5 rounded ${isHot ? "bg-red-500/15 text-red-400" : isCooling ? "bg-cyan-500/10 text-[#00f0ff] animate-pulse" : "bg-emerald-500/10 text-emerald-400"}`}>
                               {isHot ? "HOT" : isCooling ? "COLD" : "STABLE"}
                            </span>
                         </div>
                         
                         <div className="mt-2">
                            <div className="text-xs font-black font-mono text-white tracking-widest">{tempVal.toFixed(1)}°C</div>
                            <div className="text-[7.5px] text-gray-500 font-mono mt-0.5 capitalize">load: {Math.round(loadVal * 100)}%</div>
                         </div>

                         {/* Core temperature progress bars */}
                         <div className="h-1 bg-white/5 rounded-full overflow-hidden mt-1">
                            <div 
                              className={`h-full ${isHot ? "bg-red-500" : isCooling ? "bg-cyan-400" : "bg-emerald-400"}`}
                              style={{ width: `${Math.min(100, (tempVal / 100) * 100)}%` }}
                            />
                         </div>
                      </div>
                    );
                 })}
              </div>

              {/* Liquid fluid pressure system monitors */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                 <div className="p-3 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-between">
                    <span className="text-[7.5px] font-black text-gray-500 uppercase tracking-wider">COOLANT LIQUID DENSE</span>
                    <div className="text-sm font-black text-[#00f0ff] uppercase tracking-wide font-mono mt-1">{regenState.fluid_vector || "NITROGEN_L9"}</div>
                    <span className="text-[6.5px] text-gray-600 font-mono mt-0.5">Continuous nitrogen delivery vectors in execution state</span>
                 </div>
                 
                 <div className="p-3 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-between">
                    <span className="text-[7.5px] font-black text-gray-500 uppercase tracking-wider">COOLANT VESSEL PRESSURE</span>
                    <div className="text-sm font-black text-emerald-400 tracking-wide font-mono mt-1">{(regenState.coolant_pressure || 0.85).toFixed(2)} Bar</div>
                    <span className="text-[6.5px] text-gray-600 font-mono mt-0.5">Optimal index threshold limits 0.60 - 1.25 bounds</span>
                 </div>

                 <div className="p-3 bg-black/40 border border-white/5 rounded-2xl flex flex-col justify-between">
                    <span className="text-[7.5px] font-black text-gray-500 uppercase tracking-wider">HARMONIC COOLDOWN RATIO</span>
                    <div className="text-sm font-black text-[#a855f7] tracking-wide font-mono mt-1">
                       {regenState.active ? (1 - (regenState.cooldown_index || 0.1)).toFixed(2) : "0.00"}x
                    </div>
                    <span className="text-[6.5px] text-gray-600 font-mono mt-0.5">Frequency multiplier dump metrics calculations</span>
                 </div>
              </div>
           </div>

           {/* Calibration system help info footer */}
           <div className="mt-4 pt-3 border-t border-white/5 text-gray-500 text-[8px] font-mono leading-relaxed flex items-center gap-1.5 uppercase">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
              <span>Full-Data twin synchronization verified. Core diagnostic frequency output updated instantly.</span>
           </div>
        </Holostage>

      </div>

      {/* Cinematic visual explanation stream / Intelligence console log mapping */}
      <Holostage className="p-4 overflow-hidden shrink-0">
          <div className="flex justify-between items-center mb-2">
             <div className="flex items-center gap-2">
                 <Wind size={12} className="text-[#00f0ff]" />
                 <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">REGEN_DE DIAGNOSTIC_MESSENGER_STREAM</span>
             </div>
             <span className="text-[7px] font-mono text-gray-500">SUITE LEVEL 7 HGVA SECURITY CLEARANCE REQUIRED</span>
          </div>

          <div className="p-3.5 bg-black/55 border border-white/10 rounded-2xl font-mono text-[8.5px] text-gray-300 leading-relaxed max-h-[110px] overflow-y-auto custom-scrollbar">
             {regenState.active ? (
               <div className="space-y-1">
                  <div className="text-yellow-400 text-shadow-sm flex items-center gap-2">
                     <span className="animate-spin text-yellow-400 shrink-0">⟳</span>
                     <span>[WARNING] SYSTEM FLUID ENGAGED: Venting hardware clusters CL-03, injecting coolant nitrogen.</span>
                  </div>
                  <div className="text-[#00f0ff] opacity-80 flex items-center gap-2">
                     <span className="shrink-0">▶</span>
                     <span>RECOVERY INDEX: Rebuilding microservice database schemas, cache efficiency bounds improved to 99.9%.</span>
                  </div>
                  <div className="text-emerald-400 font-bold flex items-center gap-2">
                     <span className="animate-pulse shrink-0">●</span>
                     <span>REPAIR PASS SUCCESSFUL: Restored dynamic stability factor to safe threshold. Core temperature dropped significantly.</span>
                  </div>
               </div>
             ) : (
               <div className="text-gray-400">
                  AMBIENT LOGS: No friction thermal alarms logged. Executive scheduler is handling standard 10000.0 GHz matrix throughput tasks at normal workloads.
               </div>
             )}
          </div>
      </Holostage>
    </div>
  );
}
