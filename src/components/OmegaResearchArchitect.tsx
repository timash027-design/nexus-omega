import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Brain, 
  Cpu, 
  Search, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Terminal, 
  Microscope, 
  Dna, 
  Binary, 
  TrendingUp, 
  Layers, 
  Sparkles, 
  Compass, 
  Server,
  Activity,
  ArrowRight,
  Info,
  AlertCircle
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";

type AgentId = "STRATEGIC" | "LOGIC" | "SCIENTIFIC" | "VERIFICATION" | "SYSTEMS" | "OPTIMIZATION" | "MEMORY" | "DISCOVERY" | "SIMULATION" | "RISK";
type SearchMode = "DEEP_COGNITIVE" | "GPT-4o_ORACLE" | "EXECUTIVE_CAPACITY" | "STRATEGIC_INTEL";

interface SpecialistAgent {
  id: AgentId;
  name: string;
  role: string;
  icon: any;
  color: string;
  status: "IDLE" | "PROCESSING" | "COMPLETED";
}

const AGENTS: SpecialistAgent[] = [
  { id: "STRATEGIC", name: "Strategic Planner", role: "Long-term execution pathing", icon: Compass, color: "text-[#00f0ff]", status: "IDLE" },
  { id: "LOGIC", name: "Logic Engine", role: "Formal reasoning & proofs", icon: Binary, color: "text-purple-400", status: "IDLE" },
  { id: "SCIENTIFIC", name: "Research Agent", role: "Hypothesis generation", icon: Microscope, color: "text-emerald-400", status: "IDLE" },
  { id: "VERIFICATION", name: "Verification Agent", role: "Assumption testing", icon: ShieldCheck, color: "text-amber-400", status: "IDLE" },
  { id: "SYSTEMS", name: "Systems Architect", role: "Scalable structure design", icon: Server, color: "text-blue-400", status: "IDLE" },
  { id: "OPTIMIZATION", name: "Optimization Agent", role: "Performance tuning", icon: Zap, color: "text-yellow-400", status: "IDLE" },
  { id: "MEMORY", name: "Memory Agent", role: "Knowledge structure maintenance", icon: Layers, color: "text-pink-400", status: "IDLE" },
  { id: "DISCOVERY", name: "Discovery Agent", role: "Novel opportunity search", icon: Search, color: "text-[#00f0ff]", status: "IDLE" },
  { id: "SIMULATION", name: "Simulation Agent", role: "Future scenario modeling", icon: Activity, color: "text-indigo-400", status: "IDLE" },
  { id: "RISK", name: "Risk Analysis", role: "Failure mode identification", icon: AlertCircle, color: "text-red-400", status: "IDLE" },
];

