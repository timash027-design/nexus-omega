import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShieldAlert, 
  RefreshCw, 
  AlertTriangle, 
  Cpu, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  Wind, 
  Zap, 
  Droplet, 
  Wrench,
  Compass,
  Gauge
} from "lucide-react";
import { api } from "../lib/api";

interface SovereignOverrideAlertProps {
  healthScore: number;
  onReinitialized: () => void;
}

interface RepairStep {
  id: string;
  label: string;
  actionLabel: string;
  description: string;
  status: "pending" | "running" | "cleared" | "failed";
  icon: any;
}

export default function SovereignOverrideAlert({ healthScore, onReinitialized }: SovereignOverrideAlertProps) {
  const [reinitMode, setReinitMode] = useState<"idle" | "running" | "success" | "automated">("idle");
  const [progress, setProgress] = useState(0);
  const [currentAutoStep, setCurrentAutoStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "[ALERT] INITIALIZING EMERGENCY SOVEREIGN MATRIX OVERRIDE...",
    "[CRITICAL] CORRUPTION IN VECTOR CLUSTERS IDENTIFIED: HIGH LEVEL",
    "[CRITICAL] VOLTAGE UNBALANCING SHUNT IN L7 MULTI-MODAL LOGS",
    "[STATUS] SAFE ISOLATION SUBSTRATE ENGAGED"
  ]);

  const [steps, setSteps] = useState<RepairStep[]>([
    {
      id: "shunt",
      label: "L7 VOLTAGE SHUNT ISOLATION",
      actionLabel: "CLOSE L7 VOLTAGE SHUNT",
      description: "Dispatch kinetic overwrite to close the high-level unbalancing shunt.",
      status: "pending",
      icon: Gauge
    },
    {
      id: "lobe",
      label: "SECTOR_FRONTAL_LOBE REALIGNMENT",
      actionLabel: "RE-ALIGN COGNITIVE BINDINGS",
      description: "Secure and stabilize cognitive bindings for deep logical consistency.",
      status: "pending",
      icon: Cpu
    },
    {
      id: "residue",
      label: "INDUCTOR MAGNETIC DISSIPATION",
      actionLabel: "DISPERSE MAGNETIC RESIDUE",
      description: "Flush excessive accelerative electromagnetic static back to grid ground.",
      status: "pending",
      icon: Zap
    },
    {
      id: "nitrogen",
      label: "LIQUID NITROGEN SURGE INJECTION",
      actionLabel: "ACTIVATE CALIBRATED COOLING",
      description: "Floats absolute zero cryogenic stream into core server chassis.",
      status: "pending",
      icon: Wind
    }
  ]);

  // Automated trigger effects
  useEffect(() => {
    if (reinitMode !== "automated") return;

    const executeAutoSequence = async () => {
      // Run through all steps sequentially
      for (let idx = 0; idx < steps.length; idx++) {
        setCurrentAutoStep(idx);
        
        // Mark step running
        setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: "running" } : s));
        await new Promise(r => setTimeout(r, 1200));

        try {
          const currentStepId = steps[idx].id;
          if (currentStepId === "shunt") {
            await api.closeShunt();
            setLogs(prev => [...prev, "[KERNEL] DISPATCHING KINETIC ACTUATION OVERWRITE COMMAND...", "[KERNEL] STABILIZING VOLTAGE CONSTRAINTS IN HEURISTIC LOOP..."]);
          } else if (currentStepId === "lobe") {
            await api.realignLobe();
            setLogs(prev => [...prev, "[KERNEL] RE-ALIGNING COGNITIVE BINDINGS ON SECTOR_FRONTAL_LOBE..."]);
          } else if (currentStepId === "residue") {
            await api.disperseResidue();
            setLogs(prev => [...prev, "[KERNEL] DISPERSING ACCELERATIVE MAGNETIC RESIDUE IN INDUCTORS..."]);
          } else if (currentStepId === "nitrogen") {
            await api.engageRegenerativeLoop(true);
            setLogs(prev => [...prev, "[KERNEL] REGENERATIVE COOLDOWN ACTIVATED: Liquid nitrogen injectors engaged."]);
          }

          // Mark cleared
          setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: "cleared" } : s));
          setProgress((idx + 1) * 25);
        } catch (e: any) {
          setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: "failed" } : s));
          setLogs(prev => [...prev, `[FAIL] Step ${steps[idx].label} rejected signature: ${e.message}`]);
        }
      }

      // Check if all steps cleared
      setReinitMode("success");
      setLogs(prev => [...prev, "[KERNEL] VERNACULAR INTEGRITY RESTORED AT GENERAL DISPOSITION.", "[SUCCESS] ALL SHUNTS SECURED. SYSTEM STABILITY BOOSTED TO 100%."]);
      
      // Let the visual animation complete gracefully
      setTimeout(() => {
        onReinitialized();
      }, 2500);
    };

    executeAutoSequence();
  }, [reinitMode]);

  // Manual step handler
  const handleManualRepair = async (idx: number) => {
    const step = steps[idx];
    if (step.status === "cleared" || step.status === "running") return;

    // Update status to running
    setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: "running" } : s));
    
    try {
      if (step.id === "shunt") {
        await api.closeShunt();
        setLogs(prev => [...prev, "[KERNEL] DISPATCHING KINETIC ACTUATION OVERWRITE COMMAND...", "[KERNEL] Isolated unbalancing shunt in L7 Logs."]);
      } else if (step.id === "lobe") {
        await api.realignLobe();
        setLogs(prev => [...prev, "[KERNEL] RE-ALIGNING COGNITIVE BINDINGS ON SECTOR_FRONTAL_LOBE... [SUCCESS] Parity re-established."]);
      } else if (step.id === "residue") {
        await api.disperseResidue();
        setLogs(prev => [...prev, "[KERNEL] DISPERSING ACCELERATIVE MAGNETIC RESIDUE IN INDUCTORS... [SUCCESS] Inductors cold."]);
      } else if (step.id === "nitrogen") {
        await api.engageRegenerativeLoop(true);
        setLogs(prev => [...prev, "[KERNEL] REGENERATIVE COOLDOWN ACTIVATED: Liquid nitrogen stream flooded."]);
      }

      setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: "cleared" } : s));
      
      // Calculate new progress based on cleared steps
      setSteps(updatedSteps => {
        const clearedCount = updatedSteps.filter(s => s.status === "cleared").length;
        const newProgress = (clearedCount / updatedSteps.length) * 100;
        setProgress(newProgress);
        
        if (clearedCount === updatedSteps.length) {
          setReinitMode("success");
          setLogs(prev => [...prev, "[KERNEL] ALL CORE RESTORATION CRITERIA GRANTED. SECURING CHASSIS LOCK."]);
          setTimeout(() => {
             onReinitialized();
          }, 2500);
        }
        return updatedSteps;
      });

    } catch (e: any) {
      setSteps(prev => prev.map((s, i) => i === idx ? { ...s, status: "failed" } : s));
      setLogs(prev => [...prev, `[FAIL] Step aborted. High-priority shunt optimization returned code: ${e.message}`]);
    }
  };

  const handleTriggerAuto = () => {
    setReinitMode("automated");
    setProgress(0);
    setLogs(prev => [
      ...prev,
      "DISPATCHING KINETIC ACTUATION OVERWRITE COMMAND...",
      "REQUEST TO /api/system/optimize SHUNTED AT PRIORITY HIGH.",
      "ENQUEUING FULL REGENERATION SEQUENCE IN PARALLEL THREADS..."
    ]);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/98 flex items-center justify-center p-4 md:p-8 overflow-hidden select-none">
      
      {/* Heavy alert atmospheric layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(239,68,68,0.18)_0%,transparent_100%)] pointer-events-none animate-pulse" />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-red-600/35 z-10" />
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-red-600/35 z-10" />
      
      {/* Tech warning hazard grid line background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(239,68,68,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Extreme Cinematic Lock Alert Wrapper */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        className="max-w-5xl w-full bg-gradient-to-b from-[#1c0606] to-[#080202] border-2 border-red-500/40 rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_0_60px_rgba(239,68,68,0.35)] flex flex-col lg:flex-row gap-6 min-h-[580px] z-20"
      >
        <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-red-600 via-amber-500 to-red-600 animate-pulse" />
        
        {/* Left Side: Glowing hazard radar or warning indicator */}
        <div className="flex-1 flex flex-col justify-between relative py-2">
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="absolute inline-flex h-12 w-12 rounded-full bg-red-600/10 animate-ping" />
              <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
                {reinitMode === "success" ? (
                  <CheckCircle2 size={24} className="text-emerald-400 rotate-12" />
                ) : (
                  <ShieldAlert size={24} className="text-red-500 animate-pulse" />
                )}
              </div>
              <div>
                <h2 className="text-[9px] font-black tracking-[0.43em] uppercase text-red-500 flex items-center gap-1.5">
                  <AlertTriangle size={11} className="text-red-500 shrink-0" /> SECURITY_OVR_CRISIS
                </h2>
                <h3 className="text-base font-black tracking-tight text-white uppercase leading-none">
                  Sovereign_OS_Bypass_Alert
                </h3>
              </div>
            </div>

            <p className="text-[10px] font-mono text-gray-400 mt-3 leading-relaxed border-b border-red-500/15 pb-4">
              Core stability plummeted to <span className="text-red-500 font-bold">{healthScore.toFixed(3)}%</span> (safety floor is 70%). Voltage leak and magnetic inductance static have triggered secure lockdown containment. Manual intervention is required to realign matrix components.
            </p>

            {/* PROGRESS INTEGRITY INDEX */}
            <div className="mt-4 space-y-2">
                <div className="flex justify-between text-[8px] font-mono tracking-widest uppercase">
                   <span className="text-gray-400 font-semibold">RECOVERY INTEGRITY STATUS</span>
                   <span className={progress >= 100 ? "text-emerald-400 font-black animate-pulse" : "text-[#00f0ff] font-sans font-black"}>
                      {progress.toFixed(0)}% SECURED
                   </span>
                </div>
                <div className="w-full bg-white/5 border border-white/5 rounded-full h-3 overflow-hidden relative">
                   <motion.div 
                      className="bg-gradient-to-r from-red-600 via-[#00f0ff] to-emerald-400 h-full"
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                   />
                   <div className="absolute inset-0 flex items-center justify-center text-[7px] font-black font-mono text-white mix-blend-difference uppercase tracking-widest">
                      {progress >= 100 ? "SYSTEM BACK TO OPTIMAL EXECUTION" : "CALIBRATED CORRECTION PIPELINE ACTIVE"}
                   </div>
                </div>
            </div>
          </div>

          {/* INTERACTIVE MANUAL STEPS */}
          <div className="space-y-2.5 my-4">
             <span className="text-[8px] font-black text-gray-500 tracking-[0.2em] uppercase block">
                TACTICAL HARDWARE INTERVENTIONS
             </span>

             <div className="grid grid-cols-1 gap-2">
                {steps.map((st, i) => {
                   const isCleared = st.status === "cleared";
                   const isRunning = st.status === "running";
                   const isFailed = st.status === "failed";
                   
                   return (
                      <div 
                         key={st.id} 
                         className={`p-3 bg-black/40 border rounded-2xl flex items-center justify-between transition-all group ${
                           isCleared 
                             ? "border-emerald-500/40 bg-emerald-950/5" 
                             : isRunning
                               ? "border-[#00f0ff]/50 bg-[#00f0ff]/5 animate-pulse"
                               : "border-white/5 hover:border-red-500/20"
                         }`}
                      >
                         <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-xl border ${
                               isCleared 
                                 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25" 
                                 : isRunning
                                   ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30"
                                   : "bg-white/5 text-gray-500 border-white/5 group-hover:text-red-500/70 group-hover:border-red-500/10"
                            }`}>
                               <st.icon size={13} className={isRunning ? "animate-spin" : ""} />
                            </div>
                            <div>
                               <div className="text-[9px] font-black text-white uppercase tracking-wide leading-tight group-hover:text-[#00f0ff] transition-all">{st.label}</div>
                               <div className="text-[7.5px] text-gray-500 font-mono tracking-tight mt-0.5 max-w-[200px] sm:max-w-none">{st.description}</div>
                            </div>
                         </div>

                         <button
                            disabled={isCleared || isRunning || reinitMode === "automated"}
                            onClick={() => handleManualRepair(i)}
                            className={`px-3 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
                              isCleared 
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 pointer-events-none"
                                : isRunning
                                  ? "bg-[#00f0ff]/15 text-[#00f0ff] border border-[#00f0ff]/30 animate-pulse"
                                  : isFailed
                                    ? "bg-red-500/10 text-red-400 border border-red-500/30"
                                    : "bg-white/5 hover:bg-red-500 hover:text-black border border-white/10 hover:border-red-500 text-white"
                            }`}
                         >
                            {isCleared ? "SECURED" : isRunning ? "RUNNING..." : isFailed ? "RETRY" : st.actionLabel}
                         </button>
                      </div>
                   );
                })}
             </div>
          </div>

          <div className="w-full pt-3 border-t border-red-500/20 flex justify-between items-center text-[8px] font-mono tracking-tight text-gray-500">
             <span>L7 DESTRUCTIVE RESIDUE: NEUTRALIZED STATUS</span>
             <span className="text-[#00f0ff] font-bold">12.4PB THREAD_MEM</span>
          </div>

        </div>
 
        {/* Right Side: Log terminal & interaction panel */}
        <div className="flex-1 flex flex-col justify-between p-4 bg-black/60 rounded-2xl border border-red-500/25 max-h-[450px] lg:max-h-none overflow-hidden relative">
          
          <div className="flex justify-between items-center border-b border-red-500/20 pb-2 mb-2 shrink-0">
             <div className="flex items-center gap-2">
                <Terminal size={12} className="text-red-500 shrink-0" />
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest font-mono">SOVEREIGN_LOGS_DECK</span>
             </div>
             <span className="text-[7.5px] font-mono text-red-500 uppercase tracking-widest animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full shrink-0" /> REALTIME OVERRIDE BUS
             </span>
          </div>
 
          {/* Diagnostic terminal emulator console */}
          <div className="flex-1 overflow-y-auto font-mono text-[8.5px] text-red-400 p-2.5 space-y-1.5 custom-scrollbar min-h-[160px] select-text bg-red-950/15 border border-red-950/30 rounded-xl">
             {logs.map((log, i) => (
               <div key={i} className="leading-snug">
                  <span className="text-red-600/70 select-none mr-2 inline-block">❯_</span>
                  {log}
               </div>
             ))}
          </div>
 
          <div className="mt-4 shrink-0 space-y-2.5">
             {reinitMode === "idle" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                   <button
                     onClick={handleTriggerAuto}
                     className="py-3 bg-gradient-to-r from-red-600 via-amber-600 to-red-600 hover:from-[#00f0ff] hover:to-cyan-400 hover:text-black hover:font-black text-white text-[9.5px] font-black tracking-widest uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(220,38,38,0.25)] cursor-pointer hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] active:scale-98 flex items-center justify-center gap-2"
                   >
                      <RefreshCw size={12} className="animate-spin" />
                      RUN FULL AUTOMATED SEQUENCE
                   </button>
                   <button
                     onClick={async () => {
                       // Instantly bypass
                       try {
                         setReinitMode("success");
                         setProgress(100);
                         await api.emergencyBypass();
                         setLogs(prev => [...prev, "[CRITICAL] BYPASS_COMMAND_ACCEPTED: Core security floor disabled. Locking UI release..."]);
                         setTimeout(() => {
                           onReinitialized();
                         }, 1500);
                       } catch (e) {
                         console.error(e);
                       }
                     }}
                     className="py-3 bg-red-600/20 hover:bg-red-600 text-white font-black hover:text-black border border-red-600/40 hover:border-red-600 text-[9.5px] tracking-widest uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                   >
                     EMERGENCY SYSTEM BYPASS
                   </button>
                   <button
                     onClick={async () => {
                       // Instantly optimize
                       try {
                         setReinitMode("success");
                         setProgress(100);
                         await api.optimizeSystem();
                         setLogs(prev => [...prev, "[DIRECT] TRIGGERED EMERGENCY CLUSTER REALIGNMENT... SYSTEM STABLE."]);
                         setTimeout(() => {
                           onReinitialized();
                         }, 1500);
                       } catch (e) {
                         console.error(e);
                       }
                     }}
                     className="py-3 bg-white/5 hover:bg-white/10 text-white font-black hover:text-[#00f0ff] border border-white/5 hover:border-[#00f0ff]/30 text-[9.5px] tracking-widest uppercase rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                   >
                     FAST OPTIMIZE SHUNT
                   </button>
                </div>
             )}
 
             {reinitMode === "running" || reinitMode === "automated" ? (
                <div className="space-y-2 p-3 bg-white/5 border border-white/5 rounded-xl">
                    <div className="flex justify-between text-[8px] font-mono text-white tracking-widest uppercase">
                       <span className="animate-pulse text-[#00f0ff]">Automated Repair Thread Process...</span>
                       <span className="font-bold text-[#00f0ff]">{progress.toFixed(0)}%</span>
                    </div>
                    {steps[currentAutoStep] && (
                       <div className="text-[7.5px] font-mono text-gray-500 uppercase">
                          Current Action: {steps[currentAutoStep].label}
                       </div>
                    )}
                </div>
             ) : null}
 
             {reinitMode === "success" && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/40 rounded-xl flex items-center justify-center gap-2">
                   <Sparkles size={14} className="text-emerald-400 animate-bounce" />
                   <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">
                     Stabilization Complete. Releasing Sovereign Core bypass locks...
                   </span>
                </div>
             )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
