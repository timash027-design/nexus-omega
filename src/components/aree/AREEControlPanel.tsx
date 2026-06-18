import React, { useState } from "react";
import { Terminal, Send, Zap, Loader2, Play } from "lucide-react";
import { api } from "../../lib/api";
import { motion, AnimatePresence } from "motion/react";
import Holostage from "../Holostage";

export default function AREEControlPanel({ agents }: { agents: any[] }) {
  const [query, setQuery] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || submitting) return;
    
    setSubmitting(true);
    try {
      await api.createAREETask(query);
      setQuery("");
    } catch (err) {
      console.error("Failed to submit task", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Holostage className="p-6 relative overflow-hidden group" maxTilt={10} allowModes={false}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f0ff]/10 blur-[50px] -mr-16 -mt-16 group-hover:bg-[#00f0ff]/20 transition-all pointer-events-none" />
      
      <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400 mb-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
           <Terminal size={14} className="text-[#00f0ff]" />
           Ingest_Task_Kernel
        </div>
        <div className="flex gap-1">
           <div className={`w-1.5 h-1.5 rounded-full ${submitting ? "bg-yellow-400 animate-pulse" : "bg-emerald-400"}`} />
           <span className="text-[7px] font-mono text-gray-500">{submitting ? "PROCESSING" : "READY"}</span>
        </div>
      </h2>

      <form onSubmit={handleSubmit} className="relative z-10">
        <div className="relative mb-4">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Specify autonomous task (e.g. 'Audit nexus stability and propose fixes')..."
            className="w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-[#00f0ff]/40 transition-all resize-none h-32 scrollbar-hide"
          />
          <div className="absolute bottom-3 right-3 flex gap-2">
             <span className="text-[8px] font-mono text-gray-700">MOD_AREE_V1.2</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting || !query.trim()}
          className={`w-full py-4 rounded-2xl font-black text-[10px] tracking-[0.3em] uppercase flex items-center justify-center gap-3 transition-all border-2 ${
            submitting || !query.trim()
              ? "bg-white/5 border-white/5 text-gray-600 cursor-not-allowed"
              : "bg-[#00f0ff]/10 border-[#00f0ff]/20 text-[#00f0ff] hover:bg-[#00f0ff]/20 hover:border-[#00f0ff]/40 shadow-lg shadow-[#00f0ff]/5"
          }`}
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              ORCHESTRATING_SWARM
            </>
          ) : (
            <>
              <Zap size={16} />
              INITIATE_TASK_LOOP
            </>
          )}
        </button>
      </form>

      <div className="mt-6 flex gap-4">
         <div className="flex-1">
            <div className="text-[8px] text-gray-600 font-black uppercase mb-2">Sandbox_Status</div>
            <div className="flex gap-1">
               {Array.from({ length: 4 }).map((_, i) => (
                 <div key={i} className="flex-1 h-0.5 bg-[#00f0ff]/20 rounded-full" />
               ))}
            </div>
         </div>
         <div className="flex gap-4">
            <div className="flex flex-col items-center">
               <span className="text-[7px] text-gray-600 font-black">LATENCY</span>
               <span className="text-[9px] font-mono text-[#00f0ff]">4.2ms</span>
            </div>
            <div className="flex flex-col items-center">
               <span className="text-[7px] text-gray-600 font-black">ENTROPY</span>
               <span className="text-[9px] font-mono text-emerald-400">0.02</span>
            </div>
         </div>
      </div>
    </Holostage>
  );
}
