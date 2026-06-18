import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AlertCircle, FileText, X, CheckCircle, ChevronDown, ChevronUp } from "lucide-react";
import { api } from "../lib/api";
import { useAuth } from "../lib/firebase";
import Markdown from "react-markdown";

export default function IncidentBriefDisplay() {
  const { user } = useAuth();
  const [brief, setBrief] = useState<{ content: string; timestamp: string; isNominal?: boolean } | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchBrief = async () => {
      try {
        const data = await api.getIncidentBrief();
        if (data && (!brief || data.timestamp !== brief.timestamp)) {
          setBrief(data);
          // Auto-show if it's a new critical brief or if it's the first nominal brief we've seen this session
          if (!data.isNominal || !brief) {
            setDismissed(false);
          }
          setError(false);
        }
      } catch (err) {
        console.error("Failed to fetch incident brief:", err);
        setError(true);
        setBrief({ 
            content: "### ⚠️ CONNECTIVITY WARNING\n\nNEXUS Core is unable to establish a secure handshake with the incident reporting microservice. \n\n**STATUS**: OFFLINE_ASYNC\n**ACTION**: verify infrastructure tunnel stability.", 
            timestamp: new Date().toISOString() 
        });
      }
    };

    fetchBrief();
    const interval = setInterval(fetchBrief, 30000); // 30s poll
    return () => clearInterval(interval);
  }, [brief, user]);

  if (!user || !brief || dismissed) return null;

  const isCritical = !brief.isNominal || error;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="fixed bottom-24 right-8 z-[10000] w-full max-w-md px-4"
      >
        <div className={`relative bg-black/90 backdrop-blur-3xl border rounded-2xl overflow-hidden shadow-2xl transition-all ${isCritical ? 'border-red-500/50 shadow-red-500/20' : 'border-emerald-500/30 shadow-emerald-500/10'}`}>
          <div className={`${isCritical ? 'bg-red-500/15' : 'bg-emerald-500/10'} px-4 py-3 flex items-center justify-between border-b border-white/5`}>
            <div className="flex items-center gap-3">
              <div className={`${isCritical ? 'bg-red-500 animate-pulse' : 'bg-emerald-400'} p-1 rounded-md`}>
                {isCritical ? <AlertCircle size={16} className="text-white" /> : <CheckCircle size={16} className="text-black" />}
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-black tracking-[0.2em] text-white uppercase">
                  {isCritical ? "Incident Brief" : "System Report"}
                </span>
                <span className="text-[8px] font-mono text-white/50 uppercase tracking-widest">
                  {new Date(brief.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setExpanded(!expanded)}
                className="p-1 hover:bg-white/10 rounded transition-colors text-white/60 hover:text-white"
              >
                {expanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>
              <button 
                onClick={() => setDismissed(true)}
                className="p-1 hover:bg-white/10 rounded transition-colors text-white/60 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
          </div>
          
          <AnimatePresence>
            {expanded && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="p-5 max-h-[40vh] overflow-y-auto custom-scrollbar"
              >
                <div className="flex items-start gap-4">
                  <div className="space-y-4 w-full">
                    <div className="prose prose-invert prose-sm max-w-none text-[12px] leading-relaxed font-mono">
                      <Markdown>{brief.content}</Markdown>
                    </div>
                    
                    {isCritical && (
                      <div className="pt-4 border-t border-red-500/20">
                        <div className="text-[8px] text-red-400 font-bold uppercase tracking-[0.3em] mb-1.5 opacity-60">
                          Recommended Action
                        </div>
                        <div className="text-[11px] text-red-200/80 italic leading-snug">
                          Perform L7 kernel audit and stabilize infrastructure ripples immediately.
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {isCritical && (
            <div className="h-0.5 bg-red-500/10">
              <motion.div 
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 60, ease: "linear" }}
                className="h-full bg-red-500"
                onAnimationComplete={() => setDismissed(true)}
              />
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
