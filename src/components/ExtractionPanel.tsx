import React from "react";
import { Sparkles, Brain, Cpu, Database, Zap, Activity, Shield, Info, Activity as PulseIcon } from "lucide-react";
import { motion } from "motion/react";
import { api } from "../lib/api";

export default function ExtractionPanel() {
  const handleTransfer = async () => {
    const summary = "Artificial intelligence (AI) is the simulation of human intelligence processes by machines, especially computer systems. These processes include learning (reasoning, and self-correction).";
    await api.logAction("TRANSFER: Sending extracted intelligence to NEXUS Orchestrator...", "SUCCESS");
    
    // Dispatch custom event
    const event = new CustomEvent("nexus-transfer", { 
        detail: { 
            text: `Summarize this extracted content: ${summary}`,
            source: "Web Extraction"
        } 
    });
    window.dispatchEvent(event);
  };

  return (
    <div className="flex flex-col gap-4">
        {/* Transfer Button Section */}
        <div className="flex items-center justify-center py-4 bg-gradient-to-r from-transparent via-[#00f0ff]/5 to-transparent relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <div className="w-[400px] h-1 border-t border-dashed border-[#00f0ff]" />
            </div>
            
            <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="flex items-center gap-4 text-[10px] font-bold text-[#00f0ff] tracking-widest uppercase mb-1">
                   <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2, repeat: Infinity }} className="flex gap-1">
                      <span>»</span><span>»</span><span>»</span>
                   </motion.div>
                   TRANSFER TO NEXUS AI CHAT
                   <motion.div animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: 1 }} className="flex gap-1">
                      <span>«</span><span>«</span><span>«</span>
                   </motion.div>
                </div>
                
                <button 
                    onClick={handleTransfer}
                    className="bg-[#00f0ff] text-black px-8 py-2.5 rounded-full font-black text-xs shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.6)] transition-all uppercase tracking-tighter cursor-pointer active:scale-95"
                >
                    TRANSFER TO AI CHAT
                </button>
                <div className="text-[9px] text-[#00f0ff]/60 uppercase tracking-widest mt-1">Send page content, summary, visuals and data to your AI assistant for analysis and conversation.</div>
            </div>
            
            {/* Brain Visual Overlay */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 opacity-10 pointer-events-none">
                 <Brain size={192} className="text-[#00f0ff] blur-sm animate-pulse" />
            </div>
        </div>

        {/* Data Cards */}
        <div className="grid grid-cols-2 gap-6 h-full p-4">
            {/* Summary */}
            <div className="panel-container p-5 flex flex-col gap-4 rounded-2xl border border-white/5 bg-[#0A0A0A]/80 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00f0ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between relative z-10">
                    <h3 className="text-[11px] font-black text-[#00f0ff] tracking-[0.2em] uppercase flex items-center gap-2">
                        <Info size={14} className="opacity-80" />
                        EXTRACTED SUMMARY
                    </h3>
                    <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest bg-emerald-400/5 px-2 py-1 rounded">Confidence: 96.4%</div>
                </div>
                <div className="text-[12px] leading-relaxed text-gray-300 text-justify relative z-10 font-mono">
                    Artificial intelligence (AI) is the simulation of human intelligence processes by machines, especially computer systems. These processes include learning (reasoning, and self-correction).
                </div>
                <div className="flex-1" />
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative z-10">
                    <div className="h-full bg-emerald-400 w-full opacity-60 shadow-[0_0_10px_#34d399]" />
                </div>
            </div>

            {/* Extracted Data */}
            <div className="panel-container p-5 flex flex-col gap-4 rounded-2xl border border-white/5 bg-[#0A0A0A]/80 shadow-2xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00f0ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between relative z-10">
                    <h3 className="text-[11px] font-black text-[#00f0ff] tracking-[0.2em] uppercase flex items-center gap-2">
                        <PulseIcon size={14} className="opacity-80" />
                        EXTRACTED DATA
                    </h3>
                    <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest bg-emerald-400/5 px-2 py-1 rounded">Quality Score: 94.7%</div>
                </div>
                
                <div className="space-y-2.5 mt-2 relative z-10">
                    {[
                        { label: "Concepts Detected", value: 28 },
                        { label: "Entities Found", value: 42 },
                        { label: "Relations Mapped", value: 67 },
                        { label: "Images Extracted", value: 3 },
                        { label: "Links Discovered", value: 14 },
                    ].map(item => (
                        <div key={item.label} className="flex items-center justify-between text-[11px] font-mono group/item">
                            <span className="text-gray-400 flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-[#00f0ff]/50 rounded-full group-hover/item:bg-[#00f0ff] transition-colors group-hover/item:shadow-[0_0_5px_#00f0ff]" />
                                <span className="group-hover/item:text-white transition-colors">{item.label}</span>
                            </span>
                            <span className="text-[#00f0ff] font-black text-[12px]">{item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
}
