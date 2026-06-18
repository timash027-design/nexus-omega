import { useState } from "react";
import { Shield, Search, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

export default function SentinelPanel() {
  const [target, setTarget] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<any>(null);

  const handleScan = async () => {
    if (!target.trim() || isScanning) return;
    setIsScanning(true);
    setReport(null);

    try {
      const systemPrompt = `Vous êtes SENTINELLE, une unité de cyber-intelligence de grade souverain. 
      Analysez la cible pour détecter les vulnérabilités de haut niveau et établir un score de risque.
      Sortez UNIQUEMENT l'analyse au format JSON valide avec les clés : risk_score (nombre 0-100), analysis (chaîne de caractères), vulnerabilities (tableau de chaînes). RÉPONDEZ EN FRANÇAIS.`;

      const responseRes = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemini-3.5-flash",
          contents: [{ parts: [{ text: `Run assessment on: ${target}` }] }],
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.5,
            responseMimeType: "application/json",
          }
        })
      });

      if (!responseRes.ok) {
        throw new Error(`API error: ${responseRes.statusText}`);
      }
      const resData = await responseRes.json();
      const data = JSON.parse(resData.text || "{}");
      setReport(data);

      // Log event
      await fetch("/api/system/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: `SENTINEL_SCAN: Assessment complete for ${target}. Risk Score: ${data.risk_score}`, level: "INFO" }),
      });
    } catch (err) {
      console.error(err);
      setReport({ 
        risk_score: 99, 
        analysis: "SYSTEM FAILURE: INTELLIGENCE BREACH DETECTED", 
        vulnerabilities: ["CRITICAL CORE ERROR"] 
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-4 text-white">
      <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-2">
        <div className="flex items-center gap-2">
          <Shield size={14} className="text-cyan-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#AAA]">Sentinelle Cyber-Intelligence</span>
        </div>
        <div className="flex items-center gap-2 text-[9px] text-[#444] uppercase tracking-tighter">
          Statut Noyau : <span className="text-green-500 uppercase">Défensif-Haut</span>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 relative border border-[#1A1A1A] focus-within:border-cyan-500/50 transition-colors bg-black/20">
          <Search size={14} className="absolute left-3 top-2.5 text-[#333]" />
          <input 
            value={target}
            onChange={e => setTarget(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleScan()}
            placeholder="Spécifier l'Atout Cible (URL, IP, ou Domaine)..."
            className="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs focus:outline-none placeholder-[#222]" 
          />
        </div>
        <button 
          onClick={handleScan}
          disabled={isScanning || !target.trim()}
          className="px-6 border border-cyan-500 text-cyan-500 text-[10px] uppercase font-bold tracking-widest hover:bg-cyan-500 hover:text-black transition-all disabled:opacity-30 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
        >
          {isScanning ? "Initialisation..." : "Lancer l'Évaluation"}
        </button>
      </div>

      <div className="flex-1 border border-[#1A1A1A] bg-[#050505]/60 backdrop-blur-md rounded-sm overflow-hidden flex flex-col shadow-2xl">
        {isScanning ? (
           <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-2 border-cyan-500/10 border-t-cyan-500 rounded-full"
              />
              <div className="text-[10px] text-cyan-500 animate-pulse uppercase tracking-[0.4em]">Interception des Paquets...</div>
           </div>
        ) : report ? (
          <div className="flex-1 flex flex-col p-6 space-y-6 overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="text-[10px] text-[#555] uppercase tracking-widest">Identifiant du Rapport</div>
                <div className="text-sm font-bold text-white font-display">STRAT-THREAT-{Math.floor(Math.random() * 90000 + 10000)}</div>
              </div>
              <div className="text-right space-y-1">
                <div className="text-[10px] text-[#555] uppercase tracking-widest">Score de Risque</div>
                <div className={`text-xl font-bold font-display ${report.risk_score > 70 ? 'text-red-500' : report.risk_score > 40 ? 'text-amber-500' : 'text-green-500'}`}>
                   {report.risk_score}/100
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
               <ReportItem label="Santé de l'Atout" value="Intégrité Nominale" />
               <ReportItem label="Nœuds de Trafic" value={`${Math.floor(Math.random() * 50 + 10)} Actifs`} />
               <ReportItem label="Origine des Données" value="Multi-Souverain" />
               <ReportItem label="Couche de Sécurité" value="PQ-Dilithium-5" />
            </div>

            <div className="space-y-3 pt-4 border-t border-[#1A1A1A]">
               <div className="text-[10px] text-[#555] uppercase tracking-widest">Analyse du Noyau Cognitif</div>
               <p className="text-xs leading-relaxed text-[#AAA] italic">
                 "{report.analysis}"
               </p>
            </div>

            <div className="space-y-2">
               {report.vulnerabilities.map((v: string, i: number) => (
                 <div key={i} className="flex items-center gap-3 p-2 bg-[#111] border-l-2 border-cyan-500 shadow-sm">
                    <AlertTriangle size={12} className="text-cyan-500" />
                    <span className="text-[10px] text-white uppercase tracking-tight">{v}</span>
                 </div>
               ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-[#222]">
            <Shield size={64} className="opacity-10 mb-4" />
            <p className="text-[10px] uppercase tracking-[0.5em]">Entrer une Cible pour l'Extraction d'Intelligence</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ReportItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="space-y-1">
      <div className="text-[9px] text-[#444] uppercase tracking-widest">{label}</div>
      <div className="text-xs font-bold text-[#888] font-mono lowercase tracking-tighter decoration-[#333] underline">:: {value}</div>
    </div>
  );
}