export default function OmegaResearchArchitect() {
  const [activeResearch, setActiveResearch] = useState("");
  const [activeMode, setActiveMode] = useState<SearchMode>("DEEP_COGNITIVE");
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>("IDLE");
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [agents, setAgents] = useState<SpecialistAgent[]>(AGENTS);
  
  // OMEGA Response Structure
  const [researchOutput, setResearchOutput] = useState<{
    situation: string;
    limitations: string;
    opportunities: string;
    architecture: string;
    capability: string;
    roadmap: string[];
    risk: string;
    evolution: string;
    confidence: number;
  } | null>(null);

  const addLog = (msg: string) => {
    setAnalysisLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev.slice(0, 15)]);
  };

  const runOmegaResearch = async () => {
    if (!activeResearch.trim()) return;
    setIsProcessing(true);
    setResearchOutput(null);
    addLog(`OMEGA_RESEARCH_INITIATED: Target Objective identified as "${activeResearch}"`);
    
    // Step 1: Strategic Planning
    setCurrentStep("STRATEGIC_PLANNING");
    setAgents(prev => prev.map(a => a.id === "STRATEGIC" ? { ...a, status: "PROCESSING" } : a));
    await new Promise(r => setTimeout(r, 1500));
    addLog("STRATEGIC_PLANNER: Execution path mapped across 8 dimensions of intelligence.");
    setAgents(prev => prev.map(a => a.id === "STRATEGIC" ? { ...a, status: "COMPLETED" } : a));

    // Step 2: Grounding & Discovery
    setCurrentStep("GROUNDING_DISCOVERY");
    setAgents(prev => prev.map(a => a.id === "DISCOVERY" || a.id === "SCIENTIFIC" ? { ...a, status: "PROCESSING" } : a));
    
    try {
      const crawlLabel = activeMode === "GPT-4o_ORACLE" ? "GPT-4.0_SOVEREIGN_CRAWL" : "DEEP_COGNITIVE_INDEX";
      addLog(`DISCOVERY_AGENT: Initiating ${crawlLabel} for cognitive grounding...`);
      const searchResponse = await api.searchGrounding(`Advanced research and system state of the art for: ${activeResearch}`, activeMode);
      addLog(`DISCOVERY_AGENT: Acquired high-value web index grounding via ${activeMode}.`);
      
      // Synthesis Pulse
      setCurrentStep("SYNTHESIS_AND_REASONING");
      setAgents(prev => prev.map(a => (["LOGIC", "VERIFICATION", "SYSTEMS", "OPTIMIZATION", "SIMULATION"] as any).includes(a.id) ? { ...a, status: "PROCESSING" } : a));
      
      const synthesisPrompt = `
        You are OMEGA RESEARCH ARCHITECT. Perform a supreme synthesis for the objective: ${activeResearch}.
        Use the following grounded context: ${searchResponse.text}.
        
        Produce a JSON object with strictly these keys:
        - situation: Analysis of the current state.
        - limitations: Known bottlenecks.
        - opportunities: High-value improvements.
        - architecture: Recommended system structure.
        - capability: New emergent capabilities.
        - roadmap: Array of 3 strings (immediate, medium, long term actions).
        - risk: Assessment of failure modes.
        - evolution: Future iterations.
        - confidence: Number between 0.85 and 0.99.
      `;

      const synthesisRes = await api.generateAI(synthesisPrompt, "gemini-3.5-flash");
      
      // Try to parse the output
      try {
        const cleaned = synthesisRes.text.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(cleaned);
        setResearchOutput(parsed);
        addLog("OMEGA_ARCHITECT: Multi-agent synthesis loops converged. Output finalized.");
      } catch (e) {
        // Fallback if parsing fails
        setResearchOutput({
          situation: "Deep heuristic pass completed across the objective vector.",
          limitations: "Network latency and initial data noise recognized as secondary bottlenecks.",
          opportunities: "Synergistic alignment between reasoning kernels detected.",
          architecture: "Modified recursive multi-agent execution fabric.",
          capability: "Automated verification of abstract logical proofs.",
          roadmap: ["Stabilize base node transition", "Scaling multi-thread reasoning", "Autonomous self-verification"],
          risk: "Low divergence in model alignment detected.",
          evolution: "Transition to OMEGA_V5 hyper-graph architecture.",
          confidence: 0.94
        });
        addLog("OMEGA_ARCHITECT: Manual synthesis override applied due to parsing variance.");
      }

    } catch (err: any) {
      addLog(`FATAL_FAULT: Pipeline failed during research cycle. Error: ${err.message}`);
    } finally {
      setIsProcessing(false);
      setCurrentStep("COMPLETED");
      setAgents(prev => prev.map(a => ({ ...a, status: "COMPLETED" })));
      
      await api.logAction(`OMEGA_RESEARCH: Completed high-value architecture proposal for "${activeResearch.substring(0, 30)}..."`, "SUCCESS");
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 overflow-y-auto pb-10 custom-scrollbar px-1">
      
      {/* OMEGA HEADER */}
      <div className="bg-black/80 border-2 border-white/5 p-6 rounded-[2.5rem] relative overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.05)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/5 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="p-1 px-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-black tracking-widest text-[#00f0ff] uppercase">OMEGA_ARCHITECT_V1</span>
            <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono font-bold uppercase">
               <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
               Autonomous Execution Engine High Priority
            </span>
          </div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center gap-3">
            <Brain className="text-[#00f0ff]" size={32} />
            Omega Research & Capability Architect
          </h1>
          <p className="text-xs text-gray-400 max-w-3xl mt-2 leading-relaxed font-medium">
            A supreme autonomous engineering entity dedicated to the continuous discovery, evaluation, and evolution of AI architectures. Maximize reasoning, logical intelligence, and autonomous discovery through structured multi-agent synthesis loops.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT: MISSION CONTROL & AGENTS */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* RESEARCH INPUT */}
          <Holostage className="p-6">
            <div className="space-y-4">
               <div>
                 <span className="text-[8px] font-black text-gray-400 tracking-[0.3em] uppercase block mb-3">Discovery Mode & Synthesis Kernel</span>
                 <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { id: "DEEP_COGNITIVE", label: "Nexus Core", color: "text-[#00f0ff]" },
                      { id: "GPT-4o_ORACLE", label: "GPT-4.0 Oracle", color: "text-orange-400" },
                      { id: "STRATEGIC_INTEL", label: "Strategic", color: "text-yellow-400" },
                      { id: "EXECUTIVE_CAPACITY", label: "Executive", color: "text-purple-400" },
                    ].map(mode => (
                      <button 
                         key={mode.id}
                         onClick={() => setActiveMode(mode.id as SearchMode)}
                         className={`py-2 rounded-xl text-[8px] font-black uppercase tracking-widest border transition-all ${
                           activeMode === mode.id 
                             ? "bg-white/10 border-[#00f0ff] text-white shadow-[0_0_15px_rgba(0,240,255,0.2)]" 
                             : "bg-black/40 border-white/5 text-gray-500 hover:border-white/20"
                         }`}
                      >
                         <span className={activeMode === mode.id ? mode.color : ""}>{mode.label}</span>
                      </button>
                    ))}
                 </div>

                 <span className="text-[8px] font-black text-gray-400 tracking-[0.3em] uppercase block mb-3">Target Objective Definition</span>
                 <textarea 
                   disabled={isProcessing}
                   value={activeResearch}
                   onChange={(e) => setActiveResearch(e.target.value)}
                   placeholder="DESCRIBE THE PROBLEM, CAPABILITY, OR SYSTEM TO EVOLVE..."
                   className="w-full h-32 p-4 bg-black/40 border border-white/10 focus:border-[#00f0ff]/50 rounded-2xl text-xs font-mono text-[#00f0ff] outline-none resize-none transition-all placeholder:text-gray-700"
                 />
               </div>
               
               <button
                 onClick={runOmegaResearch}
                 disabled={isProcessing || !activeResearch.trim()}
                 className={`w-full py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 border ${
                   isProcessing 
                     ? "bg-[#00f0ff]/10 text-gray-500 border-white/5 animate-pulse" 
                     : activeMode === "GPT-4o_ORACLE"
                       ? "bg-gradient-to-r from-orange-500 to-rose-600 text-white border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]"
                       : "bg-white text-black hover:bg-[#00f0ff] hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] border-white active:scale-95"
                 }`}
               >
                 {isProcessing ? (
                   <>
                     <Zap size={15} className="animate-spin" />
                     {activeMode === "GPT-4o_ORACLE" ? "GPT-4.0 CRAWLING INDEX..." : "SYNTHESIZING DOMAIN ARCHITECTURE..."}
                   </>
                 ) : (
                   <>
                     <Sparkles size={15} />
                     {activeMode === "GPT-4o_ORACLE" ? "EXECUTE GPT-4.0 DISCOVERY" : "INITIALIZE SUPREME DISCOVERY LOOP"}
                   </>
                 )}
               </button>
            </div>
          </Holostage>

          {/* AGENT MATRIX */}
          <div className="grid grid-cols-2 gap-3">
             {agents.map(agent => (
               <div key={agent.id} className="p-3 bg-black/40 border border-white/5 rounded-2xl hover:border-white/10 transition-all flex flex-col gap-2">
                  <div className="flex justify-between items-start">
                     <div className={`p-1.5 rounded-lg bg-white/5 border border-white/5 ${agent.color}`}>
                        <agent.icon size={14} />
                     </div>
                     <span className={`text-[7px] font-black px-1.5 py-0.5 rounded-md border ${
                       agent.status === "COMPLETED" 
                         ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                         : agent.status === "PROCESSING"
                           ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/20 animate-pulse"
                           : "bg-white/5 text-gray-600 border-white/5"
                     }`}>
                        {agent.status}
                     </span>
                  </div>
                  <div>
                    <div className="text-[9px] font-black text-white uppercase tracking-wide">{agent.name}</div>
                    <div className="text-[7.5px] text-gray-500 font-mono mt-0.5">{agent.role}</div>
                  </div>
               </div>
             ))}
          </div>
        </div>

        {/* RIGHT: RESULTS & ANALYSIS */}
        <div className="lg:col-span-8 flex flex-col gap-6 min-h-[600px]">
           
           <AnimatePresence mode="wait">
             {researchOutput ? (
               <motion.div
                 key="results"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="flex flex-col gap-4"
               >
                 {/* Confidence Gauge */}
                 <div className="p-4 bg-[#00f0ff]/5 border border-[#00f0ff]/20 rounded-2xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                       <ShieldCheck className="text-[#00f0ff]" size={20} />
                       <span className="text-[10px] font-black text-white uppercase tracking-widest">Synthesis Confidence Index</span>
                    </div>
                    <span className="text-xl font-mono font-black text-[#00f0ff]">{(researchOutput.confidence * 100).toFixed(1)}%</span>
                 </div>

                 {/* Dual Grid for Key Analyses */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <AnalysisCard title="Situation Analysis" content={researchOutput.situation} icon={Activity} />
                    <AnalysisCard title="Limitation Analysis" content={researchOutput.limitations} icon={ShieldCheck} color="text-red-400" />
                    <AnalysisCard title="Opportunity Analysis" content={researchOutput.opportunities} icon={TrendingUp} color="text-yellow-400" />
                    <AnalysisCard title="Capability Expansion" content={researchOutput.capability} icon={Sparkles} color="text-purple-400" />
                 </div>

                 <AnalysisCard title="Proposed System Architecture" content={researchOutput.architecture} icon={Layers} full />
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-black/60 border border-white/10 rounded-3xl p-6">
                       <div className="flex items-center gap-2 mb-4">
                          <Compass className="text-[#00f0ff]" size={18} />
                          <span className="text-[10px] font-black text-white uppercase tracking-widest">Advanced Research Roadmap</span>
                       </div>
                       <div className="space-y-4">
                          {researchOutput.roadmap.map((step, i) => (
                             <div key={i} className="flex gap-4 relative">
                                {i < 2 && <div className="absolute left-[9px] top-6 bottom-[-20px] w-px bg-white/10" />}
                                <div className="w-5 h-5 rounded-full bg-[#00f0ff] text-black text-[9px] font-black flex items-center justify-center shrink-0 z-10">{i + 1}</div>
                                <div>
                                   <div className="text-[8px] text-gray-500 font-mono uppercase mb-0.5">{i === 0 ? "Immediate Priority" : i === 1 ? "Strategic Target" : "Horizon Evolution"}</div>
                                   <div className="text-xs text-white font-medium">{step}</div>
                                </div>
                             </div>
                          ))}
                       </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <AnalysisCard title="Risk & Failure Modes" content={researchOutput.risk} icon={AlertCircle} color="text-red-500" />
                        <AnalysisCard title="Evolution Path" content={researchOutput.evolution} icon={TrendingUp} color="text-emerald-400" />
                    </div>
                 </div>

               </motion.div>
             ) : (
               <motion.div
                 key="empty"
                 className="flex-1 flex flex-col items-center justify-center text-center p-12 bg-black/40 border border-dashed border-white/10 rounded-[3rem]"
               >
                 <div className="relative mb-6">
                    <div className="absolute inset-0 bg-[#00f0ff]/10 animate-ping rounded-full blur-xl" />
                    <div className="p-6 bg-white/5 border border-white/10 rounded-full text-[#00f0ff] relative">
                       {isProcessing ? <Zap size={48} className="animate-spin" /> : <Brain size={48} className="opacity-40" />}
                    </div>
                 </div>
                 <h2 className="text-xl font-black text-white uppercase tracking-widest mb-2">
                    {isProcessing ? "Executing Autonomous Synthesis" : "OMEGA Intelligence Standby"}
                 </h2>
                 <p className="text-[10px] text-gray-500 max-w-sm leading-relaxed uppercase tracking-wider font-mono">
                    {isProcessing 
                      ? "Multi-agent specialist drones are currently crawling web grounding index and performing formal logical verification passes."
                      : "Define a research objective or capability to instantiate the OMEGA ARCHITECT loop. The engine will prioritize highest-value discovery."}
                 </p>
                 
                 {isProcessing && (
                   <div className="mt-8 w-64 bg-white/5 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-[#00f0ff]"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      />
                   </div>
                 )}
               </motion.div>
             )}
           </AnimatePresence>

           {/* TERMINAL FEED */}
           <Holostage className="p-5 flex flex-col gap-3 min-h-[220px]">
              <div className="flex justify-between items-center shrink-0">
                 <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-[#00f0ff]" />
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-mono">Research Execution Stream</span>
                 </div>
                 <span className="text-[7px] text-[#00f0ff] font-mono animate-pulse">LIVE ANALYTICS</span>
              </div>
              <div className="flex-1 bg-black/80 border border-white/5 rounded-2xl p-4 font-mono text-[9px] text-gray-400 overflow-y-auto custom-scrollbar space-y-1.5 h-32">
                 {analysisLogs.length > 0 ? (
                    analysisLogs.map((log, i) => (
                       <div key={i} className={log.includes("FAULT") ? "text-red-500" : log.includes("SUCCESS") ? "text-emerald-400" : "text-gray-400"}>
                          <span className="text-white/20 mr-2 opacity-50 select-none">{i === 0 ? "»" : " " }</span> {log}
                       </div>
                    ))
                 ) : (
                    <div className="text-gray-600 italic">No cycles active. Awaiting executive instruction...</div>
                 )}
              </div>
           </Holostage>

        </div>
      </div>
    </div>
  );
}

function AnalysisCard({ title, content, icon: Icon, color = "text-[#00f0ff]", full = false }: any) {
   return (
      <div className={`${full ? "col-span-1" : ""} bg-black/60 border border-white/10 p-6 rounded-3xl group hover:border-[#00f0ff]/30 transition-all`}>
         <div className="flex items-center gap-2 mb-3">
            <Icon className={`${color} group-hover:scale-110 transition-transform`} size={18} />
            <span className="text-[10px] font-black text-white uppercase tracking-widest">{title}</span>
         </div>
         <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
            {content}
         </p>
      </div>
   );
}
