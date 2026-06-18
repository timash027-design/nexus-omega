import React, { useState, useEffect } from "react";
import { 
  Lock, 
  Cpu, 
  Globe, 
  Shield, 
  ShieldCheck, 
  AlertCircle, 
  Activity, 
  Zap, 
  Crosshair, 
  Terminal
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { api } from "../lib/api";

interface SecurityMonitorProps {
  telemetry?: any;
}

const REDTEAM_FLAGS = [
  { id: "RF-42", title: "VECTOR_SPOOF", risk: "CRITICAL", source: "EXTERNAL_IPV6" },
  { id: "RF-99", title: "BUFFER_OVERFLOW_ATTEMPT", risk: "HIGH", source: "INTERNAL_NODE_8" },
  { id: "RF-102", title: "SYBIL_ATTACK_DETECTION", risk: "MEDIUM", source: "MESH_CONSENSUS" }
];

export default function SecurityMonitor({ telemetry }: SecurityMonitorProps) {
  const stability = telemetry?.telemetry?.stability ? parseFloat(telemetry.telemetry.stability) : 0.997;
  const isOptimal = stability > 0.98;
  const [activeFlags, setActiveFlags] = useState(REDTEAM_FLAGS);
  const [activeTab, setActiveTab] = useState<'global' | 'sector'>('global');

  const SECTOR_THREATS: Record<string, any> = {
    "ENERGY": { threats: ["SCADA_EXPLOIT", "GRID_VOLTAGE_STORM"], vuln: "L7_PROTOCOL_DRIFT", vector: "FIRMWARE_SIDELOADING" },
    "FINANCE": { threats: ["FLASH_CRASH_LLM", "QUORUM_POISONING"], vuln: "SETTLEMENT_LATENCY", vector: "HIGH_FREQ_SYNAPSE" },
    "IT_COMM": { threats: ["DDoS_SYNAPTIC", "BGP_HIJACK_NEURAL"], vuln: "BACKBONE_DENSITY", vector: "PACKET_FRAGMENTATION" },
    "WATER": { threats: ["VALVE_PRESSURE_OVERRIDE", "TOXIN_SENSOR_SPOOF"], vuln: "PLC_ISOLATION", vector: "PHYSICAL_ACCESS_POINT" },
    "HEALTH": { threats: ["DATA_EXFIL_PII", "IMPLANT_SYNC_LOSS"], vuln: "RECORD_ENCRYPTION", vector: "WEARABLE_LINK" },
    "SECURITY": { threats: ["BRUTE_FORCE_HGVA", "ROLA_BYPASS"], vuln: "SENTINEL_OVERRIDE", vector: "QUANTUM_STORM" }
  };

  useEffect(() => {
    const interval = setInterval(() => {
        if (Math.random() > 0.7) {
            setActiveFlags(prev => {
                const updated = [...prev];
                if (updated.length > 5) updated.shift();
                updated.push({
                    id: `RF-${Math.floor(Math.random() * 1000)}`,
                    title: `ANOMALY_VECTOR_${Math.random().toString(36).substring(7).toUpperCase()}`,
                    risk: Math.random() > 0.7 ? "CRITICAL" : "HIGH",
                    source: "AUTO_GENERATED"
                });
                return updated;
            });
        }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const runDeepScan = async () => {
    await api.logAction("SEC_SCAN: Initiating HGVA-driven heuristic analysis...", "INFO");
    await new Promise(r => setTimeout(r, 1500));
    await api.logAction("SEC_SCAN: Consensus reached. Integrity: 100%. All Flags Neutered.", "SUCCESS");
    setActiveFlags([]);
  };

  return (
    <div className="panel-container flex flex-col h-full rounded-2xl bg-black/60 border border-white/5 overflow-hidden backdrop-blur-xl">
      <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
         <div className="flex gap-2">
            <button 
                onClick={() => setActiveTab('global')}
                className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${activeTab === 'global' ? 'bg-[#00f0ff] text-black shadow-[0_0_10px_#00f0ff]' : 'text-gray-500 hover:text-white'}`}
            >
                Global
            </button>
            <button 
                onClick={() => setActiveTab('sector')}
                className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${activeTab === 'sector' ? 'bg-purple-500 text-black shadow-[0_0_10px_#a855f7]' : 'text-gray-500 hover:text-white'}`}
            >
                Sector_Matrix
            </button>
         </div>
         <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
                <span className="text-[8px] opacity-40 uppercase tracking-widest font-black leading-none">Security_Index</span>
                <span className={`text-[12px] font-mono font-black glow-text leading-none mt-1 ${!isOptimal ? 'text-red-400' : 'text-[#00f0ff]'}`}>
                    {(stability * 100).toFixed(2)}%
                </span>
            </div>
         </div>
      </div>

      <div className="flex-1 p-4 flex flex-col gap-5 overflow-hidden">
        {activeTab === 'global' ? (
          <>
            <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col items-center justify-center relative group">
                    <div className={`w-28 h-28 border-[3px] ${isOptimal ? "border-emerald-500/10" : "border-red-500/10"} rounded-full flex items-center justify-center relative`}>
                        <div className={`absolute inset-[-4px] border-t-[3px] ${isOptimal ? "border-[#00f0ff] shadow-[0_0_20px_#00f0ff33]" : "border-red-500 shadow-[0_0_20px_#ef444433]"} rounded-full animate-spin`} />
                        <ShieldCheck size={32} className={`${isOptimal ? "text-[#00f0ff]" : "text-red-500"} drop-shadow-[0_0_10px_currentColor]`} />
                    </div>
                </div>
                <div className="flex flex-col gap-2.5 justify-center">
                    {[
                        { label: "Neural_Link", value: "SECURE", color: "text-blue-400" },
                        { label: "Shield_Efficacy", value: (stability * 100).toFixed(1) + "%", color: "text-emerald-400" },
                        { label: "ROLA_Buffer", value: "IMMUNE", color: "text-[#00f0ff]" },
                        { label: "Firewall", value: "REACTIVE", color: "text-amber-400" },
                    ].map((item) => (
                        <div key={item.label}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[8px] font-bold text-gray-600 uppercase tracking-widest">{item.label}</span>
                                <span className={`text-[10px] font-black font-mono ${item.color}`}>{item.value}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-2 min-h-0">
                <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-[#00f0ff] opacity-40 px-1">
                    <span>Active_Anomalies</span>
                    <span>Detected: {activeFlags.length}</span>
                </div>
                <div className="flex-1 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar pr-1">
                    <AnimatePresence mode="popLayout">
                    {activeFlags.map((flag) => (
                        <motion.div 
                            key={flag.id}
                            layout
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className={`p-2 rounded-lg border flex items-center justify-between gap-3 ${flag.risk === 'CRITICAL' ? 'bg-red-500/5 border-red-500/20' : 'bg-white/5 border-white/5'}`}
                        >
                            <div className="flex items-center gap-3">
                                <Crosshair size={12} className={flag.risk === 'CRITICAL' ? 'text-red-500' : 'text-[#00f0ff]'} />
                                <div className="flex flex-col">
                                    <span className="text-[9px] font-black text-white truncate max-w-[120px]">{flag.title}</span>
                                    <span className="text-[7px] font-mono text-gray-600 uppercase">{flag.source}</span>
                                </div>
                            </div>
                            <span className={`text-[8px] font-mono font-bold ${flag.risk === 'CRITICAL' ? 'text-red-500' : 'text-[#00f0ff]'}`}>{flag.risk}</span>
                        </motion.div>
                    ))}
                    </AnimatePresence>
                </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto custom-scrollbar no-scrollbar pr-1">
            {Object.keys(SECTOR_THREATS).map((key) => (
                <div key={key} className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col gap-4 hover:border-purple-500/30 transition-all group">
                    <div className="flex justify-between items-center">
                        <span className="text-[11px] font-black text-[#00f0ff] uppercase tracking-widest">{key}_DOMAIN</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_5px_#10b981]" />
                    </div>
                    <div className="space-y-3">
                        <div>
                            <div className="text-[8px] font-black text-gray-600 uppercase mb-2">Modeling_Threats</div>
                            <div className="flex flex-wrap gap-2">
                                {SECTOR_THREATS[key].threats.map((t: string) => (
                                    <span key={t} className="px-2 py-0.5 bg-red-500/10 border border-red-500/20 rounded text-red-500 text-[8px] font-mono font-bold">{t}</span>
                                ))}
                            </div>
                        </div>
                        <div className="pt-3 border-t border-white/5 flex justify-between gap-4">
                            <div>
                                <div className="text-[7px] text-gray-600 uppercase font-black mb-1">Vuln</div>
                                <div className="text-[9px] font-bold text-white uppercase">{SECTOR_THREATS[key].vuln}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-[7px] text-gray-600 uppercase font-black mb-1">Vector</div>
                                <div className="text-[9px] font-bold text-gray-400 uppercase">{SECTOR_THREATS[key].vector}</div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
          </div>
        )}

        <button 
            onClick={runDeepScan}
            className={`h-10 w-full rounded-xl text-[10px] font-black tracking-[0.2em] uppercase transition-all ${isOptimal ? "bg-[#00f0ff] text-black" : "bg-red-500 text-white"}`}
        >
            <div className="flex items-center justify-center gap-2">
                <Terminal size={12} />
                DEEP_SCAN_INIT
            </div>
        </button>
      </div>
    </div>
  );
}

