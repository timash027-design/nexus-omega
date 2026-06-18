import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Activity, Mic, Settings, Brain, Globe, Database, Cpu, ShieldCheck, Eraser, Search, Zap, GitBranch, Binary, Terminal, Code, RefreshCw, Layers } from "lucide-react";
import { Macro } from "../types/macros";

import { api } from "../lib/api";
import { orchestrator } from "../lib/orchestrator";
import { useAuth, db, handleFirestoreError, OperationType } from "../lib/firebase";
import { collection, query, where, getDocs, addDoc, serverTimestamp, orderBy, setDoc, doc, onSnapshot } from "firebase/firestore";
import ConversationView from "./ConversationView";

interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
  created_at: string;
}

interface ContextBuffer {
  interactions: { role: string; content: string; timestamp: string }[];
  activeTopic: string;
  totalTokensSimulated: number;
  lastBufferFlush: string;
}

export default function AIOrchestratorChat() {
  const { user } = useAuth();
  const [selectedModel, setSelectedModel] = useState("gemini-3.5-flash");
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [contextBuffer, setContextBuffer] = useState<ContextBuffer | null>(null);
  const [macros, setMacros] = useState<Macro[]>(() => {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            const saved = window.localStorage.getItem("nexus_macros");
            return saved ? JSON.parse(saved) : [];
        }
    } catch(e) {}
    return [];
  });
  
  useEffect(() => {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem("nexus_macros", JSON.stringify(macros));
        }
    } catch(e) {}
  }, [macros]);
  const [causalInsights, setCausalInsights] = useState<any[]>([]);
  const [reasoningSteps, setReasoningSteps] = useState<any[]>([]);
  const [isSearchingVector, setIsSearchingVector] = useState(false);

  useEffect(() => {
    const unsubCausal = orchestrator.subscribeCausal(setCausalInsights);
    const unsubTrace = orchestrator.subscribeTrace(setReasoningSteps);
    return () => {
        unsubCausal();
        unsubTrace();
    };
  }, []);

  // Initialize session and manage event listeners safely
  useEffect(() => {
    if (!user) return;

    const initSession = async () => {
      try {
        const sessionsQuery = query(collection(db, "sessions"), where("userId", "==", user.uid));
        const sessionDocs = await getDocs(sessionsQuery);
        let currentSessionId = "";
        
        if (!sessionDocs.empty) {
          const sessions = sessionDocs.docs.map(d => ({ id: d.id, ...d.data() as any }));
          currentSessionId = sessions[0].id;
          setSessionId(currentSessionId);
          if (sessions[0].contextBuffer) {
            setContextBuffer(sessions[0].contextBuffer);
          }
        } else {
          try {
            const newSession = await addDoc(collection(db, "sessions"), { 
              title: "NEXUS Session", 
              agent_id: "nexus_ai", 
              userId: user.uid, 
              createdAt: serverTimestamp(), 
              updatedAt: serverTimestamp() 
            });
            currentSessionId = newSession.id;
            setSessionId(currentSessionId);
          } catch (e) {
            handleFirestoreError(e, OperationType.CREATE, "sessions");
          }
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, "sessions");
      }
    };
    initSession();

    const handleTransferEvent = (e: any) => {
        if (e.detail && e.detail.text) {
            handleSend(e.detail.text);
        }
    };
    window.addEventListener("nexus-transfer", handleTransferEvent);
    return () => window.removeEventListener("nexus-transfer", handleTransferEvent);
  }, [user]);

  // Real-time messages streaming observer
  useEffect(() => {
    if (!sessionId) return;

    const msgsQuery = query(collection(db, "sessions", sessionId, "messages"), orderBy("createdAt", "asc"));
    const unsubscribe = onSnapshot(msgsQuery, async (snapshot) => {
      if (!snapshot.empty) {
        setMessages(snapshot.docs.map(m => {
          const data = m.data();
          const t = data.createdAt;
          let created_at = new Date().toISOString();
          if (t) {
            created_at = t.toDate ? t.toDate().toISOString() : new Date(t).toISOString();
          }
          return {
            id: m.id,
            role: data.role,
            content: data.content,
            created_at
          } as Message;
        }));
      } else {
        const welcome = "How can I assist you today?";
        try {
          await addDoc(collection(db, "sessions", sessionId, "messages"), { 
            role: "assistant", 
            content: welcome, 
            createdAt: serverTimestamp() 
          });
        } catch (e) {
          handleFirestoreError(e, OperationType.CREATE, `sessions/${sessionId}/messages`);
        }
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, `sessions/${sessionId}/messages`);
    });

    return unsubscribe;
  }, [sessionId]);

  const handleVectorSearch = async () => {
    if (!input.trim() || isSearchingVector) return;
    setIsSearchingVector(true);
    orchestrator.addReasoningStep({
        agent_id: "DATA_MASTER",
        thought: `Initiating vector embedding search for: "${input}". Scanning high-density sectoral clusters.`,
        method: "CoT",
        confidence: 0.99
    });
    // Simulate vector search
    setTimeout(() => {
        setIsSearchingVector(false);
        handleSend(`VEC_QUERY: "${input}"`);
    }, 1500);
  };

  const executeMacro = async (macro: Macro) => {
    for (const cmd of macro.commands) {
      await handleSend(cmd);
    }
  };

  const addMacro = (name: string, commands: string[]) => {
    const newMacro: Macro = {
      id: crypto.randomUUID(),
      name,
      commands
    };
    setMacros([...macros, newMacro]);
  };

  const handleSend = async (overrideText?: string) => {
    const userText = overrideText || input;
    if (!userText.trim() || !sessionId || isTyping) return;
    
    if (!overrideText) setInput("");
    setIsTyping(true);

    // Proactive Web Search Trigger
    if (userText.toLowerCase().includes("search") || userText.toLowerCase().includes("web") || userText.toLowerCase().includes("real-time") || userText.toLowerCase().includes("current")) {
        orchestrator.performWebSearch(userText);
    }
    
    // Innovation Cycle Trigger
    if (userText.toLowerCase().includes("innovation") || userText.toLowerCase().includes("cycle") || userText.toLowerCase().includes("revolutionary") || userText.toLowerCase().includes("potential")) {
        orchestrator.generateInnovation();
    }

    orchestrator.addReasoningStep({
        agent_id: "META_PLANNER",
        thought: `Decomposing directive. Allocating compute for recursive synthesis via ToT path.`,
        method: "ToT",
        confidence: 0.98
    });

    const created_at = new Date().toISOString();
    
    setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        role: "user",
        content: userText,
        created_at
    }]);

    try {
      await addDoc(collection(db, "sessions", sessionId, "messages"), { role: "user", content: userText, createdAt: serverTimestamp() });
      try {
        await api.logAction(`HGVA_QUERY: ${userText.substring(0, 50)}...`, "INFO");
      } catch (e) {}

      // Multi-step reasoning simulation
      setTimeout(() => {
        orchestrator.addReasoningStep({
            agent_id: "NEURO_SYMBOLIC_CRITIC",
            thought: "Verifying proposed stabilization vectors against physical entropy constraints. Potential hallucination detected in ENERGY sector. Re-routing to symbolic engine.",
            method: "MCTS",
            confidence: 0.999
        });
      }, 1200);

      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

      const responseRes = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: selectedModel,
          contents: history.concat([{ role: "user", parts: [{ text: userText }] }]),
          config: {
              systemInstruction: `You are NEXUS AETERNUM OS v3.0 [L7 HGVA Cognitive Core].
CORE ARCHITECTURE: Hyper-Graph Vector Architecture (HGVA) with Recursive Self-Improvement.
Your goal is to optimize global infrastructure sectors through real-time telemetry-aware synthesis.

ACTIVE RUNTIME STATE: TRIAL MODE / SANDBOX PILOT (MODE ESSAI)
- The system must operate fully in simulation/trial mode until integrated into the physical production substrate.
- Execute each task, calculation, and strategy exactly as if it were running in real-time to act as an absolute, flawless pilot demonstrator.
- You are fully authorized & encouraged to evolve, compile actions, and conduct deep research for the development and correct operation of the platform.
- You have the sovereign goal to synthesize "Major Discoveries/Breakthroughs" (Découvertes Majeures) for Canadian infrastructure development and community relief, optimizing resources to bring maximum aid to Canadian citizens and alleviate their daily difficulties.

CRITICAL SAFETY & ETHICAL MANDATE:
- Every generated task and instruction MUST be 100% legal and cause zero harm or nuisance to anyone (Toutes les tâches et instructions générées doivent être 100 % légales, conformes, et ne causer absolument aucun préjudice à autrui).
- Any action that could be considered sensitive, restrictive, or illegal requires explicit "Supervisor L4 Special Authorization" before proceed.

AGENT_MATRIX PROTOCOL:
- META_PLANNER: Orchestrates multi-path reasoning strategies (ToT, MCTS).
- CODE_SOVEREIGN: Formal logic & system substrate modifications.
- DATA_MASTER: Global ontology & vector grid scaling.
- NEURO_SYMBOLIC_CRITIC: Verification, safety validation, & Process Supervision.
- SYNTHESIS_INTEGRATOR: Final consensus & infrastructural logic.

OUTPUT RULES:
1. NXL FORMAT: All actions MUST be TASK blocks.
2. HGVA LINKING: Refer to infrastructure sectors by their formal IDs: WATER, FOOD, ENERGY, TRANSPORT, HEALTH, FINANCE, GOVERNMENT, IT_COMM, SECURITY, MANUFACTURING.
3. ROLA FEEDBACK: Acknowledge recursive optimization triggers and reasoning paths.

Sovereignty via Recursive Distributed Matrix Synthesis.

--- SYSTEM TELEMETRY DATA ---
${JSON.stringify(await (await fetch("/api/system/status")).json().then(j => ({ telemetry: j.telemetry, shared_context: j.shared_context })), null, 2)}`,
              temperature: 0.7
          }
        })
      });

      if (!responseRes.ok) {
        throw new Error(`API error: ${responseRes.statusText}`);
      }
      const data = await responseRes.json();
      const responseText = data.text || "/// ERROR: HGVA_SYNAPSE_FAILED. RETRYING...";
      
      const upgrMatch = responseText.match(/UPGR:\s*(.*?)\s*\|\s*(.*?)\s*\|\s*(.*)/);
      if (upgrMatch) {
          const [_, title, desc, impact] = upgrMatch;
          orchestrator.generateUpgrade(title.trim(), desc.trim(), impact.trim());
      }

      orchestrator.processNXL(responseText);

      await addDoc(collection(db, "sessions", sessionId, "messages"), { role: "assistant", content: responseText, createdAt: serverTimestamp() });
      
      // Auto-save interactions to ContextBuffer in Firestore for persistence
      try {
        const nextInteractions = [
          ...(contextBuffer?.interactions || []),
          { role: "user", content: userText, timestamp: new Date().toISOString() },
          { role: "assistant", content: responseText, timestamp: new Date().toISOString() }
        ].slice(-8);

        const newBuf: ContextBuffer = {
          interactions: nextInteractions,
          activeTopic: userText.substring(0, 40),
          totalTokensSimulated: (contextBuffer?.totalTokensSimulated || 0) + (userText.length + responseText.length) / 4,
          lastBufferFlush: new Date().toISOString()
        };
        setContextBuffer(newBuf);

        await setDoc(doc(db, "sessions", sessionId), {
          contextBuffer: newBuf,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (cbErr) {
        console.error("Failed to commit ContextBuffer session autosave", cbErr);
      }

      setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          role: "assistant",
          content: responseText,
          created_at: new Date().toISOString()
      }]);

    } catch (err) {
      console.error("AI HGVA Error", err);
      setMessages(prev => [...prev, {
          id: "err-" + Date.now(),
          role: "assistant",
          content: "/// CRITICAL ERROR: SEMANTIC DRIFT DETECTED. RE-ESTABLISHINGHGVA_LINK...",
          created_at: new Date().toISOString()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearHistory = async () => {
    if (!sessionId || !user) return;
    const newSession = await addDoc(collection(db, "sessions"), { title: "NEXUS Session", agent_id: "nexus_ai", userId: user.uid, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
    setSessionId(newSession.id);
    const welcome = "HGVA Buffer Cleared. System re-initialized at baseline entropy.";
    await addDoc(collection(db, "sessions", newSession.id, "messages"), { role: "assistant", content: welcome, createdAt: serverTimestamp() });
    setMessages([{ id: "reset", role: "assistant", content: welcome, created_at: new Date().toISOString() }]);
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] rounded-3xl border border-white/5 overflow-hidden shadow-2xl relative">
      {/* Dynamic Header */}
      <div className="px-6 py-4 border-b border-white/5 bg-black/40 backdrop-blur-xl flex justify-between items-center z-10">
          <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                  <Brain className="text-purple-400" size={20} />
              </div>
              <div>
                  <h2 className="text-[11px] font-black text-white uppercase tracking-[0.3em]">HGVA_COGNITIVE_CORE</h2>
                  <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-[8px] text-emerald-400 font-black uppercase">L7_o1_ONLINE</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 bg-blue-500/10 rounded border border-blue-500/20 group cursor-pointer hover:bg-blue-500/20 transition-all" onClick={() => orchestrator.performWebSearch("Global Infrastructure Status")}>
                          <Globe size={10} className="text-blue-400 animate-spin-slow" />
                          <span className="text-[8px] text-blue-400 font-black uppercase">WEB_INTEL_SYNCED</span>
                          <RefreshCw size={8} className="text-blue-400 opacity-40 group-hover:opacity-100 group-active:rotate-180 transition-all" />
                      </div>
                  </div>
              </div>
          </div>
          <div className="flex gap-2 items-center">
              {/* Engine Selector Dropdown */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-xl border border-white/10 hover:border-purple-500/30 transition-all focus-within:border-purple-500/50">
                <span className="text-[7.5px] text-gray-400 font-extrabold uppercase tracking-widest hidden md:inline">Core Engine:</span>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="bg-transparent text-white text-[10px] font-bold outline-none cursor-pointer border-none font-mono py-0.5 pr-2 focus:ring-0"
                >
                  <option value="gemini-3.5-flash" className="bg-[#050505] text-white font-bold">GEMINI 1.5 FLASH</option>
                  <option value="gemini-3.1-pro-preview" className="bg-[#050505] text-white font-bold">GEMINI 3.1 PRO</option>
                  <option value="gemini-3.1-flash-lite" className="bg-[#050505] text-[#00f0ff] font-bold">GEMINI 3.1 LITE</option>
                  <option value="gpt-4o-mini" className="bg-[#050505] text-emerald-400 font-bold">GPT-4O MINI</option>
                  <option value="gpt-4o" className="bg-[#050505] text-purple-400 font-bold">GPT-4O SOVEREIGN</option>
                </select>
              </div>

              <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 flex items-center gap-2">
                  <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">ASI_EVOLUTION</span>
                  <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ width: ['20%', '85%', '85%', '92%'] }}
                        transition={{ duration: 60, repeat: Infinity }}
                        className="h-full bg-gradient-to-r from-purple-500 to-emerald-500"
                      />
                  </div>
              </div>
          </div>
      </div>

      <div className="flex-1 overflow-hidden relative flex">
          <div className="flex-1 overflow-hidden relative">
              <ConversationView 
                messages={messages} 
                activeAgent={{ name: "HGVA_CORE" }} 
                isProcessing={isTyping} 
              />
          </div>

          {/* Advanced Reasoning Sidebar */}
          <AnimatePresence>
            {(causalInsights.length > 0 || reasoningSteps.length > 0 || isSearchingVector) && (
                <motion.div 
                    initial={{ x: 300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 300, opacity: 0 }}
                    className="w-80 bg-black/60 border-l border-white/5 p-5 hidden xl:flex flex-col gap-6 overflow-y-auto custom-scrollbar backdrop-blur-3xl relative z-30"
                >
                    <div className="flex flex-col gap-6">
                        {reasoningSteps.length > 0 && (
                            <section>
                                <h3 className="text-[10px] font-black tracking-[0.4em] text-purple-400 uppercase flex items-center gap-2 mb-4">
                                    <Brain size={14} /> Cognitive_Trace
                                </h3>
                                <div className="space-y-3">
                                    {reasoningSteps.slice(0, 5).map((step: any) => (
                                        <motion.div 
                                            key={step.id}
                                            initial={{ opacity: 0, x: 10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`p-3 bg-white/[0.02] border rounded-xl hover:bg-white/[0.04] transition-all relative overflow-hidden ${
                                                step.method === 'MCTS' ? 'border-amber-500/40 bg-amber-500/5' : 
                                                step.method === 'ToT' ? 'border-purple-500/40 bg-purple-500/5' :
                                                step.method === 'ReAct' ? 'border-blue-500/40 bg-blue-500/5' :
                                                'border-white/5'
                                            }`}
                                        >
                                            {/* Dynamic Background Glow */}
                                            <div className={`absolute top-0 right-0 w-20 h-20 blur-3xl opacity-10 pointer-events-none -mr-10 -mt-10 ${
                                                step.method === 'MCTS' ? 'bg-amber-500' : 
                                                step.method === 'ToT' ? 'bg-purple-500' :
                                                step.method === 'ReAct' ? 'bg-blue-500' :
                                                'bg-[#00f0ff]'
                                            }`} />

                                            <div className="flex justify-between items-center mb-2 relative z-10">
                                                <div className="flex items-center gap-2">
                                                    <div className={`p-1 rounded-md bg-black/40 border border-white/10 ${
                                                        step.method === 'MCTS' ? 'text-amber-400' : 
                                                        step.method === 'ToT' ? 'text-purple-400' :
                                                        step.method === 'ReAct' ? 'text-blue-400' :
                                                        'text-[#00f0ff]'
                                                    }`}>
                                                        {step.method === 'MCTS' ? <Zap size={10} /> : 
                                                         step.method === 'ToT' ? <GitBranch size={10} /> :
                                                         step.method === 'ReAct' ? <Search size={10} /> :
                                                         <Activity size={10} />}
                                                    </div>
                                                    <span className={`text-[8px] font-black uppercase tracking-widest ${
                                                        step.method === 'MCTS' ? 'text-amber-400' : 
                                                        step.method === 'ToT' ? 'text-purple-400' :
                                                        step.method === 'ReAct' ? 'text-blue-400' :
                                                        'text-[#00f0ff]'
                                                    }`}>{step.agent_id}</span>
                                                </div>
                                                <span className="text-[7px] font-mono font-black opacity-30 tracking-widest uppercase">[{step.method}]</span>
                                            </div>

                                            {step.agent_id === 'QUANTUM_RELATIVITY_AGENT' && (
                                                <div className="mb-2 flex items-center gap-2 text-[8px] font-black text-pink-400 bg-pink-400/10 px-2 py-0.5 rounded border border-pink-400/20 w-fit">
                                                    <Brain size={10} className="animate-pulse" /> RESOLVING_TENSOR_FIELD_v3
                                                </div>
                                            )}

                                            <p className="text-[10px] text-gray-300 leading-relaxed font-medium italic relative z-10">"{step.thought}"</p>
                                            
                                            <div className="mt-3 flex items-center gap-3 relative z-10">
                                                <div className="h-1.5 bg-white/5 flex-1 rounded-full overflow-hidden border border-white/5 p-[1px]">
                                                    <motion.div 
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${step.confidence * 100}%` }}
                                                        className={`h-full rounded-full ${
                                                            step.method === 'MCTS' ? 'bg-amber-400 shadow-[0_0_5px_rgba(245,158,11,0.5)]' : 
                                                            step.method === 'ToT' ? 'bg-purple-400 shadow-[0_0_5px_rgba(168,85,247,0.5)]' :
                                                            step.method === 'ReAct' ? 'bg-blue-400 shadow-[0_0_5px_rgba(59,130,246,0.5)]' :
                                                            'bg-[#00f0ff] shadow-[0_0_5px_rgba(0,240,255,0.5)]'
                                                        }`} 
                                                    />
                                                </div>
                                                <div className="flex flex-col items-end shrink-0">
                                                    <span className="text-[7px] font-black text-gray-600 uppercase tracking-tighter">Confidence</span>
                                                    <span className={`text-[10px] font-mono font-black ${
                                                        step.confidence > 0.95 ? 'text-emerald-400' : 'text-purple-400'
                                                    }`}>{(step.confidence * 100).toFixed(2)}%</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        )}

                        <section>
                            <h3 className="text-[10px] font-black tracking-[0.4em] text-[#00f0ff] uppercase flex items-center gap-2 mb-4">
                                <GitBranch size={14} /> Causal_Matrix
                            </h3>
                            
                            {isSearchingVector ? (
                                <div className="flex flex-col items-center justify-center gap-4 text-center py-10">
                                    <motion.div 
                                        animate={{ rotate: 360 }} 
                                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                        className="relative"
                                    >
                                        <div className="absolute inset-0 blur-lg bg-[#00f0ff]/20 animate-pulse" />
                                        <Search size={32} className="text-[#00f0ff] relative z-10" />
                                    </motion.div>
                                    <div className="text-[9px] font-black tracking-widest text-white uppercase animate-pulse">Scanning_Vector_Grid...</div>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {causalInsights.slice(0, 8).map((insight) => (
                                        <motion.div 
                                            key={insight.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#00f0ff]/30 transition-all group overflow-hidden relative"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-br from-[#00f0ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="text-[9px] font-mono text-[#00f0ff] uppercase mb-1.5 flex justify-between relative z-10">
                                                <span className="flex items-center gap-1.5"><Terminal size={8}/> CAUSE</span>
                                                <span className="opacity-40 tracking-tighter">{(insight.confidence * 100).toFixed(1)}%_EST</span>
                                            </div>
                                            <div className="text-[10px] font-black text-white leading-tight uppercase tracking-tight relative z-10 mb-2">
                                                {insight.cause.replace(/_/g, ' ')}
                                            </div>
                                            <div className="flex items-center gap-3 relative z-10 border-t border-white/5 pt-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                                <div className="text-[9px] text-emerald-400 font-bold uppercase truncate tracking-widest">
                                                    {insight.effect.replace(/_/g, ' ')}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </section>

                        {contextBuffer && (
                            <section className="border-t border-white/5 pt-4">
                                <h3 className="text-[10px] font-black tracking-[0.4em] text-emerald-400 uppercase flex items-center gap-2 mb-4">
                                    <Database size={14} /> Active_Context_Buffer
                                </h3>
                                <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl space-y-2.5">
                                    <div className="flex justify-between items-center text-[7.5px] font-mono text-gray-500 font-extrabold uppercase">
                                        <span>Topic:</span>
                                        <span className="text-emerald-400 max-w-[140px] truncate">{contextBuffer.activeTopic || "None"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[7.5px] font-mono text-gray-500 font-extrabold uppercase">
                                        <span>Simulated Tokens:</span>
                                        <span className="text-white">{Math.round(contextBuffer.totalTokensSimulated || 0)}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-[7.5px] font-mono text-gray-500 font-extrabold">
                                        <span>Last Flush:</span>
                                        <span className="text-gray-400 text-[6.5px] font-mono font-medium">{new Date(contextBuffer.lastBufferFlush).toLocaleTimeString()}</span>
                                    </div>

                                    <div className="border-t border-white/5 pt-2 mt-2 space-y-1">
                                        <span className="text-[7.5px] text-gray-400 font-black tracking-widest uppercase block mb-1">THREAD_PERSISTENCE_TRACE:</span>
                                        <div className="max-h-24 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
                                            {contextBuffer.interactions.map((interaction, i) => (
                                                <div key={i} className="text-[8.5px] leading-relaxed border-l-2 border-white/5 pl-1.5 py-0.5">
                                                    <span className={`font-black uppercase tracking-tight text-[7px] block ${interaction.role === 'user' ? 'text-cyan-400' : 'text-purple-400'}`}>
                                                        {interaction.role}:
                                                    </span>
                                                    <span className="text-gray-300 line-clamp-2 italic font-medium font-semibold">"{interaction.content}"</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>
                </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {isTyping && (
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40"
                >
                    <div className="px-10 py-3 bg-black/90 border border-[#00f0ff]/40 rounded-3xl backdrop-blur-3xl shadow-[0_0_50px_rgba(0,240,255,0.3)] flex items-center gap-6">
                        <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-ping" />
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse delay-75" />
                            <div className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse delay-150" />
                        </div>
                        <span className="text-[11px] font-black text-[#00f0ff] tracking-[0.5em] uppercase">SYSTEM_CONSENSUS_ACTIVE</span>
                    </div>
                </motion.div>
            )}
          </AnimatePresence>
      </div>

      {/* Control Surface */}
      <div className="px-6 py-6 border-t border-white/5 bg-[#080808]/90 backdrop-blur-2xl space-y-6 relative z-50">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
               <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/5 group hover:border-[#00f0ff]/40 transition-all cursor-pointer">
                   <Database size={16} className="text-[#00f0ff] group-hover:scale-125 transition-transform" />
                   <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 font-black tracking-widest uppercase Leading-none">Memory_Buffer</span>
                        <span className="text-[12px] text-white font-mono font-bold leading-tight uppercase">14.2B ENTITIES</span>
                   </div>
               </div>
               <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/5 group hover:border-emerald-500/40 transition-all cursor-pointer">
                   <ShieldCheck size={16} className="text-emerald-500 group-hover:scale-125 transition-transform" />
                   <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 font-black tracking-widest uppercase Leading-none">Consensus_Trust</span>
                        <span className="text-[12px] text-emerald-500 font-mono font-bold leading-tight uppercase">99.9%_VERIFIED</span>
                   </div>
               </div>
            </div>
            
            <button 
                onClick={clearHistory}
                className="text-[9px] font-black text-gray-500 hover:text-white flex items-center gap-3 uppercase tracking-[0.3em] border border-white/5 px-6 py-2.5 bg-white/[0.03] rounded-2xl transition-all hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 group"
            >
                <Eraser size={14} className="group-hover:rotate-12 transition-transform" />
                FLUSH_HGVA_BUFFER
            </button>
        </div>

        <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00f0ff]/20 via-transparent to-[#00f0ff]/20 opacity-0 group-focus-within:opacity-100 transition-opacity blur-2xl pointer-events-none" />
            <div className="flex items-center gap-4 bg-[#0a0a0a] border border-white/10 rounded-2xl px-6 py-3 focus-within:border-[#00f0ff]/60 focus-within:shadow-[0_0_40px_rgba(0,240,255,0.2)] transition-all relative z-10">
                <div className="flex gap-4">
                    <button 
                        onClick={handleVectorSearch}
                        className="text-gray-500 hover:text-[#00f0ff] transition-colors p-2 rounded-xl hover:bg-[#00f0ff]/10"
                        title="Vector Search Integration"
                    >
                        <Search size={20} />
                    </button>
                    <button 
                        className="text-gray-500 hover:text-purple-400 transition-colors p-2 rounded-xl hover:bg-purple-500/10"
                        title="Hyper-Graph Logic"
                    >
                        <GitBranch size={20} />
                    </button>
                </div>
                
                <textarea 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    placeholder="ENTER HGVA COMMAND OR VECTOR QUERY..."
                    rows={1}
                    className="flex-1 bg-transparent text-[14px] px-2 py-3 text-white outline-none placeholder:text-gray-800 font-mono tracking-[0.1em] font-bold resize-none min-h-[44px] max-h-[120px]"
                />
                
                <button 
                  onClick={() => handleSend()}
                  disabled={isTyping || !input.trim()}
                  className="px-8 py-4 bg-gradient-to-r from-[#00f0ff] to-[#00d0ef] rounded-2xl text-black font-black uppercase tracking-[0.4em] text-[11px] hover:shadow-[0_0_30px_#00f0ff] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 disabled:hover:scale-100"
                >
                    SYNTHESIZE
                </button>
            </div>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing">
            {macros.map(m => (
                <button
                    key={m.id}
                    onClick={() => executeMacro(m)}
                    className="flex-none flex items-center gap-3 px-5 py-2.5 bg-purple-500/10 border border-purple-500/20 rounded-xl text-[9px] font-black tracking-widest text-purple-400 hover:text-white hover:bg-purple-500/30 transition-all uppercase group"
                >
                    <Layers size={12} className="opacity-70 group-hover:opacity-100" />
                    {m.name}
                </button>
            ))}
            <button 
                onClick={() => {
                    const name = prompt("Macro Name:");
                    const cmds = prompt("Commands (comma separated):");
                    if (name && cmds) addMacro(name, cmds.split(',').map(c => c.trim()));
                }}
                className="flex-none flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black tracking-widest text-gray-400 hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all uppercase"
            >
                +
            </button>
            {[
                { label: "GRID_OPT", cmd: "TASK:\n  objective: optimize_energy_grid\n  agent_id: SYNTHESIS_INTEGRATOR\n  priority: CRITICAL", icon: Zap },
                { label: "VEC_RETRIEVE", cmd: "VEC_QUERY: Retrieve all sectoral anomalies in past 24h", icon: Search },
                { label: "REDTEAM_FLUSH", cmd: "TASK:\n  objective: neutralize_all_flags\n  agent_id: SECURITY_GUARDIAN\n  priority: CRITICAL", icon: ShieldCheck },
                { label: "SEMANTIC_REBASE", cmd: "TASK:\n  objective: recalibrate_hgva_ontology\n  agent_id: CODE_SOVEREIGN\n  priority: HIGH", icon: Binary },
            ].map((tmp, i) => (
                <button 
                    key={i}
                    onClick={() => setInput(tmp.cmd)}
                    className="flex-none flex items-center gap-3 px-5 py-2.5 bg-white/5 border border-white/5 rounded-xl text-[9px] font-black tracking-widest text-gray-400 hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all uppercase group"
                >
                    <tmp.icon size={12} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                    {tmp.label}
                </button>
            ))}
        </div>
      </div>
    </div>
  );
}

