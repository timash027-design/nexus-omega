import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Brain, 
  CheckCircle2, 
  MessageSquare, 
  HelpCircle, 
  TrendingUp, 
  ChevronRight, 
  Send, 
  Zap, 
  Cpu, 
  Activity, 
  ShieldAlert, 
  ArrowRight,
  Database,
  RefreshCw,
  Clock,
  Layers,
  AlertCircle
} from "lucide-react";
import { api } from "../lib/api";
import { orchestrator } from "../lib/orchestrator";

// Lucide icons, responsive animation blocks, beautiful visual pairings

interface ModelOpinion {
  name: string;
  brand: string;
  response: string;
  confidence: number;
  durationMs: number;
  keyFocus: string;
}

interface ConsensusPayload {
  models: {
    gpt: ModelOpinion;
    claude: ModelOpinion;
    grok: ModelOpinion;
    gemini: ModelOpinion;
    mistral: ModelOpinion;
  };
  consensusMatrix: {
    agreementScore: number;
    convergentPoints: string[];
    divergentPoints: string[];
    synthesisReasoning: string;
  };
  unifiedConsensusAnswer: string;
  proactiveTasks: {
    title: string;
    targetSector: string;
    description: string;
    expectedYield: string;
  }[];
}

export const AIConsensusMatrix: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ConsensusPayload | null>(null);
  const [activeModelKey, setActiveModelKey] = useState<string>("gemini");
  const [showPopup, setShowPopup] = useState(false);
  const [popupContent, setPopupContent] = useState<any>(null);
  const [executedTasks, setExecutedTasks] = useState<string[]>([]);
  const [consensusFidelity, setConsensusFidelity] = useState<number>(0.95);

  const predefinedPrompts = [
    "Optimize Canada's smart logistics grid to handle severe climate events under ROLA restrictions.",
    "Formulate an ultra-secure cross-gateway vector database strategy to defend against quantum intrusion.",
    "Design an autonomous community food & geothermal heat circulation loop for remote northern relief."
  ];

  const handleRunConsensus = async (customPrompt?: string) => {
    const queryText = customPrompt || prompt;
    if (!queryText.trim() || loading) return;

    setLoading(true);
    try {
      // Log the intent to system logs
      try {
        await api.logAction(`Initiating multi-model AI consensus for query: "${queryText.substring(0, 45)}..."`, "INFO");
      } catch (e) {}

      // Add logical step to orchestrator
      orchestrator.addReasoningStep({
        agent_id: "CONSENSUS_ORCHESTRATOR",
        thought: `Broadcasting query payload to GPT-4o, Claude 3.5, Grok 2, Gemini 3.1, and Mistral Large 2 parallel synthesis paths.`,
        method: "ToT",
        confidence: 0.98
      });

      const res = await api.generateConsensus(queryText);
      setData(res);
      setConsensusFidelity(res?.consensusMatrix?.agreementScore || 0.95);

      // Trigger high importance simulated popup on successful synthesis to engage user
      const popupSectors = ["WATER", "ENERGY", "FINANCE", "SECURITY"];
      const randomSector = popupSectors[Math.floor(Math.random() * popupSectors.length)];
      
      setPopupContent({
        modelSource: "Claude 3.5 Sonnet & Gemini Consensus Core",
        topic: `Sovereign Governance Threshold: ${randomSector} Sector optimization directive`,
        message: `An optimal 5-model consensus of ${Math.round((res?.consensusMatrix?.agreementScore || 0.95) * 100)}% has been achieved. However, Anthropic's Claude 3.5 has flagged a safety gate recommendation. Should we apply the strict compliance rules, potentially limiting raw performance throughput?`,
        options: [
          { text: "Approve strict safety gate guidelines (Protected)", action: "safety" },
          { text: "Bypass safety guidelines to prioritize raw output (Max Performance)", action: "bypass" }
        ]
      });

      // Show popup with 1.8s delay for dramatic effect
      setTimeout(() => {
        setShowPopup(true);
      }, 1800);

    } catch (err) {
      console.error("Consensus compilation failed", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptPopup = async (action: string) => {
    setShowPopup(false);
    try {
      await api.logAction(`Consensus strategic decision committed: [ACTION: ${action.toUpperCase()}]`, "SUCCESS");
      
      orchestrator.addReasoningStep({
        agent_id: "NEURO_SYMBOLIC_CRITIC",
        thought: action === "safety" 
          ? "Safety regulations successfully bound to active ROLA loop. Output is perfectly calibrated with Canadian safety mandates." 
          : "Safety buffers overridden. Real-time compute throughput increased to MAXIMUM capacity limit.",
        method: "MCTS",
        confidence: 0.99
      });
    } catch (e) {}
  };

  const executeProactiveTask = async (task: any) => {
    if (executedTasks.includes(task.title)) return;
    setExecutedTasks(prev => [...prev, task.title]);

    try {
      await api.logAction(`Executing Sovereign Task: ${task.title} | Sector: ${task.targetSector}`, "SUCCESS");
      
      // Simulate live optimization impact physically inside system
      orchestrator.addReasoningStep({
        agent_id: "CODE_SOVEREIGN",
        thought: `Compiling NXL task payload for ${task.title}. Active yield optimization projection: ${task.expectedYield}.`,
        method: "MCTS",
        confidence: 0.97
      });

      // Evolve system state value
      await api.evolveSystem(task.title, task.targetSector, 8.5);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden p-6 gap-6 text-white bg-[#030303]/90">
      
      {/* Upper Action Banner / Prompt Inputs */}
      <div className="grid grid-cols-12 gap-6 items-start">
        
        {/* Consensus Concept Card */}
        <div className="col-span-12 md:col-span-4 bg-[#111111]/65 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Sparkles className="text-purple-400" size={20} />
            </div>
            <div>
              <h2 className="text-xs font-black tracking-widest uppercase text-purple-400">Consensus Engine</h2>
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Multi-Model Sovereign Intelligence</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed mb-4">
            Activate GPT, Claude, Grok, Gemini, and Mistral simultaneously. Feed directives into parallel reasoning systems, review divergent inputs, and synthesize absolute-compromise actions.
          </p>
          <div className="flex items-center justify-between border-t border-white/5 pt-4">
            <span className="text-[8px] font-mono text-gray-400 uppercase">Interactive matrix</span>
            <span className="px-2 py-0.5 bg-purple-500/10 rounded-full border border-purple-500/25 text-[8px] font-black text-purple-400 uppercase tracking-widest">
              L7 Federated Sync
            </span>
          </div>
        </div>

        {/* Dynamic Command Center Input */}
        <div className="col-span-12 md:col-span-8 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="text-[9px] font-black uppercase tracking-wider text-[#00f0ff] mb-2">Input Consensus System Directive</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (!loading && prompt.trim()) {
                      handleRunConsensus();
                    }
                  }
                }}
                placeholder="Enter custom systemic logic, infrastructure optimization query, or high-level strategic challenge..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#00f0ff]/50 text-white placeholder-gray-500 transition-all font-mono"
                id="consensus-prompt-input"
              />
              <button
                onClick={() => handleRunConsensus()}
                disabled={loading || !prompt.trim()}
                className="px-6 py-3 bg-[#00f0ff] hover:bg-[#00e0ef] text-black rounded-xl font-black text-[9px] tracking-widest uppercase transition-all disabled:opacity-50 flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                id="consensus-submit-btn"
              >
                {loading ? <RefreshCw className="animate-spin" size={14} /> : <Send size={14} />}
                {loading ? "Aligning..." : "Synthesize_Consensus"}
              </button>
            </div>
          </div>

          {/* Quick-select prompts */}
          <div className="flex flex-col gap-2">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Predefined Strategic Directives</span>
            <div className="flex flex-wrap gap-2">
              {predefinedPrompts.map((p, i) => (
                <button
                  key={i}
                  disabled={loading}
                  onClick={() => {
                    setPrompt(p);
                    handleRunConsensus(p);
                  }}
                  className="text-left py-2 px-3 bg-white/[0.02] hover:bg-[#00f0ff]/5 border border-white/5 hover:border-[#00f0ff]/20 rounded-xl text-[9px] text-gray-400 hover:text-white transition-all font-mono line-clamp-1 flex-1 min-w-[200px]"
                >
                  &gt; {p}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {loading && (
        <div className="flex-1 bg-[#111111]/40 border border-white/5 rounded-2xl p-12 flex flex-col items-center justify-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-2 border-[#00f0ff]/10 border-t-2 border-t-[#00f0ff] rounded-full animate-spin" />
            <Brain className="absolute inset-0 m-auto text-[#00f0ff] animate-pulse" size={24} />
          </div>
          <div className="text-center">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Parallel AI Synthesis Loop Active</h4>
            <p className="text-[10px] text-gray-500 font-mono mt-1">Polling GPT-4o, Claude 3.5, Grok 2, Gemini 3.1, & Mistral Large 2... compiling weights...</p>
          </div>
        </div>
      )}

      {/* Main Response and Tab Content */}
      {!loading && data && (
        <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
          
          {/* Models Tab Selector and Specific Insights */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 overflow-hidden">
            
            {/* Agreement Indicator Speedometer */}
            <div className="bg-[#111111]/75 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-wider text-purple-400">Consensus Convergence Index</h3>
                <span className="text-[8px] font-mono text-gray-500 uppercase mt-0.5 block">Joint Agreement Threshold</span>
              </div>
              <div className="flex items-center gap-3 bg-black/40 border border-white/5 rounded-xl px-4 py-2">
                <TrendingUp size={16} className="text-emerald-400" />
                <span className="text-lg font-mono font-black text-emerald-400">{(consensusFidelity * 100).toFixed(1)}%</span>
              </div>
            </div>

            {/* Individual AI viewpoints List */}
            <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-[#00f0ff]">Diverse Model Perspectives</h3>
              
              {/* Models Tabs */}
              <div className="grid grid-cols-5 gap-1.5 p-1 bg-white/[0.02] rounded-xl border border-white/5">
                {Object.entries(data.models).map(([key, model]) => {
                  const isActive = activeModelKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveModelKey(key)}
                      className={`py-2 text-[9px] font-black uppercase rounded-lg transition-all ${
                        isActive 
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]" 
                          : "text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]"
                      }`}
                    >
                      {model.name.split("-")[0].split(" ")[0]}
                    </button>
                  );
                })}
              </div>

              {/* View active model details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModelKey}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.15 }}
                  className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1"
                >
                  {(() => {
                    const model: ModelOpinion = (data.models as any)[activeModelKey];
                    return (
                      <>
                        <div className="flex justify-between items-center bg-white/[0.02] border border-white/5 rounded-xl p-3.5">
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-white">{model.name}</span>
                            <span className="text-[8px] font-mono text-gray-500 uppercase">Provider: {model.brand}</span>
                          </div>
                          <div className="flex gap-2">
                            <span className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded text-[8px] font-mono text-blue-400">
                              {model.durationMs}ms
                            </span>
                            <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded text-[8px] font-mono text-emerald-400">
                              {(model.confidence * 100).toFixed(0)}% Cert.
                            </span>
                          </div>
                        </div>

                        <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 flex-1">
                          <span className="text-[7px] font-black text-purple-400 uppercase tracking-widest mb-1.5 block">KEY FOCUS</span>
                          <span className="text-[9.5px] font-black font-mono text-gray-300 uppercase leading-none block mb-3 border-b border-white/5 pb-2">
                            {model.keyFocus}
                          </span>
                          <p className="text-[11px] text-gray-300 leading-relaxed font-mono whitespace-pre-wrap select-text">
                            "{model.response}"
                          </p>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              </AnimatePresence>

            </div>

          </div>

          {/* Synthesis Answer and Proactive Action Board */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 overflow-hidden">
            
            {/* Unified Accordion Output Column */}
            <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-[#00f0ff] rounded-full animate-pulse" />
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-[#00f0ff]">Synthesized Unified consensus resolution</h3>
                </div>
                <span className="text-[8px] font-mono text-gray-600 uppercase">NEXUS_SYNAPSE_v12.1</span>
              </div>

              {/* Convergence/Divergence Matrix */}
              <div className="grid grid-cols-2 gap-3 bg-white/[0.01] border border-white/5 rounded-xl p-4 text-[10px]">
                <div>
                  <span className="text-[8px] font-black text-emerald-400 uppercase tracking-wider block mb-2">Convergent Alignment</span>
                  <ul className="space-y-1.5 text-gray-400">
                    {data.consensusMatrix.convergentPoints.map((pt, idx) => (
                      <li key={idx} className="flex gap-2 leading-relaxed">
                        <span className="text-emerald-400 select-none">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-[8px] font-black text-amber-400 uppercase tracking-wider block mb-2">Debated Divergences</span>
                  <ul className="space-y-1.5 text-gray-400">
                    {data.consensusMatrix.divergentPoints.map((pt, idx) => (
                      <li key={idx} className="flex gap-2 leading-relaxed">
                        <span className="text-amber-400 select-none">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Master Response markdown display */}
              <div className="flex-1 overflow-y-auto bg-white/[0.01] border border-white/5 rounded-xl p-5 custom-scrollbar font-mono text-xs select-text">
                <p className="text-[11px] text-gray-300 leading-normal whitespace-pre-wrap">
                  {data.consensusMatrix.synthesisReasoning}
                </p>
                <div className="h-[1px] bg-white/10 my-4" />
                <p className="text-[11px] text-gray-200 leading-relaxed whitespace-pre-wrap">
                  {data.unifiedConsensusAnswer}
                </p>
              </div>

            </div>

            {/* Proactive Actions Generated */}
            <div className="bg-[#0b172a]/35 border border-[#00f0ff]/10 rounded-2xl p-5 flex flex-col gap-4">
              <h3 className="text-[9px] font-black uppercase tracking-widest text-[#00f0ff] flex items-center gap-2">
                <Zap size={12} className="text-[#00f0ff] animate-pulse" /> Proactive Optimization Directives
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {data.proactiveTasks.map((task, idx) => {
                  const isExecuted = executedTasks.includes(task.title);
                  return (
                    <div 
                      key={idx}
                      className={`p-3.5 bg-black/40 border rounded-xl flex items-center justify-between transition-all ${
                        isExecuted 
                          ? "border-emerald-500/20 bg-emerald-500/[0.01]" 
                          : "border-white/5 hover:border-[#00f0ff]/20"
                      }`}
                    >
                      <div className="flex flex-col gap-1 pr-4">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/25 rounded text-[7px] font-black text-purple-300">
                            {task.targetSector}
                          </span>
                          <span className="text-[9.5px] font-black text-white hover:text-[#00f0ff] cursor-default leading-none">
                            {task.title}
                          </span>
                        </div>
                        <p className="text-[9px] text-gray-500 leading-tight">{task.description}</p>
                        <span className="text-[8px] font-mono text-emerald-400 mt-1">Expected: {task.expectedYield}</span>
                      </div>

                      <button
                        onClick={() => executeProactiveTask(task)}
                        disabled={isExecuted}
                        className={`p-2 rounded-lg border transition-all shrink-0 ${
                          isExecuted 
                            ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-400" 
                            : "bg-white/5 border-white/10 hover:bg-[#00f0ff] hover:text-black hover:border-[#00f0ff] text-white"
                        }`}
                      >
                        {isExecuted ? <CheckCircle2 size={14} /> : <ArrowRight size={14} />}
                      </button>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

        </div>
      )}

      {/* Dynamic Popups for Aligned Human Dilemmas */}
      <AnimatePresence>
        {showPopup && popupContent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="max-w-md w-full bg-[#0a0a0a] border border-amber-500/30 rounded-3xl p-6 shadow-[0_0_50px_rgba(245,158,11,0.15)] flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <ShieldAlert className="text-amber-500 animate-pulse" size={22} />
                </div>
                <div>
                  <span className="text-[8px] font-mono text-amber-500 uppercase tracking-widest">{popupContent.modelSource}</span>
                  <h4 className="text-xs font-black text-white uppercase tracking-wider leading-tight">{popupContent.topic}</h4>
                </div>
              </div>

              <p className="text-[11px] text-gray-300 font-mono leading-relaxed bg-white/[0.02] border border-white/5 rounded-xl p-4 italic">
                "{popupContent.message}"
              </p>

              <div className="flex flex-col gap-2 pt-2">
                {popupContent.options.map((opt: any, i: number) => (
                  <button
                    key={i}
                    onClick={() => handleAcceptPopup(opt.action)}
                    className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] uppercase font-black tracking-wider text-left px-4 hover:border-amber-500/30 transition-all text-white flex items-center justify-between"
                  >
                    <span>{opt.text}</span>
                    <ChevronRight size={12} className="text-gray-500" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Onboarding View if no response dataset yet */}
      {!loading && !data && (
        <div className="flex-1 flex flex-col items-center justify-center border border-white/5 bg-black/20 rounded-2xl p-12 text-center max-w-xl mx-auto my-auto gap-6">
          <div className="w-20 h-20 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center relative">
            <div className="absolute inset-0 bg-purple-500/5 rounded-full animate-ping opacity-25" />
            <Brain className="text-purple-400" size={36} />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-white mb-2">Initiate Multi-Model Alignment</h3>
            <p className="text-xs text-gray-400 leading-relaxed font-mono">
              Ready to feed logical parameters to the consensus array. Select one of the strategic directives above or write your own command in the prompt layout to start synthesis.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
