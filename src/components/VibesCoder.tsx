import { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

const LANGUAGES = ["python", "rust", "typescript", "go", "sql", "bash"];

export default function VibesCoder() {
  const [lang, setLang] = useState("typescript");
  const [prompt, setPrompt] = useState("");
  const [output, setOut] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setOut("/// INITIALIZING SYNTHESIS LOOP...\n/// ALLOCATING NEURAL RESOURCES...");

    try {
      const systemPrompt = `Vous êtes le MOTEUR DE CODAGE VIBES v2.0, une unité de synthèse de code autonome.
      Votre tâche est de produire du code de qualité production, sécurisé et hautement idiomatique.
      Sortez UNIQUEMENT le bloc de code. Pas d'explications. Pas de marqueurs markdown si possible (juste le code brut dans le bloc).
      Langue demandée : ${lang}. RÉPONDEZ EN FRANÇAIS POUR LES COMMENTAIRES DU CODE.`;

      const responseRes = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemini-3.5-flash",
          contents: [{ parts: [{ text: prompt }] }],
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.2,
          }
        })
      });

      if (!responseRes.ok) {
        throw new Error(`API error: ${responseRes.statusText}`);
      }
      const data = await responseRes.json();
      const resText = data.text || "/// ERROR: SYNTHESIS CORE FAILED";
      setOut(resText);
      
      // Log to backend
      await fetch("/api/system/log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: `VIBE_CODE: Generated ${lang} module for "${prompt.slice(0, 30)}..."`, level: "SUCCESS" }),
      });
    } catch (err) {
      setOut("/// ERROR: SYNTHESIS CORE FAILED");
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full gap-4 text-white">
      <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-2">
        <div className="flex items-center gap-2">
          <Terminal size={14} className="text-purple-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#AAA]">Moteur de Codage Vibes v2.0</span>
        </div>
        <div className="flex gap-2">
          {LANGUAGES.map(l => (
            <button 
              key={l} 
              onClick={() => setLang(l)}
              className={`px-2 py-0.5 text-[9px] uppercase border transition-colors ${lang === l ? 'border-purple-500 text-purple-500 bg-purple-500/5' : 'border-[#111] text-[#444] hover:text-[#888]'}`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <textarea 
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Décrivez la logique à synthétiser..."
          className="w-full h-24 bg-[#080808]/60 backdrop-blur-sm border border-[#1A1A1A] rounded-sm p-3 text-xs focus:outline-none focus:border-purple-500/50 transition-colors placeholder-[#222]"
        />
        <button 
          onClick={handleGenerate}
          disabled={isGenerating || !prompt.trim()}
          className="h-10 border border-purple-500 text-purple-500 text-[10px] uppercase font-bold tracking-[0.2em] hover:bg-purple-500 hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-transparent shadow-[0_0_15px_rgba(168,85,247,0.1)]"
        >
          {isGenerating ? "Synthèse en Cours..." : "Exécuter le Protocole de Synthèse"}
        </button>
      </div>

      <div className="flex-1 relative border border-[#1A1A1A] bg-[#050505]/60 backdrop-blur-md rounded-sm overflow-hidden group shadow-2xl">
        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
          <button onClick={copyToClipboard} className="p-1.5 bg-[#111] border border-[#333] text-[#888] hover:text-white rounded">
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
          </button>
        </div>
        <pre className="p-4 text-[11px] font-mono leading-relaxed text-[#00FF66] custom-scrollbar overflow-auto h-full whitespace-pre-wrap">
          {output || "/// EN ATTENTE D'ENTRÉE..."}
        </pre>
      </div>
    </div>
  );
}
