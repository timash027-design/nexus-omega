import React, { useState } from "react";
import { Zap, Activity, Database, RefreshCw, Power, Loader2, Play, Cpu, ShieldAlert, CheckCircle2, Shield } from "lucide-react";
import { api } from "../lib/api";
import { orchestrator } from "../lib/orchestrator";

export default function QuickActions() {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const performAction = async (action: any) => {
    setLoadingAction(action.id);
    try {
      if (action.id === 'accel') {
          await api.accelerateSystem(10);
          await api.logAction("COMMAND: SINGULARITY_OVERDRIVE_ACTIVE (10x Acceleration)", "WARNING");
      } else if (action.id === 'proactive') {
          await api.logAction("INITIATING_AUTONOMOUS_COGNITIVE_TASK", "INFO");
          await orchestrator.triggerProactiveTask("NEURAL_SYNTHESIS_LOOP", "PROACTIVE_DEVELOPMENT");
          await new Promise(r => setTimeout(r, 800));
          await api.logAction("PROACTIVE_TASK_DELEGATED: NXL_RUNTIME_ORCHESTRATING", "SUCCESS");
      } else if (action.id === 'bypass') {
          await api.emergencyBypass();
          await api.logAction("CRITICAL: EMERGENCY_SOVEREIGN_BYPASS_ENGAGED", "CRITICAL");
          window.dispatchEvent(new CustomEvent("nexus-refresh-telemetry"));
      } else if (action.id === 'autopilot') {
          await api.deployAutopilot();
          await api.logAction("SUCCESS: DECOHERENCE_AUTOPILOT_ONLINE", "SUCCESS");
          window.dispatchEvent(new CustomEvent("nexus-refresh-telemetry"));
      } else {
          await api.logAction(`COMMAND_INIT: ${action.label} on ${action.component}`, "INFO");
          await new Promise(r => setTimeout(r, 1000)); // Dramatic pause
          await api.evolveSystem(action.label, action.component, action.impact, action.catalog_id);
          await api.logAction(`COMMAND_SUCCESS: ${action.label} completed`, "SUCCESS");
      }
    } catch (err) {
      await api.logAction(`COMMAND_FAILURE: ${action.label} failed`, "ERROR");
    } finally {
      setLoadingAction(null);
    }
  };

  const handleShutdown = async () => {
    if (confirm("CONFIRM EMERGENCY SHUTDOWN? All systems will be suspended.")) {
        await api.logAction("CRITICAL: EMERGENCY SHUTDOWN INITIATED", "ERROR");
        // In a real app we might redirect or show a blank screen
        alert("NEXUS OFFLINE");
    }
  };

  const ACTIONS = [
    { id: "proactive", label: "ACTIVATE PROACTIVE TASK", icon: Play, component: "NXL Runtime", impact: 2.5 },
    { id: "autopilot", label: "DEPLOY AUTOPILOT", icon: Shield, component: "Sovereign Core", impact: 0 },
    { id: "opt", label: "NEURAL SYNTHESIS", icon: Cpu, component: "Global Fabric", impact: 1.8, catalog_id: "HEURISTIC_DIVERGENCE" },
    { id: "accel", label: "SINGULARITY OVERDRIVE", icon: Zap, component: "Evolution Engine", impact: 0 },
    { id: "bypass", label: "SECURITY BYPASS", icon: ShieldAlert, component: "Sovereign Core", impact: 0 },
    { id: "sync", label: "VALIDATE CODESPACE", icon: CheckCircle2, component: "Neural Link", impact: 0.9 },
  ];

  return (
      <div className="panel-container flex flex-col h-full rounded-2xl border border-white/5 bg-[#050505]">
        <div className="panel-header bg-[#0A0A0A]/50 border-b border-white/5 py-3">
           <span className="font-mono tracking-[0.3em] font-black">QUICK ACTIONS</span>
        </div>
        <div className="flex-1 p-3 grid grid-cols-2 gap-3 pb-4">
            {ACTIONS.map(action => (
                <button 
                    key={action.label} 
                    disabled={!!loadingAction}
                    onClick={() => performAction(action)}
                    className="group border border-white/5 rounded-xl bg-gradient-to-b from-[#0A0A0A] to-[#050505] hover:bg-gradient-to-b py-4 px-2 hover:from-[#00f0ff]/20 hover:to-[#00f0ff]/5 hover:border-[#00f0ff]/50 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer shadow-inner relative overflow-hidden disabled:opacity-50"
                >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-10 transition-opacity mix-blend-overlay" />
                    {loadingAction === action.id ? (
                        <div className="w-5 h-5 rounded-full border-2 border-dashed border-[#00f0ff] animate-spin flex items-center justify-center relative z-10" />
                    ) : (
                        <div className="relative z-10 bg-white/5 p-2 rounded-lg group-hover:text-[#00f0ff] group-hover:bg-[#00f0ff]/10 transition-colors">
                           <action.icon size={16} className="text-gray-400 group-hover:text-[#00f0ff] transition-all" />
                        </div>
                    )}
                    <span className="text-[9px] text-center font-bold font-mono text-gray-400 group-hover:text-white tracking-wider leading-none relative z-10 px-1">{action.label}</span>
                    {loadingAction === action.id && (
                        <div className="absolute inset-0 bg-[#00f0ff]/5 animate-pulse" />
                    )}
                </button>
            ))}
            <button 
                onClick={handleShutdown}
                className="btn-emergency col-span-2 rounded flex items-center justify-center gap-2 mt-2 h-10 group cursor-pointer"
            >
                <Power size={14} className="group-hover:animate-pulse" />
                EMERGENCY SHUTDOWN
            </button>
        </div>
      </div>
  );
}
