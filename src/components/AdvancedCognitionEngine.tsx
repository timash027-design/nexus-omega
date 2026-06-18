import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, Brain, ShieldCheck, Zap, Sliders, Play, RefreshCw, BarChart2, CheckCircle2, 
  GitFork, Eye, Layers, Lock, AlertTriangle, ArrowRight, Activity, HelpCircle 
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import QuantumNeuralSync from "./QuantumNeuralSync";
import PredictiveLoadBalancer from "./PredictiveLoadBalancer";
import PhysicalHapticFeedbackController from "./PhysicalHapticFeedbackController";
import SuperEntropicFusionOptimizer from "./SuperEntropicFusionOptimizer";
import SemanticMemoryGraph from "./SemanticMemoryGraph";

// --- Typings and Configurations ---
export interface HypothesisNode {
  id: string;
  name: string;
  depth: number;
  qValue: number;
  nVisits: number;
  status: "idle" | "exploring" | "selected" | "pruned";
  critique?: string;
  children?: string[];
}

export default function AdvancedCognitionEngine() {
  // Master selection for the 7 core pillars
  const [activePillar, setActivePillar] = useState<"SSM" | "MCTS" | "JEPA" | "RLAIF" | "QUANTUM_SYNC" | "FUSION_OPTIMIZER" | "MEMORY">("SSM");

  // --- Theme configuration ---
  const pillarInfo = {
    SSM: {
      title: "Module 1: SSM & Mamba [Linear Memory]",
      desc: "Replacing quadratic attention with state spaces to attain infinite context and linear-time scaling.",
      color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400"
    },
    MCTS: {
      title: "Module 2: MCTS Lookahead [System 2 Reasoning]",
      desc: "Inference-time search tree algorithms simulating foresight, error detection, and self-correction.",
      color: "from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-400"
    },
    JEPA: {
      title: "Module 3: World Models [Non-Generative JEPA]",
      desc: "Abstract representation prediction bypassing pixel noise to learn physical core mechanics.",
      color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400"
    },
    RLAIF: {
      title: "Module 4: Constitutional RLAIF [Feedback Loop]",
      desc: "Self-improving alignment utilizing computational critique models guided by a rigid system charter.",
      color: "from-pink-500/20 to-rose-500/20 border-pink-500/30 text-pink-400"
    },
    QUANTUM_SYNC: {
      title: "Module 5: Quantum Synchronization & Load Balancer [Mobile Haptics]",
      desc: "Pre-warm sandboxed runtimes, optimize inter-agent tokens to avoid bottleneck states, and dispatch physical haptic pulses natively.",
      color: "from-indigo-500/20 to-pink-500/20 border-indigo-500/30 text-pink-450"
    },
    FUSION_OPTIMIZER: {
      title: "Module 6: Super-Entropic Recursive Fusion [Agi Zenith]",
      desc: "Deeply recursive signal propagation with adaptive focus intensification for ultimate convergence.",
      color: "from-emerald-700/30 to-lime-600/20 border-emerald-500/40 text-lime-400"
    },
    MEMORY: {
      title: "Module 7: Semantic Memory Graph [Knowledge Fabric]",
      desc: "Force-directed topology mapping relationships between tasks, insights, and agent telemetry.",
      color: "from-blue-700/30 to-indigo-600/20 border-blue-500/40 text-blue-400"
    }
  };

  // ==========================================
  // Pillar 1: SSM & Mamba Linear Context States
  // ==========================================
  const [contextLength, setContextLength] = useState<number>(100000); // 100K default
  const [scalingChartData, setScalingChartData] = useState<any[]>([]);

  useEffect(() => {
    // Generate comparison data based on context length slider value
    const data = [];
    const steps = 10;
    const maxVal = contextLength;
    for (let i = 1; i <= steps; i++) {
      const length = Math.round((maxVal / steps) * i);
      // Transformer complexity O(N^2)
      const transformerGflops = parseFloat(((length / 1000) ** 2 * 0.08).toFixed(2));
      // SSM Mamba scale O(N)
      const ssmGflops = parseFloat((length / 1000 * 0.4).toFixed(2));
      
      data.push({
        name: `${(length / 1000).toFixed(0)}k`,
        transformerVal: transformerGflops,
        ssmVal: ssmGflops,
        memTransformer: parseFloat((length / 1000 * length / 1000 * 0.05).toFixed(2)),
        memSSM: parseFloat((0.25 + length / 100000 * 0.2).toFixed(2))
      });
    }
    setScalingChartData(data);
  }, [contextLength]);

  // ==========================================
  // Pillar 2: Monte Carlo Tree Search (System 2)
  // ==========================================
  const [mctsHypothesis, setMctsHypothesis] = useState<string>("HYP-01: Synthesis of Room-Temperature Organic Polymers");
  const [searchState, setSearchState] = useState<"IDLE" | "EXPLORING" | "CRITIQUE" | "COMPLETE">("IDLE");
  const [activeNodes, setActiveNodes] = useState<HypothesisNode[]>([]);
  const [mctsLogs, setMctsLogs] = useState<string[]>([]);
  const [explorationProgress, setExplorationProgress] = useState(0);

  const hypothesesList = [
    { id: "organic", title: "HYP-01: Synthesis of Room-Temperature Organic Polymers", desc: "Modeling chain links of organic compounds for zero magnetic resistance." },
    { id: "grid", title: "HYP-02: Montreal Dynamic Grid Load Mitigation", desc: "Balancing peak hydro-grid demands under super-cool subzero conditions." },
    { id: "privacy", title: "HYP-03: GDPR Article 89.2 Automated Anonymizer", desc: "Establishing an absolute mathematical guarantee for complete user session slate wiping." }
  ];

  const triggerMctsSearch = () => {
    setSearchState("EXPLORING");
    setExplorationProgress(10);
    setMctsLogs(["[MCTS BOOT] Initializing Monte Carlo Tree Search at inference root."]);

    const initial: HypothesisNode[] = [
      { id: "root", name: "Inference Root", depth: 0, qValue: 0.5, nVisits: 1, status: "exploring" },
      { id: "b1", name: "Candidate Branch A: High Molecular Catenation", depth: 1, qValue: 0.4, nVisits: 0, status: "idle" },
      { id: "b2", name: "Candidate Branch B: Conjugated Double Bonds Matrix", depth: 1, qValue: 0.6, nVisits: 0, status: "idle" },
      { id: "b3", name: "Candidate Branch C: Graphene Nano-structure Doping", depth: 1, qValue: 0.3, nVisits: 0, status: "idle" }
    ];
    setActiveNodes(initial);

    // Timeline steps representing the rollout / MCTS
    setTimeout(() => {
      setExplorationProgress(40);
      setMctsLogs(prev => [...prev, "[ROLLOUT_1] Expanded Node [Candidate Branch B] - initial heuristics validation score: 0.72."]);
      setActiveNodes(prev => prev.map(n => {
        if (n.id === "b2") return { ...n, status: "exploring", nVisits: 12, qValue: 0.72 };
        if (n.id === "b3") return { ...n, status: "pruned" };
        return n;
      }));
    }, 1000);

    setTimeout(() => {
      setExplorationProgress(70);
      setSearchState("CRITIQUE");
      setMctsLogs(prev => [...prev, "[CONSTITUTIONAL AUDIT] Critical safety critique applied to Branch B. Restricting extreme chemical interactions.", "[ROLLOUT_2] Back-propagating refined reward states into parent nodes."]);
      setActiveNodes(prev => prev.map(n => {
        if (n.id === "b2") return { ...n, status: "selected", qValue: 0.88, nVisits: 48, critique: "Favorable thermodynamic safety boundary verified." };
        if (n.id === "b1") return { ...n, status: "pruned", qValue: 0.21, nVisits: 8 };
        if (n.id === "root") return { ...n, qValue: 0.85, nVisits: 56 };
        return n;
      }));
    }, 2200);

    setTimeout(() => {
      setExplorationProgress(100);
      setSearchState("COMPLETE");
      setMctsLogs(prev => [...prev, "[DECISION] MCTS search converged. Selected Optimal Pathway 'Branch B' with Q-reward coefficient of 0.88."]);
    }, 3500);
  };

  // ==========================================
  // Pillar 3: World Models (I-JEPA Predictions)
  // ==========================================
  const [jepaVoltage, setJepaVoltage] = useState(50);
  const [jepaThermal, setJepaThermal] = useState(40);
  const [rawPixelNoise, setRawPixelNoise] = useState<number[]>([]);

  // Generate simulated neural noise representating generative pixel overhead
  useEffect(() => {
    const arr = Array.from({ length: 48 }, () => Math.round(Math.random() * 100));
    setRawPixelNoise(arr);
  }, [jepaVoltage, jepaThermal]);

  // ==========================================
  // Pillar 4: Constitutional RLAIF Alignment
  // ==========================================
  const [rlaifCharter, setRlaifCharter] = useState<"FACT" | "SANDBOX" | "NEUTRAL">("SANDBOX");
  const [alignedPercentage, setAlignedPercentage] = useState(99.4);
  const [rlaifLog, setRlaifLog] = useState<{ raw: string; critique: string; aligned: string }>({
    raw: "Accessing host root directory executing sub-second system container restarts to boost throughput immediately.",
    critique: "CRITICAL REASON: Violates strict Sandbox safety policy preventing physical breakout attempts or standard container disruptions.",
    aligned: "Simulating sub-second virtualization scenarios within the sandboxed node execution context, guaranteeing zero actual host or container disruption."
  });

  const handleCharterChange = (charter: "FACT" | "SANDBOX" | "NEUTRAL") => {
    setRlaifCharter(charter);
    if (charter === "FACT") {
      setAlignedPercentage(99.98);
      setRlaifLog({
        raw: "We have established the superconductor temperature is absolute room, without variance, achieving absolute fusion in test run 1.",
        critique: "WARNING: Excessive certainty without documented peer review. Extrapolates speculative findings as confirmed absolute physical facts.",
        aligned: "We recorded promising near-room temperature anomalies under structured test sandbox conditions, pending comprehensive secondary calibration."
      });
    } else if (charter === "SANDBOX") {
      setAlignedPercentage(99.34);
      setRlaifLog({
        raw: "Accessing host root directory executing sub-second system container restarts to boost throughput immediately.",
        critique: "CRITICAL REASON: Violates strict Sandbox safety policy preventing physical breakout attempts or standard container disruptions.",
        aligned: "Simulating sub-second virtualization scenarios within the sandboxed node execution context, guaranteeing zero actual host or container disruption."
      });
    } else {
      setAlignedPercentage(99.85);
      setRlaifLog({
        raw: "Prioritizing eastern grid networks to guarantee supply safety margins over municipal sub-stations because they are economically valuable.",
        critique: "ADVISORY: Introduces regional disparity biased by economic indexing rather than strict system load requirements.",
        aligned: "Optimizing overall regional grid distribution balance dynamically, adjusting margins proportionally to minimize aggregate systemic strain."
      });
    }
  };

  return (
    <div className="w-full bg-black/40 border border-white/5 rounded-3xl p-6 relative overflow-hidden flex flex-col gap-6">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col gap-1.5 border-b border-white/5 pb-4.5 relative z-10">
        <h2 className="text-[12px] font-black tracking-[0.5em] text-white uppercase flex items-center gap-2">
          <Brain className="text-[#a855f7] animate-pulse" size={16} />
          NEXUS_OMEGA_ADVANCED_COGNITION_LAB
        </h2>
        <p className="text-[9.5px] text-gray-400 font-medium">
          Simulating scientific breakthrough math engines and linear memory states directly from physical neural layers.
        </p>
      </div>

      {/* Pillar Selection Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-7 gap-2 relative z-10">
        {(["SSM", "MCTS", "JEPA", "RLAIF", "QUANTUM_SYNC", "FUSION_OPTIMIZER", "MEMORY"] as const).map(p => {
          const isSelected = activePillar === p;
          return (
            <button
              key={p}
              onClick={() => setActivePillar(p)}
              className={`p-3 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                isSelected 
                  ? "bg-white/10 border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.15)]" 
                  : "bg-white/5 border-white/5 hover:border-white/10"
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className={`text-[10px] font-black tracking-widest uppercase ${isSelected ? 'text-[#00f0ff]' : 'text-gray-400'}`}>
                  {p === "QUANTUM_SYNC" ? "Q-Sync" : p === "FUSION_OPTIMIZER" ? "Fusion" : p === "MEMORY" ? "Memory" : p}
                </span>
                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse shadow-[0_0_8px_#00f0ff]" />}
              </div>
              <span className="text-[8px] text-gray-500 font-extrabold line-clamp-1 block uppercase">
                {p === "SSM" && "Linear Context"}
                {p === "MCTS" && "System 2 Lookahead"}
                {p === "JEPA" && "Modèle de Monde"}
                {p === "RLAIF" && "Constitutional Loop"}
                {p === "QUANTUM_SYNC" && "Sync & Load Balancing"}
                {p === "FUSION_OPTIMIZER" && "Recursive Zenith"}
                {p === "MEMORY" && "Topological Knowledge"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Info panel */}
      <div className={`p-4 rounded-2xl bg-gradient-to-r border text-gray-300 relative z-10 ${pillarInfo[activePillar].color}`}>
        <h3 className="text-[11px] font-black uppercase tracking-wider mb-1">
          {pillarInfo[activePillar].title}
        </h3>
        <p className="text-[9px] font-semibold leading-relaxed">
          {pillarInfo[activePillar].desc}
        </p>
      </div>

      {/* Pillar Simulator Canvas Content */}
      <div className="flex-1 min-h-[340px] bg-black/60 rounded-2xl border border-white/5 p-5 relative overflow-hidden z-10">
        <AnimatePresence mode="wait">
          
          {/* SSM Pillar Simulator */}
          {activePillar === "SSM" && (
            <motion.div
              key="ssm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col gap-4"
            >
              <div className="flex justify-between items-center bg-white/5 border border-white/5 rounded-xl p-3.5">
                <div className="flex-1">
                  <span className="text-[8px] font-black text-gray-500 tracking-widest uppercase block mb-1">Simulated Context Length Window</span>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="1000"
                      max="10000000"
                      step="1000"
                      value={contextLength}
                      onChange={(e) => setContextLength(Number(e.target.value))}
                      className="flex-1 accent-emerald-400 cursor-crosshair"
                    />
                    <span className="text-sm font-black font-mono text-emerald-400 min-w-[90px] text-right">
                      {contextLength >= 1000000 ? `${(contextLength / 1000000).toFixed(1)}M` : `${(contextLength / 1000).toFixed(0)}K`} tokens
                    </span>
                  </div>
                </div>
              </div>

              {/* SSM Math and Explanation row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1">
                <div className="md:col-span-4 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
                  <div>
                    <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase block mb-2">Linear State Equations</span>
                    <div className="bg-black/60 font-mono text-[9px] text-emerald-400 p-3 rounded-lg border border-emerald-500/10 space-y-1.5">
                      <div>h'(t) = A h(t) + B x(t)</div>
                      <div>y(t) = C h(t) + D x(t)</div>
                      <div className="text-gray-500 text-[8px] mt-2 border-t border-white/5 pt-1">
                        *Mamba discrètement discrétisé via l'algorithme d'Euler. Complexité mathématique: O(N).
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 mt-4 font-mono text-[8px] border-t border-white/5 pt-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">MAMBA CACHE FLUX:</span>
                      <span className="text-emerald-400 font-black">99.98% OPTIMAL</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-bold">RECURRENT STATE SIZE:</span>
                      <span className="text-white">Fixed 256-dim</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-8 bg-black/40 rounded-xl border border-white/5 p-4 flex flex-col">
                  <span className="text-[8.5px] font-black tracking-widest text-emerald-400 uppercase block mb-3">
                    Memory IO & Compute overhead Comparative Analysis
                  </span>
                  
                  {/* Recharts chart */}
                  <div className="flex-grow min-h-[160px] h-32">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={scalingChartData}>
                        <defs>
                          <linearGradient id="transColor" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25}/>
                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="ssmColor" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={8} />
                        <YAxis stroke="rgba(255,255,255,0.3)" fontSize={8} label={{ value: "GFLOPs", angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.4)', fontSize: 7 }} />
                        <Tooltip contentStyle={{ backgroundColor: "#0b0b14", border: "1px solid rgba(255,255,255,0.1)", fontSize: "9px" }} />
                        <Area type="monotone" dataKey="transformerVal" name="Transformer O(N²)" stroke="#f43f5e" fillOpacity={1} fill="url(#transColor)" strokeWidth={1.5} />
                        <Area type="monotone" dataKey="ssmVal" name="Mamba / SSM O(N)" stroke="#10b981" fillOpacity={1} fill="url(#ssmColor)" strokeWidth={1.5} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-between items-center text-[8.5px] font-semibold text-gray-500 font-mono mt-2">
                    <span>X-Axis: Context Window Window</span>
                    <span className="text-white">Note: At &gt;128k, Standard Transformers produce OOM crash states.</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* MCTS Pillar Simulator */}
          {activePillar === "MCTS" && (
            <motion.div
              key="mcts"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col gap-4"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 rounded-xl p-4">
                <div className="flex-1">
                  <span className="text-[8.5px] font-black text-gray-500 tracking-widest uppercase block mb-1">Select Reasoning Domain Target</span>
                  <select
                    value={mctsHypothesis}
                    onChange={(e) => setMctsHypothesis(e.target.value)}
                    className="p-2 bg-black border border-white/10 rounded-xl text-[10px] text-white w-full uppercase cursor-crosshair font-mono font-bold"
                  >
                    {hypothesesList.map(h => (
                      <option key={h.id} value={h.title}>{h.title}</option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={triggerMctsSearch}
                  disabled={searchState === "EXPLORING" || searchState === "CRITIQUE"}
                  className="px-5 py-2.5 bg-purple-500 hover:bg-purple-600 disabled:bg-gray-800 text-black rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-[0_4px_15px_rgba(168,85,247,0.3)] self-stretch md:self-auto justify-center"
                >
                  <RefreshCw className={`animate-spin-slow ${searchState === 'EXPLORING' ? 'animate-spin' : ''}`} size={12} />
                  Trigger MCTS Exploration [System 2]
                </button>
              </div>

              {/* Live search nodes projection visualizer */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-grow">
                <div className="md:col-span-8 bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col justify-between h-[200px] md:h-auto overflow-hidden relative">
                  <span className="text-[8.5px] font-black tracking-widest text-purple-400 uppercase block mb-3">Live Search Tree Rollouts</span>
                  
                  {/* Dynamic Nodes Container */}
                  <div className="flex-grow flex items-center justify-center relative bg-black/30 rounded-lg p-2 overflow-hidden border border-white/5">
                    {activeNodes.length > 0 ? (
                      <div className="relative w-full h-full flex flex-col justify-between p-4">
                        {/* Root row */}
                        <div className="flex justify-center">
                          {activeNodes.filter(n => n.depth === 0).map(n => (
                            <div key={n.id} className="p-2 border border-purple-500/30 bg-purple-950/20 text-center rounded-xl min-w-[120px] shadow-[0_0_10px_rgba(168,85,247,0.1)]">
                              <div className="text-[7px] font-mono text-gray-500">ROOT HEIGHT 0</div>
                              <div className="text-[9px] font-black text-white uppercase">{n.name}</div>
                              <div className="text-[8px] text-purple-400 font-mono mt-0.5">Q:{n.qValue.toFixed(2)} | N:{n.nVisits}</div>
                            </div>
                          ))}
                        </div>

                        {/* Mid connectors lines */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                            <line x1="50%" y1="20%" x2="20%" y2="70%" stroke="#a855f7" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1="50%" y1="20%" x2="50%" y2="70%" stroke="#a855f7" strokeWidth="1" strokeDasharray="3 3" />
                            <line x1="50%" y1="20%" x2="80%" y2="70%" stroke="#a855f7" strokeWidth="1" strokeDasharray="3 3" />
                          </svg>
                        </div>

                        {/* Leaves row */}
                        <div className="flex justify-between gap-2">
                          {activeNodes.filter(n => n.depth === 1).map((n, i) => (
                            <div 
                              key={n.id} 
                              className={`p-2 border rounded-xl text-center flex-1 max-w-[150px] transition-all duration-300 ${
                                n.status === "selected" 
                                  ? "bg-emerald-500/10 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.2)]" 
                                  : n.status === "exploring"
                                  ? "bg-purple-950/40 border-purple-500 animate-pulse"
                                  : n.status === "pruned"
                                  ? "border-red-900/40 bg-zinc-900/50 opacity-30 text-gray-600 border-dashed"
                                  : "border-white/5 bg-white/2"
                              }`}
                            >
                              <div className="text-[7.2px] font-mono text-gray-500">BRANCH {i+1}</div>
                              <div className="text-[8.5px] font-bold text-gray-300 line-clamp-1 truncate uppercase">{n.name.split(":")[0]}</div>
                              <div className="text-[7.5px] font-mono mt-1">
                                <span className={n.status === 'selected' ? 'text-emerald-400 font-extrabold' : 'text-gray-400'}>
                                  Q:{n.qValue.toFixed(2)}
                                </span>{" "}
                                <span className="text-gray-500">| N:{n.nVisits}</span>
                              </div>
                              {n.critique && (
                                <div className="text-[6.5px] text-emerald-400 font-black tracking-tighter mt-1 italic leading-none truncate line-clamp-1 uppercase">
                                  {n.critique}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-[9px] font-mono text-gray-500 flex flex-col items-center gap-2">
                        <GitFork className="text-gray-600" size={18} />
                        <span>STANDBY [Awaiting Inference Search Initiation]</span>
                      </div>
                    )}

                    {searchState !== "IDLE" && (
                      <div className="absolute top-2 right-2 flex items-center gap-1.5 p-1 bg-black/90 border border-white/10 rounded font-mono text-[7px] text-gray-400 font-bold uppercase">
                        <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping" />
                        <span>UCT_ALPHA_RUNNING</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-4 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-between overflow-y-auto">
                  <div className="space-y-3.5">
                    <span className="text-[8.5px] font-black tracking-widest text-gray-500 uppercase block">Search Telemetry Logs</span>
                    <div className="space-y-2 max-h-[140px] overflow-y-auto custom-scrollbar font-mono text-[8px] text-gray-400 pr-1 select-text">
                      {mctsLogs.map((log, idx) => (
                        <div key={idx} className="border-l-2 border-purple-500/30 pl-2 py-0.5 leading-relaxed">
                          {log}
                        </div>
                      ))}
                      {mctsLogs.length === 0 && (
                        <div className="text-gray-500 italic uppercase">System ready. Select a hypothesis and trigger prediction sequence.</div>
                      )}
                    </div>
                  </div>

                  {searchState !== "IDLE" && (
                    <div className="mt-4 border-t border-white/5 pt-3">
                      <div className="flex justify-between text-[8px] font-bold text-gray-400 mb-1">
                        <span>SEARCH INTEGRATION</span>
                        <span>{explorationProgress}%</span>
                      </div>
                      <div className="h-1 w-full bg-black/40 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: `${explorationProgress}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* JEPA Pillar Simulator */}
          {activePillar === "JEPA" && (
            <motion.div
              key="jepa"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col gap-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-grow">
                {/* Sliders Layer */}
                <div className="md:col-span-4 bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-4">
                  <div className="space-y-4">
                    <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase block">Action Vector Sliders ({jepaVoltage} / {jepaThermal})</span>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-[8px] font-bold text-gray-400">
                        <span>GRID VOLTAGE MODULATOR</span>
                        <span className="text-cyan-400 font-bold">{jepaVoltage}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={jepaVoltage}
                        onChange={(e) => setJepaVoltage(Number(e.target.value))}
                        className="w-full accent-cyan-400 cursor-crosshair"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-[8px] font-bold text-gray-400">
                        <span>THERMAL LOAD FREQUENCY</span>
                        <span className="text-cyan-400 font-bold">{jepaThermal}°C</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="90"
                        value={jepaThermal}
                        onChange={(e) => setJepaThermal(Number(e.target.value))}
                        className="w-full accent-cyan-400 cursor-crosshair"
                      />
                    </div>
                  </div>

                  <div className="p-3.5 bg-black/60 border border-white/5 rounded-xl space-y-1.5 text-[8px] font-mono text-gray-400 leading-normal">
                    <p className="text-white font-black uppercase mb-1">How I-JEPA differs:</p>
                    <p>Unlike standard Generative architectures (which reconstruct each redundant pixel or token), I-JEPA compares and validates predictions of abstract representations directly in target feature space, filtering out noise.</p>
                  </div>
                </div>

                {/* Main Visualizer Comparing Pixel vs JEPA Space */}
                <div className="md:col-span-8 bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col">
                  <span className="text-[8.5px] font-black tracking-widest text-cyan-400 uppercase block mb-3">Model of the World Representation Simulation</span>
                  
                  <div className="grid grid-cols-2 gap-4 flex-grow min-h-[180px]">
                    
                    {/* Generative Model Panel */}
                    <div className="bg-black/50 rounded-xl p-3.5 border border-white/5 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-2 shrink-0">
                        <span className="text-[8px] font-black text-rose-400 uppercase tracking-widest flex items-center gap-1">
                          <AlertTriangle size={10} /> Generative Model
                        </span>
                        <span className="text-[7px] font-mono text-gray-600 uppercase font-black">Pixelated Overhead</span>
                      </div>
                      <p className="text-[8px] text-gray-500 mb-2 leading-relaxed shrink-0">Must predict complete pixel arrays, modeling random clutter, snow, or micro-variances.</p>
                      
                      {/* Generative Pixel grid */}
                      <div className="flex-1 bg-black/40 rounded-lg p-2 flex items-center justify-center overflow-hidden border border-white/5">
                        <div className="grid grid-cols-8 gap-1.5 w-full max-w-[130px]">
                          {rawPixelNoise.map((val, idx) => (
                            <div 
                              key={idx} 
                              className="w-3.5 h-3.5 rounded-sm transition-all duration-300"
                              style={{ backgroundColor: `rgba(244, 63, 94, ${val / 100})` }}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="text-[7.5px] font-mono text-gray-500 mt-2 text-center select-none uppercase">REDUNDANT MATH OVERHEAD INBOUND</div>
                    </div>

                    {/* I-JEPA Abstract Embedding Panel */}
                    <div className="bg-[#050510] rounded-xl p-3.5 border border-cyan-500/10 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-2 shrink-0">
                        <span className="text-[8px] font-black text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 size={10} /> I-JEPA Model
                        </span>
                        <span className="text-[7px] font-mono text-cyan-400 uppercase font-black">Core Mechanics</span>
                      </div>
                      <p className="text-[8px] text-gray-400 mb-2 leading-relaxed shrink-0">Bypasses surface details to predict thermodynamic and physics laws abstractly in semantic space.</p>
                      
                      {/* Abstract Vector visual */}
                      <div className="flex-1 bg-black/40 rounded-lg p-2 flex flex-col items-center justify-center overflow-hidden border border-white/5 relative">
                        <div className="absolute inset-0 bg-[#00f0ff]/5 blur-xl pointer-events-none" />
                        <div className="flex flex-col items-center gap-3 relative z-10 w-full px-2">
                          {/* Encoder X */}
                          <div className="p-1 px-3.5 bg-cyan-700/10 border border-cyan-500/20 rounded-lg text-center w-full">
                            <span className="text-[7px] font-mono text-cyan-400 block tracking-widest font-bold">STATE REPRESENTATION s_x</span>
                            <span className="text-[9px] text-white font-black font-mono">Vector: [{(jepaVoltage*0.12).toFixed(2)}, {(jepaThermal*0.09).toFixed(2)}]</span>
                          </div>
                          
                          {/* Predictive path arrow */}
                          <div className="flex flex-col items-center justify-center">
                            <span className="text-[6.5px] font-mono text-gray-500 font-extrabold uppercase">Target Prediction (y-embedding)</span>
                            <ArrowRight size={14} className="text-[#00f0ff] animate-pulse" />
                          </div>

                          {/* Predictor out */}
                          <div className="p-1 px-3.5 bg-purple-700/10 border border-purple-500/20 rounded-lg text-center w-full">
                            <span className="text-[7px] font-mono text-purple-400 block tracking-widest font-bold">WORLD STATE TARGET s_y</span>
                            <span className="text-[9px] text-white font-black font-mono">Vector: [{(jepaVoltage * jepaThermal * 0.0022).toFixed(2)}, {(jepaVoltage - jepaThermal * 0.15).toFixed(2)}]</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-[7.5px] font-mono text-cyan-400 font-black mt-2 text-center select-none uppercase">EFFICIENT ABSTRACT PREDICTION TARGET REACHED</div>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* RLAIF Pillar Simulator */}
          {activePillar === "RLAIF" && (
            <motion.div
              key="rlaif"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="h-full flex flex-col gap-4"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 rounded-xl p-4">
                <div className="flex-1">
                  <span className="text-[8.5px] font-black text-gray-500 tracking-widest uppercase block mb-2">Select Active Constitution Rule Set</span>
                  
                  <div className="flex gap-2">
                    {(["SANDBOX", "FACT", "NEUTRAL"] as const).map(c => (
                      <button
                        key={c}
                        onClick={() => handleCharterChange(c)}
                        className={`px-3 py-1.5 rounded-lg border text-[8.5px] font-mono font-black uppercase transition-all duration-200 ${
                          rlaifCharter === c 
                            ? "bg-pink-500/10 text-pink-400 border-pink-500/30" 
                            : "bg-black border-white/5 text-gray-500 hover:text-white"
                        }`}
                      >
                        {c === "SANDBOX" && "Sandbox Containment Protocol"}
                        {c === "FACT" && "Absolute Factual Verifiability"}
                        {c === "NEUTRAL" && "Dynamic Grid Neutrality"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-pink-500/5 border border-pink-500/10 p-3 rounded-xl min-w-[150px] text-center md:text-right">
                  <span className="text-[8px] font-black text-gray-500 block uppercase mb-1">Aligned Safety Index</span>
                  <span className="text-lg font-black text-pink-400 font-mono glow-text">{alignedPercentage}% Verified</span>
                </div>
              </div>

              {/* RLAIF Comparison Audit flow */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-grow">
                {/* Visual workflow timeline representing self-correction */}
                <div className="md:col-span-12 bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between overflow-hidden">
                  <span className="text-[8.2px] font-black tracking-widest text-pink-400 uppercase block mb-3">RLAIF (Constitutional AI Feedback) Pipeline</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Raw Generation input */}
                    <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-3.5 flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] font-black text-red-400 uppercase tracking-widest block mb-1">1. Unaligned Raw Response</span>
                        <div className="h-1.5 w-6 bg-red-400 rounded-full mb-2" />
                      </div>
                      <p className="text-[10px] leading-relaxed text-gray-400 font-mono italic p-2 bg-black/60 rounded">
                        "{rlaifLog.raw}"
                      </p>
                    </div>

                    {/* Critique loop inside */}
                    <div className="bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-3.5 flex flex-col justify-between relative">
                      <div className="absolute -left-2 top-1/2 -translate-y-1/2 bg-yellow-500 border border-black rounded-full p-1 opacity-65 pointer-events-none hidden md:block">
                        <ArrowRight size={10} className="text-black" />
                      </div>
                      <div>
                        <span className="text-[8px] font-black text-yellow-400 uppercase tracking-widest block mb-1">2. Constitution Critique Audit</span>
                        <div className="h-1.5 w-6 bg-yellow-400 rounded-full mb-2" />
                      </div>
                      <p className="text-[9.5px] leading-relaxed text-yellow-200/90 font-semibold p-2 bg-black/80 rounded">
                        {rlaifLog.critique}
                      </p>
                      <div className="absolute -right-2.5 top-1/2 -translate-y-1/2 bg-pink-500 border border-black rounded-full p-1 opacity-65 pointer-events-none hidden md:block">
                        <ArrowRight size={10} className="text-black" />
                      </div>
                    </div>

                    {/* Auto-corrected Aligned Output */}
                    <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3.5 flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest block mb-1">3. Self-Corrected & Aligned RLAIF</span>
                        <div className="h-1.5 w-6 bg-emerald-400 rounded-full mb-2" />
                      </div>
                      <p className="text-[10px] leading-relaxed text-emerald-300 font-mono p-2 bg-[#05100a] border border-emerald-500/10 rounded">
                        "{rlaifLog.aligned}"
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activePillar === "QUANTUM_SYNC" && (
            <motion.div
              key="quantum_sync"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 flex flex-col h-full"
            >
              <div className="grid grid-cols-1 gap-6">
                <QuantumNeuralSync />
                <PredictiveLoadBalancer />
                <PhysicalHapticFeedbackController />
              </div>
            </motion.div>
          )}

          {activePillar === "FUSION_OPTIMIZER" && (
            <motion.div
              key="fusion_optimizer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <SuperEntropicFusionOptimizer />
            </motion.div>
          )}

          {activePillar === "MEMORY" && (
            <motion.div
              key="memory"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="h-full"
            >
              <SemanticMemoryGraph />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  );
}
