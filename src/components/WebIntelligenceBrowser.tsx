import React, { useState, useEffect } from "react";
import { Globe, Lock, MoreHorizontal, ArrowLeft, ArrowRight, RefreshCw, Plus, Maximize2, X, Search, Loader2, ShieldOff, Ghost, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { api } from "../lib/api";

type TabMode = "BROWSER" | "PRIVATE" | "TOR" | "DEEP WEB" | "AI ANALYSIS";

export default function WebIntelligenceBrowser() {
  const [url, setUrl] = useState("https://en.wikipedia.org/wiki/Artificial_intelligence");
  const [activeMode, setActiveMode] = useState<TabMode>("BROWSER");
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<string[]>(["https://en.wikipedia.org/wiki/Artificial_intelligence"]);

  const navigate = async (newUrl: string) => {
    setIsLoading(true);
    await api.logAction(`BROWSER: Navigating to ${newUrl}...`, "INFO");
    await new Promise(r => setTimeout(r, 1000));
    setUrl(newUrl);
    setHistory(prev => [...prev, newUrl]);
    setIsLoading(false);
    await api.logAction(`BROWSER: Page loaded successfully.`, "SUCCESS");
  };

  const reload = () => navigate(url);

  return (
    <div className="flex flex-col h-full bg-[#050505] rounded-t-2xl overflow-hidden relative">
      {/* Browser Controls */}
      <div className="bg-[#0A0A0A] px-4 py-3 border-b border-white/5 flex items-center gap-4 relative z-10 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <AnimatePresence mode="popLayout">
          {isLoading ? (
             <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
               <Loader2 size={14} className="animate-spin text-[#00f0ff]" />
             </motion.div>
          ) : (
            <div className="flex gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
                <div className="w-3 h-3 rounded-full bg-red-500/80 shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80 shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
                <div className="w-3 h-3 rounded-full bg-green-500/80 shadow-[0_0_5px_rgba(34,197,94,0.5)]" />
            </div>
          )}
          </AnimatePresence>
          <div className="flex items-center gap-3 ml-4">
            <button className="text-gray-500 hover:text-white transition-colors cursor-pointer active:scale-95"><ArrowLeft size={16} /></button>
            <button className="text-gray-500 hover:text-white transition-colors cursor-pointer active:scale-95"><ArrowRight size={16} /></button>
            <button onClick={reload} className="text-[#00f0ff] hover:scale-110 transition-all cursor-pointer active:scale-95"><RefreshCw size={14} className={isLoading ? "animate-spin" : ""} /></button>
          </div>
        </div>

        <div className="flex-1 flex items-center bg-[#050505] border border-white/10 rounded-xl px-4 py-1.5 gap-3 mx-2 focus-within:border-[#00f0ff]/50 focus-within:bg-[#00f0ff]/[0.02] focus-within:shadow-[0_0_15px_rgba(0,240,255,0.1)] transition-all">
          {activeMode === "BROWSER" && <Lock size={12} className="text-emerald-400" />}
          {activeMode === "TOR" && <ShieldOff size={12} className="text-yellow-400" />}
          {activeMode === "DEEP WEB" && <Ghost size={12} className="text-purple-400" />}
          {activeMode === "AI ANALYSIS" && <Zap size={14} className="text-[#00f0ff] animate-pulse drop-shadow-[0_0_5px_#00f0ff]" />}
          
          <input 
            type="text" 
            value={url} 
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && navigate(url)}
            className="bg-transparent text-[12px] tracking-wider text-[#00f0ff] outline-none flex-1 font-mono font-black"
            placeholder="ENTER SEMANTIC TARGET URL..."
          />
          <div className="flex items-center gap-3">
            <RefreshCw size={12} className="text-gray-600 cursor-pointer hover:text-[#00f0ff] transition-colors" onClick={reload} />
            <Maximize2 size={12} className="text-gray-600 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>

        <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-6 h-6 border border-white/10 rounded-md bg-white/5 cursor-pointer hover:bg-[#00f0ff]/20 hover:border-[#00f0ff]/50 hover:text-[#00f0ff] transition-all text-gray-400">
                <Plus size={14} />
            </div>
            <div className="w-px h-4 bg-white/10" />
            <Maximize2 size={16} className="text-gray-500 cursor-pointer hover:text-white transition-colors" />
            <X size={16} className="text-gray-500 cursor-pointer hover:text-red-400 transition-colors" />
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-[#050505] px-5 py-2 flex items-center gap-8 border-b border-white/5 overflow-x-auto custom-scrollbar relative z-10 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
        {(["BROWSER", "PRIVATE", "TOR", "DEEP WEB", "AI ANALYSIS"] as TabMode[]).map((mode) => (
           <button 
             key={mode}
             onClick={() => setActiveMode(mode)}
             className={`text-[10px] font-black tracking-[0.2em] uppercase transition-all flex items-center gap-2 cursor-pointer pb-2 relative top-1 ${activeMode === mode ? 'text-[#00f0ff]' : 'text-gray-500 hover:text-white'}`}
           >
             {activeMode === mode && (
                <>
                    <div className="absolute -bottom-[5px] left-0 right-0 h-1 bg-[#00f0ff] rounded-t-full shadow-[0_0_10px_#00f0ff]" />
                    <div className={`w-1.5 h-1.5 rounded-full ${mode === 'AI ANALYSIS' ? 'bg-[#00f0ff] animate-pulse shadow-[0_0_5px_#00f0ff]' : 'bg-[#00f0ff]'}`} />
                </>
             )}
             {mode}
           </button>
        ))}
      </div>

      {/* Browser Content */}
      <div className={`flex-1 overflow-y-auto custom-scrollbar relative transition-duration-1000 ${activeMode === 'BROWSER' ? 'bg-white text-[#111]' : activeMode === 'AI ANALYSIS' ? 'bg-[#050505] text-[#00f0ff]' : 'bg-[#0A0A0A] text-gray-200'}`}>
        {activeMode === 'AI ANALYSIS' && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.08),transparent_70%)] pointer-events-none" />}
        <AnimatePresence mode="wait">
        {isLoading ? (
            <motion.div 
               key="loading"
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               exit={{ opacity: 0 }}
               className="absolute inset-0 flex items-center justify-center backdrop-blur-sm z-20"
            >
               <div className="flex flex-col items-center gap-4">
                 <Loader2 size={48} className="animate-spin text-[#00f0ff]" />
                 <span className="text-[10px] font-black tracking-widest uppercase animate-pulse">Synchronizing Cognitive Link...</span>
               </div>
            </motion.div>
        ) : null}
        </AnimatePresence>

        <div className={`p-6 ${isLoading ? 'blur-sm grayscale opacity-50' : 'transition-all duration-700'}`}>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <img 
                        src={activeMode === 'AI ANALYSIS' ? "https://ais-pre-qvbmqmpxmic57ykqd3zzcm-242434081390.us-east1.run.app/favicon.ico" : "https://upload.wikimedia.org/wikipedia/en/thumb/8/80/Wikipedia-logo-v2.svg/100px-Wikipedia-logo-v2.svg.png"} 
                        alt="Wiki" 
                        className={`w-10 h-10 ${activeMode === 'AI ANALYSIS' ? 'filter invert brightness-200 contrast-200 animate-pulse' : ''}`} 
                    />
                    <div>
                       <h1 className={`text-xl ${activeMode === 'BROWSER' ? 'font-serif' : 'font-black uppercase tracking-tighter'}`}>
                           {activeMode === 'AI ANALYSIS' ? 'NEXUS COGNITIVE ANALYSIS' : 'Artificial intelligence'}
                       </h1>
                       <div className="text-xs opacity-60 italic">{activeMode === 'AI ANALYSIS' ? 'Classified Data Stream' : 'From Wikipedia, the free encyclopedia'}</div>
                    </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold">
                    <span className="opacity-80 cursor-pointer hover:opacity-100">Read</span>
                    <span className="opacity-80 cursor-pointer hover:opacity-100">View source</span>
                    <span className="opacity-80 cursor-pointer hover:opacity-100">View history</span>
                    <div className="relative">
                        <input type="text" placeholder="Search..." className={`border rounded px-8 py-1 text-xs w-48 ${activeMode === 'BROWSER' ? 'bg-white border-gray-300' : 'bg-black/40 border-[#1e2a4a]'}`} />
                        <Search className="absolute left-2 top-1.5 opacity-40" size={14} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-[200px_1fr] gap-8">
                <div className="text-xs space-y-4 font-bold opacity-80">
                    <div className="border-b border-black/5 pb-1">Main page</div>
                    <div>Contents</div>
                    <div>Featured content</div>
                    <div>Current events</div>
                    <div>Random article</div>
                    <div>Donate</div>
                </div>
                <div className="space-y-4 leading-relaxed text-sm">
                    <p>
                        <b>Artificial intelligence (AI)</b> is intelligence demonstrated by <b>machines</b>, as opposed to the <b>natural intelligence</b> displayed by animals including humans.
                    </p>
                    <p>
                        AI research is defined as the study of "intelligent agents": any system that perceives its environment and takes actions that maximize its chance of achieving its goals. {activeMode === 'AI ANALYSIS' && <span className="bg-[#00f0ff]/20 px-1 font-black">[ANALYSIS: NEURAL CAPACITY DEPLETION DETECTED]</span>}
                    </p>
                    <div className={`p-4 rounded float-right ml-4 mb-4 w-64 border ${activeMode === 'BROWSER' ? 'bg-[#f8f9fa] border-gray-300' : 'bg-black/40 border-[#1e2a4a]'}`}>
                        <img 
                            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Human_brain_and_artificial_intelligence.svg/500px-Human_brain_and_artificial_intelligence.svg.png" 
                            alt="AI" 
                            className={`w-full h-auto rounded ${activeMode === 'AI ANALYSIS' ? 'filter hue-rotate-180 brightness-150' : ''}`} 
                        />
                        <div className="text-[10px] opacity-60 mt-2 italic">Representation of a human brain merging with digital circuits.</div>
                    </div>
                    <p>
                        As machines become increasingly capable, tasks considered to require "intelligence" are often removed from the definition of AI, a phenomenon known as the AI effect. {activeMode === 'TOR' && <span className="text-yellow-400 font-mono">[WARNING: ENCRYPTED PEER DETECTED]</span>}
                    </p>
                    {activeMode === 'AI ANALYSIS' && (
                        <div className="p-4 border border-[#00f0ff]/30 bg-[#00f0ff]/5 rounded-lg font-mono text-[10px] space-y-2">
                             <div className="flex justify-between border-b border-[#00f0ff]/10 pb-1">
                                <span>SEMANTIC DENSITY:</span>
                                <span className="text-[#00f0ff]">98.72%</span>
                             </div>
                             <div className="flex justify-between border-b border-[#00f0ff]/10 pb-1">
                                <span>TRUTH PROBABILITY:</span>
                                <span className="text-[#00f0ff]">99.8%</span>
                             </div>
                             <div className="flex justify-between">
                                <span>KNOWLEDGE GRAPH NODES:</span>
                                <span className="text-[#00f0ff]">1.2M</span>
                             </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
