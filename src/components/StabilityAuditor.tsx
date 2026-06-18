import React, { useEffect, useState, useRef } from "react";
import { api } from "../lib/api";
import { ShieldAlert, Zap, Search, Activity, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface StabilityAuditorProps {
  telemetry: any;
}

export default function StabilityAuditor({ telemetry }: StabilityAuditorProps) {
  const [lastRegen, setLastRegen] = useState<number>(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [anomalyDetected, setAnomalyDetected] = useState(false);
  const [auditLogs, setAuditLogs] = useState<string[]>([]);
  
  const addAuditLog = (msg: string) => {
    setAuditLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 5)]);
  };

  useEffect(() => {
    if (!telemetry) return;

    const analyzeStability = async () => {
      setIsAnalyzing(true);
      
      const t = telemetry?.telemetry;
      const stability_index = t?.stability_index ?? 1.0;
      const sectors = t?.infrastructure || {};
      const load_avg = t?.load_avg ?? 0.05;
      
      // Heuristic for imminent degradation
      const lowStability = stability_index < 0.75;
      const highLoad = load_avg > 0.85;
      const criticalSectors = Object.values(sectors || {}).filter((s: any) => s.status !== "OPTIMAL" || s.load > 0.9).length;

      if (lowStability || highLoad || criticalSectors > 1) {
        setAnomalyDetected(true);
        const now = Date.now();
        
        // Cooldown of 30 seconds between auto-regens to avoid loop
        if (now - lastRegen > 30000) {
          addAuditLog("STABILITY_CRITICAL: Pattern indicative of imminent lattice degradation detected.");
          addAuditLog("PROACTIVE_TRIGGER: Dispatching OMEGA_REGEN_PULSE to Nexus Core...");
          
          try {
            await api.engageRegenerativeLoop(true);
            setLastRegen(now);
            addAuditLog("RECOVERY_INITIATED: Core pulse injected. Monitoring stability convergence.");
            
            // Dispatch custom event for global notification
            window.dispatchEvent(new CustomEvent("nexus-notification", {
              detail: {
                id: "AUTO_STABILITY_AUDIT",
                title: "PROACTIVE STABILITY RECOVERY",
                message: "Stability Auditor detected degradation patterns and triggered a proactive regeneration pulse.",
                type: "warning"
              }
            }));
          } catch (err) {
            addAuditLog("TRIGGER_FAILED: API rejected regeneration signature.");
          }
        }
      } else {
        setAnomalyDetected(false);
      }
      
      setIsAnalyzing(false);
    };

    const timer = setTimeout(analyzeStability, 2000);
    return () => clearTimeout(timer);
  }, [telemetry, lastRegen]);

  return (
    <div className="bg-black/60 border border-white/5 rounded-2xl p-4 backdrop-blur-md overflow-hidden relative">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <Activity size={14} className={isAnalyzing ? "text-[#00f0ff] animate-pulse" : "text-emerald-500"} />
          <span className="text-[10px] font-black text-white uppercase tracking-widest font-mono">Autonomous Stability Auditor</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className={`w-1.5 h-1.5 rounded-full ${anomalyDetected ? "bg-red-500 animate-ping" : "bg-emerald-500"}`} />
          <span className="text-[8px] font-mono text-gray-500 uppercase">{anomalyDetected ? "ANOMALY" : "MONITORING"}</span>
        </div>
      </div>

      <div className="space-y-1.5 min-h-[80px]">
        {auditLogs.length > 0 ? (
          auditLogs.map((log, i) => (
            <div key={i} className={`text-[8px] font-mono leading-tight ${log.includes("CRITICAL") ? "text-red-400" : log.includes("PROACTIVE") ? "text-yellow-400" : "text-gray-400"}`}>
              <span className="text-gray-600 mr-2">»</span>
              {log}
            </div>
          ))
        ) : (
          <div className="text-[8px] font-mono text-gray-600 italic uppercase">Initializing audit telemetry stream...</div>
        )}
      </div>

      {anomalyDetected && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="absolute inset-0 bg-red-500/5 pointer-events-none border border-red-500/20 rounded-2xl"
        />
      )}
    </div>
  );
}
