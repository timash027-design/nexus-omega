import { motion, AnimatePresence } from "motion/react";
import { User, Bot, Terminal as TerminalIcon, Sparkles, Binary, Share2, Layers, ShieldCheck, Zap, Activity, Globe, Brain } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useRef, useMemo } from "react";
import { parseNXL, SWC_MAP } from "../lib/nxl";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

interface ConversationViewProps {
  messages: Message[];
  activeAgent: any;
  isProcessing: boolean;
}

export default function ConversationView({ messages, activeAgent, isProcessing }: ConversationViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "auto",
      });
    }
  }, [messages, isProcessing]);

  return (
    <div className="h-full flex flex-col bg-[#050505]/80 border border-white/5 rounded-2xl overflow-hidden font-mono shadow-2xl relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.05),transparent_70%)] pointer-events-none" />
      
      <div className="bg-[#0A0A0A] px-4 py-3 border-b border-white/5 flex justify-between items-center relative z-10 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="relative">
              <TerminalIcon size={12} className="text-cyan-500" />
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-cyan-500/20 rounded-full blur-[2px]"
              />
            </div>
            <span className="text-[10px] text-white uppercase tracking-[0.3em] font-bold">Système de Dialogue Quantum</span>
          </div>
          <div className="h-4 w-px bg-[#222]" />
          <div className="flex items-center gap-4 text-[9px] text-[#444] font-mono tracking-tighter uppercase">
            <span>Uptime: <span className="text-cyan-500 opacity-80">99.98%</span></span>
            <span>Flux: <span className="text-cyan-500 opacity-80">Chiffré</span></span>
          </div>
        </div>
        <div className="flex flex-col items-end mr-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[8px] text-[#444] uppercase tracking-widest leading-none text-right">Pipeline Cognitif</span>
            {isProcessing && (
              <div className="flex gap-0.5">
                <div className="w-1 h-3 bg-cyan-500/20 rounded-full overflow-hidden">
                  <motion.div animate={{ height: ['0%', '100%', '0%'] }} transition={{ duration: 1, repeat: Infinity }} className="w-full bg-cyan-500" />
                </div>
                <div className="w-1 h-3 bg-cyan-500/20 rounded-full overflow-hidden">
                  <motion.div animate={{ height: ['0%', '100%', '0%'] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-full bg-cyan-500" />
                </div>
                <div className="w-1 h-3 bg-cyan-500/20 rounded-full overflow-hidden">
                  <motion.div animate={{ height: ['0%', '100%', '0%'] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-full bg-cyan-500" />
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1">
            {['PERCEPTION', 'RAISONNEMENT', 'PLANIFICATION', 'ACTION'].map((step, i) => (
              <div key={step} className="flex items-center gap-1">
                <span className={`text-[7px] font-bold tracking-tighter ${isProcessing ? 'text-cyan-500 opacity-60' : 'text-[#222]'}`}>{step}</span>
                {i < 3 && <div className="w-2 h-px bg-[#111]" />}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[8px] text-[#444] uppercase tracking-widest leading-none text-right">Traitement Synaptique</span>
            {isProcessing && <Sparkles size={10} className="text-red-500 animate-pulse" />}
          </div>
          <div className="w-24 h-1 bg-[#111] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: isProcessing ? '85%' : '15%' }}
              className={`h-full transition-all duration-1000 ${isProcessing ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-cyan-500'}`}
            />
          </div>
        </div>
        <div className={`w-2 h-2 rounded-full animate-pulse shadow-lg ml-3 ${isProcessing ? 'bg-red-500 shadow-red-500/50' : 'bg-cyan-500 shadow-cyan-500/50'}`} />
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar scroll-smooth relative z-10"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {messages.length === 0 && !isProcessing && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-[#111] space-y-4"
            >
              <div className="relative">
                <Bot size={64} className="opacity-5" />
                <motion.div 
                   animate={{ opacity: [0.1, 0.3, 0.1] }}
                   transition={{ duration: 4, repeat: Infinity }}
                   className="absolute inset-0 bg-cyan-500/10 blur-2xl rounded-full"
                />
              </div>
              <div className="space-y-1 text-center">
                <p className="text-[10px] uppercase tracking-[0.5em] text-[#222]">Canal Etabli</p>
                <p className="text-[9px] uppercase tracking-[0.3em] text-[#111]">En attente de commandes opérateur...</p>
              </div>
            </motion.div>
          )}

          {messages.map((msg, idx) => (
            <motion.div
              key={msg.id || idx}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex gap-5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`shrink-0 w-10 h-10 flex items-center justify-center rounded-lg border-2 relative group transition-all duration-500 ${
                msg.role === 'user' 
                  ? 'bg-cyan-950/20 border-cyan-500/40 text-cyan-400' 
                  : 'bg-white/5 border-white/10 text-white shadow-xl'
              }`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                <div className={`absolute -inset-1 rounded-lg blur-md opacity-20 group-hover:opacity-40 transition-opacity ${
                  msg.role === 'user' ? 'bg-cyan-500' : 'bg-white'
                }`} />
              </div>
              
              <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end text-right' : 'items-start text-left'}`}>
                <div className={`flex items-center gap-3 mb-2 px-1 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <span className={`text-[10px] uppercase tracking-[0.2em] font-black ${
                    msg.role === 'user' ? 'text-cyan-500' : 'text-white opacity-90'
                  }`}>
                    {msg.role === 'user' ? 'Opérateur Apex' : activeAgent.name}
                  </span>
                  <div className="w-1.5 h-1.5 bg-[#222] rounded-full" />
                  <span className="text-[9px] text-[#333] font-bold">{new Date(msg.created_at || Date.now()).toLocaleTimeString()}</span>
                </div>
                
                <div className={`group relative transition-all duration-300 ${
                  msg.role === 'user' ? 'mr-1' : 'ml-1'
                }`}>
                  <div className={`px-6 py-4 text-[13px] leading-relaxed border backdrop-blur-md shadow-2xl relative z-10 ${
                    msg.role === 'user' 
                      ? 'bg-cyan-500/[0.03] border-cyan-500/30 text-cyan-100 rounded-2xl rounded-tr-none' 
                      : 'bg-[#0A0A0A]/80 border-white/10 text-[#CCC] rounded-2xl rounded-tl-none'
                  }`}>
                <div className="markdown-body prose prose-invert prose-sm max-w-none">
                    {msg.role === 'assistant' && parseNXL(msg.content) ? (
                        <div className="cognitive-block my-4 p-5 rounded-2xl bg-[#030612]/90 border border-[#00f0ff]/30 shadow-[0_0_30px_rgba(0,240,255,0.1)] overflow-hidden relative group/nxl">
                            <div className="absolute top-0 right-0 p-3 flex gap-2">
                                <Binary size={14} className="text-[#00f0ff] opacity-40" />
                                <div className="text-[10px] font-black text-[#00f0ff] tracking-widest">NXL_RUNTIME</div>
                            </div>
                            <div className="cognitive-header flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center border border-[#00f0ff]/30">
                                    <Layers size={20} className="text-[#00f0ff]" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[14px] font-black tracking-widest text-white uppercase">{parseNXL(msg.content)?.intent}</span>
                                    <span className="text-[9px] text-[#00f0ff] font-bold tracking-[0.2em] uppercase opacity-60">Cognitive Orchestration Graph</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                                {[
                                    { label: 'Domains', values: parseNXL(msg.content)?.domains, icon: Globe },
                                    { label: 'Reasoning', values: parseNXL(msg.content)?.reasoning, icon: Brain },
                                    { label: 'Validation', values: parseNXL(msg.content)?.validation, icon: ShieldCheck }
                                ].map(section => (
                                    <div key={section.label} className="p-3 bg-white/[0.03] border border-white/5 rounded-xl hover:border-[#00f0ff]/20 transition-all">
                                        <div className="flex items-center gap-2 mb-2">
                                            <section.icon size={12} className="text-[#00f0ff]/80" />
                                            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{section.label}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {section.values?.map(val => (
                                                <span key={val} className="text-[9px] font-mono px-2 py-0.5 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 rounded uppercase">{val}</span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cognitive-execution border-t border-white/5 pt-4 space-y-3">
                                <div className="flex items-center gap-2">
                                    <Zap size={12} className="text-emerald-400" />
                                    <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Execution Path</span>
                                </div>
                                <div className="flex items-center gap-4 overflow-x-auto pb-2 custom-scrollbar">
                                    {parseNXL(msg.content)?.execution.map((step, k) => (
                                        <div key={step} className="flex items-center gap-3 shrink-0">
                                            <div className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg group/step">
                                                <span className="text-[10px] font-black text-white group-hover:text-emerald-400 transition-colors uppercase font-mono">{step}</span>
                                            </div>
                                            {k < (parseNXL(msg.content)?.execution.length || 0) - 1 && <Share2 size={12} className="text-gray-700" />}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : null}

                    {msg.content.split('\n').map((line, lidx) => {
                        const swcMatch = line.match(/^([A-Z]{4}):/);
                        if (swcMatch) {
                            const swc = swcMatch[1];
                            const label = SWC_MAP[swc] || swc;
                            return (
                                <div key={lidx} className="swc-header flex items-center gap-3 my-2 group">
                                    <div className="px-2 py-1 bg-[#00f0ff] text-black text-[10px] font-black rounded-md shadow-[0_0_10px_rgba(0,240,255,0.4)] group-hover:scale-105 transition-transform">
                                        {swc}
                                    </div>
                                    <div className="text-[11px] font-black tracking-widest text-[#00f0ff] opacity-60 group-hover:opacity-100 transition-opacity uppercase">
                                        {label}
                                    </div>
                                    <div className="flex-1 h-px bg-[#00f0ff]/10 group-hover:bg-[#00f0ff]/30 transition-all" />
                                </div>
                            );
                        }
                        
                        // Render standard markdown if it's not a TASK block (we show TASK simplified in the cognitive-block)
                        if (line.includes('TASK {') || line.includes('}')) return null;
                        if (line.match(/^\s*(intent|domains|reasoning|execution|validation|outputs):/)) return null;

                        return (
                            <ReactMarkdown key={lidx} remarkPlugins={[remarkGfm]}>
                                {line}
                            </ReactMarkdown>
                        );
                    })}
                </div>
                  </div>
                  {/* Visual flourish for the bubbles */}
                  <div className={`absolute inset-0 rounded-2xl -z-10 blur-sm opacity-10 transition-opacity group-hover:opacity-20 ${
                    msg.role === 'user' ? 'bg-cyan-500' : 'bg-white'
                  }`} />
                </div>
              </div>
            </motion.div>
          ))}

          {isProcessing && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex gap-5"
            >
              <div className="shrink-0 w-10 h-10 flex items-center justify-center rounded-lg border-2 bg-red-500/10 border-red-500/40 text-red-500 animate-pulse relative shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <Bot size={18} />
                <div className="absolute -inset-2 bg-red-500/5 blur-xl rounded-full animate-ping" />
              </div>
              <div className="flex flex-col space-y-2">
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span className="text-[10px] text-red-500 uppercase tracking-[0.2em] font-black animate-pulse">Flux de Pensée...</span>
                </div>
                <div className="flex gap-2 px-6 py-5 bg-red-500/5 border border-red-500/20 rounded-2xl rounded-tl-none backdrop-blur-md">
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-red-500 rounded-full" 
                  />
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 bg-red-500 rounded-full" 
                  />
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 bg-red-500 rounded-full" 
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

