import React, { useState } from "react";
import { Info, CheckCircle, AlertTriangle, X, ShieldCheck, Zap, Sliders, ToggleLeft, Layers, CornerDownRight, CheckSquare, Square, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AlertItem {
  id: string;
  time: string;
  message: string;
  status: "Active" | "Acknowledged" | "Remediated";
  type: "INFO" | "WARNING" | "CRITICAL";
  subsystem: "Ingress & Edge Router" | "Relational DB Layer" | "Agent Orchestrator" | "Autonomic Consent Core" | "Episodic memory store";
  description: string;
}

interface RealTimeAlertsProps {
  telemetry?: any;
}

export default function RealTimeAlerts({ telemetry }: RealTimeAlertsProps) {
  const [viewType, setViewType] = useState<"FEED" | "TRIAGE">("TRIAGE");
  const [selectedAlerts, setSelectedAlerts] = useState<string[]>([]);
  const [selectedRemediation, setSelectedRemediation] = useState<string>("");
  const [lastHapticPattern, setLastHapticPattern] = useState<string | null>(null);

  const [alerts, setAlerts] = useState<AlertItem[]>([
    { 
      id: "alert-1", 
      time: "06:44:11", 
      message: "High latency spikes detected", 
      status: "Active", 
      type: "WARNING", 
      subsystem: "Ingress & Edge Router", 
      description: "Edge routers in na-east reporting +120ms congestion over baseline." 
    },
    { 
      id: "alert-2", 
      time: "06:43:45", 
      message: "Database connection pool at 92%", 
      status: "Active", 
      type: "WARNING", 
      subsystem: "Relational DB Layer", 
      description: "PostgreSQL active connections approaching max pool limits. Reconsidering pool allocation." 
    },
    { 
      id: "alert-3", 
      time: "06:42:15", 
      message: "Consensus ballot loop slowed", 
      status: "Active", 
      type: "INFO", 
      subsystem: "Agent Orchestrator", 
      description: "Orchestrating 8-agent swarm tasks is taking longer than 8500ms." 
    },
    { 
      id: "alert-4", 
      time: "06:40:02", 
      message: "Memory SQL persistence mismatch", 
      status: "Active", 
      type: "CRITICAL", 
      subsystem: "Episodic memory store", 
      description: "Mismatch detected in client state save hashes compared to SQLite master entries." 
    },
    { 
      id: "alert-5", 
      time: "06:38:50", 
      message: "Edge packets dropped in Tokyo node", 
      status: "Active", 
      type: "CRITICAL", 
      subsystem: "Ingress & Edge Router", 
      description: "18.4% packet loss detected in ap-east cluster node." 
    }
  ]);

  const triggerHaptic = (pattern: number[] = [100, 50, 100]) => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(pattern);
    }
    setLastHapticPattern(JSON.stringify(pattern));
    setTimeout(() => setLastHapticPattern(null), 2500);
  };

  const handleToggleSelect = (id: string) => {
    triggerHaptic([45]);
    setSelectedAlerts(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleBulkAcknowledge = () => {
    if (selectedAlerts.length === 0) return;
    triggerHaptic([100, 50, 100]);
    setAlerts(prev => 
      prev.map(alert => 
        selectedAlerts.includes(alert.id) 
          ? { ...alert, status: "Acknowledged" } 
          : alert
      )
    );
    setSelectedAlerts([]);
  };

  const handleTriggerRemediation = (command: string) => {
    if (!command || selectedAlerts.length === 0) return;
    triggerHaptic([150, 80, 200]);
    setAlerts(prev => 
      prev.map(alert => 
        selectedAlerts.includes(alert.id) 
          ? { ...alert, status: "Remediated", message: `${alert.message} [RESOLVED]` } 
          : alert
      )
    );
    setSelectedAlerts([]);
    setSelectedRemediation("");
  };

  // Grouping similar anomalies by 'System Subsystem'
  const subsystems: Array<AlertItem["subsystem"]> = [
    "Ingress & Edge Router",
    "Relational DB Layer",
    "Agent Orchestrator",
    "Autonomic Consent Core",
    "Episodic memory store"
  ];

  return (
    <div className="panel-container flex flex-col h-full rounded-lg relative overflow-hidden bg-[#020512]/60 border border-white/5">
      
      {/* Alert Header */}
      <div className="panel-header flex items-center justify-between p-3 border-b border-white/5 bg-black/45">
         <span className="text-[10px] font-black uppercase tracking-wider text-gray-200 flex items-center gap-2">
           <Zap size={12} className="text-red-400 animate-pulse" />
           TRIAGE CENTER & ALERTS
         </span>
         
         <div className="flex gap-1">
             <button 
               onClick={() => { setViewType("FEED"); triggerHaptic([30]); }}
               className={`px-1.5 py-0.5 rounded text-[8px] font-black font-mono transition-all ${viewType === "FEED" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "text-gray-500 hover:text-white"}`}
             >
               FEED
             </button>
             <button 
               onClick={() => { setViewType("TRIAGE"); triggerHaptic([30]); }}
               className={`px-1.5 py-0.5 rounded text-[8px] font-black font-mono transition-all ${viewType === "TRIAGE" ? "bg-red-500/20 text-red-400 border border-red-500/30" : "text-gray-500 hover:text-white"}`}
             >
               GROUPED TRIAGE
             </button>
         </div>
      </div>

      {/* Vibration Toast Indicator */}
      <AnimatePresence>
        {lastHapticPattern && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-black px-2.5 py-1 rounded-full text-[8px] font-mono font-black shadow-lg flex items-center gap-1 uppercase"
          >
            <Sliders size={10} className="animate-spin" />
            Haptic Pattern: {lastHapticPattern} ms
          </motion.div>
        )}
      </AnimatePresence>

      {/* BULK ACTION PANEL */}
      {selectedAlerts.length > 0 && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="bg-red-950/20 border-b border-red-500/20 p-2.5 flex items-center justify-between gap-1 select-none"
        >
          <div className="text-[8.5px] font-mono text-gray-400">
            Selected: <span className="text-white font-black">{selectedAlerts.length} targets</span>
          </div>
          <div className="flex gap-1.5 items-center">
            <button 
              onClick={handleBulkAcknowledge}
              className="px-2 py-1 rounded bg-black/40 border border-white/10 text-[8.5px] font-semibold text-white hover:bg-white/5 cursor-pointer uppercase font-mono"
            >
              Acknowledge
            </button>
            <select
              value={selectedRemediation}
              onChange={(e) => {
                const cmd = e.target.value;
                setSelectedRemediation(cmd);
                if (cmd) handleTriggerRemediation(cmd);
              }}
              className="bg-black/90 border border-white/10 text-white rounded text-[8.5px] font-mono p-1 outline-none uppercase"
            >
              <option value="">-- REMEDIATION --</option>
              <option value="autoscale_ingress">Autoscale Edge Ingress</option>
              <option value="flush_memory_redis">Flush Redis Memory Cache</option>
              <option value="reset_voting_loop">Reset Consensus Swarm</option>
              <option value="rebalance_db_sockets">Reallocate DB Pools</option>
            </select>
          </div>
        </motion.div>
      )}

      {/* Main Alerts Area */}
      <div className="flex-1 p-3 space-y-3 overflow-y-auto custom-scrollbar">
        {viewType === "FEED" ? (
          <div className="space-y-1.5">
            <AnimatePresence mode="popLayout">
              {alerts.map((alert, i) => {
                const isSelected = selectedAlerts.includes(alert.id);
                return (
                  <motion.div 
                    key={alert.id}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className={`flex items-center gap-2.5 text-[10px] p-2 rounded border transition-colors relative cursor-pointer ${
                      isSelected ? "bg-red-500/10 border-red-500/50" : "bg-[#0b122c]/40 border-white/5 hover:bg-white/[0.02]"
                    }`}
                    onClick={() => handleToggleSelect(alert.id)}
                  >
                    <button className="text-gray-500 shrink-0">
                      {isSelected ? <CheckSquare size={13} className="text-red-400" /> : <Square size={13} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[7.5px] text-gray-500 font-mono font-bold">{alert.time} ({alert.subsystem})</span>
                        <span className={`text-[7px] font-black px-1.5 rounded uppercase ${
                          alert.status === 'Remediated' ? 'text-green-400 bg-green-500/5' :
                          alert.status === 'Acknowledged' ? 'text-gray-400 bg-white/5' : 'text-red-400 bg-red-400/5'
                        }`}>{alert.status}</span>
                      </div>
                      <div className="text-white font-black uppercase text-[9.5px] truncate mt-0.5">{alert.message}</div>
                      <p className="text-gray-400 text-[8.5px] leading-tight mt-0.5">{alert.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="space-y-3">
            {subsystems.map((subs) => {
              const subAlerts = alerts.filter(x => x.subsystem === subs);
              if (subAlerts.length === 0) return null;
              
              const activeCount = subAlerts.filter(x => x.status === "Active").length;
              return (
                <div key={subs} className="border border-white/5 rounded-xl bg-black/15 overflow-hidden">
                  <div className="bg-white/[0.02] border-b border-white/5 px-2.5 py-1.5 flex justify-between items-center bg-black/35">
                    <div className="flex items-center gap-1.5">
                      <Layers size={11} className="text-red-400/80 animate-pulse" />
                      <span className="text-[9px] font-bold text-gray-200 uppercase font-mono">{subs}</span>
                    </div>
                    {activeCount > 0 ? (
                      <span className="text-[7px] font-mono font-black px-1.5 py-0.5 bg-red-500/20 text-red-300 rounded border border-red-500/35">
                        {activeCount} ACTIVE ANOMALIES
                      </span>
                    ) : (
                      <span className="text-[7px] font-mono font-black px-1.5 py-0.5 bg-green-500/10 text-green-400 rounded">
                        SECURE_OPTIMAL
                      </span>
                    )}
                  </div>

                  <div className="p-1.5 space-y-1 bg-[#010410]/20">
                    {subAlerts.map(alert => {
                      const isSelected = selectedAlerts.includes(alert.id);
                      return (
                        <div 
                          key={alert.id}
                          onClick={() => handleToggleSelect(alert.id)}
                          className={`group flex items-start gap-2.5 p-2 rounded-lg text-[9px] transition-colors relative cursor-pointer border ${
                            isSelected ? "bg-red-500/5 border-red-500/40" : "bg-black/30 border-transparent hover:bg-white/[0.01]"
                          }`}
                        >
                          <div className="mt-0.5 select-none shrink-0 text-gray-500">
                            {isSelected ? <CheckSquare size={12} className="text-red-400" /> : <Square size={12} />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center text-[7.5px] font-mono text-gray-500 mb-0.5">
                              <span>{alert.time}</span>
                              <span className={`px-1.5 rounded uppercase font-extrabold ${
                                alert.status === 'Remediated' ? 'text-green-400' :
                                alert.status === 'Acknowledged' ? 'text-gray-400' : 'text-red-400'
                              }`}>{alert.status}</span>
                            </div>
                            <div className="text-white font-extrabold uppercase truncate text-[9px]">{alert.message}</div>
                            <p className="text-gray-400 text-[8.5px] mt-0.5 leading-normal">{alert.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-white/5 bg-black/45 text-center flex items-center justify-between">
            <span className="text-[8px] text-gray-500 font-mono">GDPR COMPLIANT ALERTS SECURED ex-post</span>
            <button 
              onClick={() => triggerHaptic([50, 50, 50])}
              className="text-[8.5px] uppercase font-black text-[#00f0ff] hover:text-white tracking-widest cursor-pointer border border-[#00f0ff]/30 px-2 py-0.5 rounded bg-[#00f0ff]/5"
            >
              TEST HAPTIC
            </button>
      </div>
    </div>
  );
}
