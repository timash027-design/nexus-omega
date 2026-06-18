import { useState, useEffect, useRef } from "react";
import { Zap, RefreshCw, Layers, TrendingUp, Play, Square } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function OptimizationLoop() {
  const [proposals, setProposals] = useState<any[]>([]);
  const [isEvolving, setIsEvolving] = useState(false);
  const [isAutonomyActive, setIsAutonomyActive] = useState(false);
  const autonomyTimerRef = useRef<NodeJS.Timeout | null>(null);

  const handleEvolve = async (isAuto = false) => {
    if (isEvolving) return;
    setIsEvolving(true);
    try {
      const systemPrompt = `Vous êtes la BOUCLE D'AUTO-OPTIMISATION DU NOYAU AETHER. 
      Analysez l'état actuel de NEXUS OMEGA et proposez une évolution structurelle ou cognitive à fort impact.
      Sortez UNIQUEMENT un objet JSON avec : title (chaîne), description (chaîne), type (chaîne), impact_pct (nombre), component (chaîne), priority (high|medium|low). RÉPONDEZ EN FRANÇAIS.`;

      const responseRes = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemini-3.5-flash",
          contents: [{ parts: [{ text: isAuto ? "AUTOMATIC_LOOP_TRIGGER: Generate NEXT_EVOLUTION proposition based on current entropy." : "MANUAL_INITIATION: Generate NEXT_EVOLUTION proposition." }] }],
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.9,
            responseMimeType: "application/json",
          }
        })
      });

      if (!responseRes.ok) {
        throw new Error(`API error: ${responseRes.statusText}`);
      }
      const resData = await responseRes.json();
      const data = JSON.parse(resData.text || "{}");
      
      // Persist to backend
      const persistRes = await fetch("/api/system/evolve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ evolution: data }),
      });
      
      if (persistRes.ok) {
        setProposals(prev => [data, ...prev].slice(0, 50));
        // Also log
        await fetch("/api/system/log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: `${isAuto ? 'AUTO_EVOLUTION' : 'EVOLUTION'}: Applied "${data.title}" to ${data.component}`, level: "SUCCESS" }),
        });
      }
    } catch (err) {
       console.error(err);
    } finally {
      setIsEvolving(false);
    }
  };

  useEffect(() => {
    if (isAutonomyActive) {
      const tick = () => {
        handleEvolve(true);
        const nextTick = Math.random() * 20000 + 10000; // 10-30 seconds
        autonomyTimerRef.current = setTimeout(tick, nextTick);
      };
      autonomyTimerRef.current = setTimeout(tick, 5000);
    } else {
      if (autonomyTimerRef.current) clearTimeout(autonomyTimerRef.current);
    }
    return () => {
      if (autonomyTimerRef.current) clearTimeout(autonomyTimerRef.current);
    };
  }, [isAutonomyActive]);

  return (
    <div className="flex flex-col h-full gap-4 text-white">
      <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Layers size={14} className="text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#AAA]">Boucle d'Auto-Optimisation</span>
          </div>
          <div className="h-4 w-px bg-[#222]" />
          <button 
            onClick={() => setIsAutonomyActive(!isAutonomyActive)}
            className={`flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-bold transition-all px-2 py-0.5 rounded-sm border ${isAutonomyActive ? 'bg-amber-500/10 border-amber-500 text-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'border-[#222] text-[#444] hover:border-[#444]'}`}
          >
            {isAutonomyActive ? <Square size={10} /> : <Play size={10} />}
            {isAutonomyActive ? 'Autonomie Active' : 'Engager l\'Autonomie'}
          </button>
        </div>
        <button 
          onClick={() => handleEvolve(false)}
          disabled={isEvolving}
          className="flex items-center gap-2 text-[9px] text-amber-500 hover:text-white transition-colors uppercase tracking-[0.2em] font-bold"
        >
          <RefreshCw size={12} className={isEvolving ? 'animate-spin' : ''} />
          Initialiser l'Évolution
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {proposals.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-[#222]">
              <TrendingUp size={48} className="opacity-10 mb-2" />
              <p className="text-[9px] uppercase tracking-[0.3em]">Aucune proposition d'amélioration enregistrée</p>
            </div>
          )}
          {proposals.map((p, i) => (
            <motion.div 
              key={i + (p.title || '')}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              layout
              className={`terminal-border p-4 bg-[#0A0A0A]/60 backdrop-blur-md border-l-2 ${p.priority === 'high' ? 'border-l-red-600' : 'border-l-amber-500/50'} shadow-xl`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-1 h-1 rounded-full ${p.priority === 'high' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`} />
                    <div className="text-[9px] text-[#555] uppercase font-mono tracking-tighter">Instance::{p.type} // {new Date().toLocaleTimeString()}</div>
                  </div>
                  <div className="text-sm font-bold text-white font-display uppercase tracking-widest">{p.title}</div>
                </div>
                <div className="flex items-center gap-2 px-2 py-0.5 bg-amber-500/10 rounded border border-amber-500/20">
                   <TrendingUp size={10} className="text-amber-500" />
                   <span className="text-[9px] font-bold text-amber-500">+{p.impact_pct}% Efficacité</span>
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-[#AAA] mb-4 italic">
                "{p.description}"
              </p>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#111]">
                <div className="space-y-1">
                  <div className="text-[8px] text-[#444] uppercase tracking-widest font-bold">Matrice Cible</div>
                  <div className="text-[10px] text-[#888] font-mono lowercase tracking-tighter">:: {p.component}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[8px] text-[#444] uppercase tracking-widest font-bold">Statut</div>
                  <div className="text-[10px] text-green-500 font-mono tracking-tighter uppercase font-bold">Appliqué & Vérifié</div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
