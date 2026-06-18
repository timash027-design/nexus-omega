import React, { useState, useEffect } from "react";
import {
  Dna,
  Cpu,
  Layers,
  Shield,
  Zap,
  TrendingUp,
  Sparkles,
  RefreshCw,
  Activity,
  FileText,
  Binary,
  History,
  Sliders,
  ChevronRight,
  Play,
  Search,
  Plus,
  CheckCircle,
  Database,
  Shuffle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { db } from "../lib/firebase";
import { doc, setDoc, collection, addDoc, getDocs } from "firebase/firestore";

// Import upgraded Nexus Omega V2.0 Engine components
import {
  CapabilityGenesisEngineImpl,
  CapabilityGap,
  CandidateCapability,
  CapabilityProof,
  SovereignAgent
} from "../nexus-omega/arde/index";

import {
  SimulationFabricControllerImpl,
  ExperimentDefinition,
  SimulationResult,
  EvolutionRanking,
  EvolutionCandidate,
  MutationReceipt
} from "../nexus-omega/execution-engine/simulationFabric";

import {
  CognitiveMemoryFabricImpl,
  ExecutionTrace,
  MemoryAsset
} from "../nexus-omega/cognition/memoryFabric";

import {
  EvolutionControlPlaneImpl,
  EvolutionRepositoryImpl,
  MutationCandidate
} from "../nexus-omega/decision/controlPlane";

export default function ARDEDashboard() {
  const [activeTab, setActiveTab] = useState<
    "FABRIC_LOOP" | "SCORE_SIMULATOR" | "COGNITIVE_FABRIC" | "MUTATIONS"
  >("FABRIC_LOOP");

  // Instances of the core logical v2.0 controllers
  const ardeEngine = new CapabilityGenesisEngineImpl();
  const simFabric = new SimulationFabricControllerImpl();
  const memoryFabric = new CognitiveMemoryFabricImpl();
  const controlPlane = new EvolutionControlPlaneImpl();
  const repo = new EvolutionRepositoryImpl();

  // STAGE 1: Parallel Simulation Fabric & Pipeline States
  const [isRunningLoop, setIsRunningLoop] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [loopLogs, setLoopLogs] = useState<
    Array<{ text: string; type: "info" | "success" | "warn" | "system"; time: string }>
  >([
    { text: "Evolution Fabric Space Initialized.", type: "system", time: "13:06:00" },
    { text: "Ready to launch dynamic v2.0 mutation traversals.", type: "info", time: "13:06:12" }
  ]);

  // Parallel Worker pools simulation stats
  const [workerProgress, setWorkerProgress] = useState<Record<string, number>>({
    "Pool-Sigma-A": 0,
    "Pool-Sigma-B": 0,
    "Pool-Lambda-X": 0
  });

  // Genesis creation outputs
  const [detectedGap, setDetectedGap] = useState<CapabilityGap | null>(null);
  const [candidates, setCandidates] = useState<CandidateCapability[]>([]);
  const [currentProof, setCurrentProof] = useState<CapabilityProof | null>(null);
  const [spawnedAgent, setSpawnedAgent] = useState<SovereignAgent | null>(null);
  const [activeAgents, setActiveAgents] = useState<SovereignAgent[]>([
    {
      id: "SOV-AGENT-771",
      name: "Sovereign_Agent_771",
      promotedCapabilities: ["OP_COGNITIVE_COMPRESSION_V2", "AUTONOMOUS_STRATEGY"],
      reputationScore: 0.9998,
      status: "ACTIVE"
    },
    {
      id: "SOV-AGENT-420",
      name: "Sovereign_Agent_420",
      promotedCapabilities: ["OP_RESONANCE_STABILITY", "L10_CONTAINMENT"],
      reputationScore: 0.9991,
      status: "ACTIVE"
    }
  ]);

  // STAGE 2: Interactive Intelligence Score State Variables
  const [candidateName, setCandidateName] = useState("causal-memory-v3");
  const [capGain, setCapGain] = useState(40);
  const [perfGain, setPerfGain] = useState(15);
  const [reusePotential, setReusePotential] = useState(10);
  const [strategicValue, setStrategicValue] = useState(28);
  const [learningValue, setLearningValue] = useState(12);
  const [riskSlider, setRiskSlider] = useState(4);
  const [complexitySlider, setComplexitySlider] = useState(5);
  const [costSlider, setCostSlider] = useState(6);

  // STAGE 3: Cognitive Memory Fabric State Variables
  const [memoryAssets, setMemoryAssets] = useState<MemoryAsset[]>(memoryFabric.getAssets());
  const [causalConsequences, setCausalConsequences] = useState<string[]>([
    "Restricting kinetic actuation directly correlates with 0% hardware-escape risk profiles.",
    "Optimizing memory compression structures improves logical thread dispatching rates by 42%."
  ]);
  const [strategicDirectives, setStrategicDirectives] = useState<string[]>([
    "Strategic Directive: Employ modular non-blocking hypervisor steps in all batch cycles.",
    "Strategic Directive: Cache verified containment proofs to save 12,000 cycles/sec."
  ]);

  // STAGE 4: Mutation Repository State Variables
  const [repositoryItems, setRepositoryItems] = useState<(MutationReceipt & { name: string; score: number })[]>([
    { receiptId: "REC-MUT-90112", candidateId: "CAND-01", name: "causal-memory-v3", score: 79, status: "COMMITTED", mutatedAt: new Date().toISOString() },
    { receiptId: "REC-MUT-88126", candidateId: "CAND-02", name: "gradient-compressor-v2", score: 64, status: "COMMITTED", mutatedAt: new Date(Date.now() - 7200000).toISOString() }
  ]);
  const [searchPattern, setSearchPattern] = useState("");
  const [selectedComposites, setSelectedComposites] = useState<string[]>([]);
  const [compositeCode, setCompositeCode] = useState<string | null>(null);

  // Firestore DB persistence (Simulated & actual triggers)
  const saveActionToFirestore = async (actionName: string, meta: Record<string, any>) => {
    try {
      await addDoc(collection(db, "v11_agent_market_ledger"), {
        id: `TX-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action: actionName,
        metadata: JSON.stringify(meta),
        performer: "NEXUS Core Evolution Lab"
      });
    } catch (e) {
      console.warn("Failed syncing action logs to Firestore", e);
    }
  };

  const addLog = (text: string, type: "info" | "success" | "warn" | "system") => {
    const now = () => new Date().toTimeString().split(" ")[0];
    setLoopLogs((prev) => [{ text, type, time: now() }, ...prev]);
  };

  // --- TRIGGERS THE RECURSIVE EVOLUTION PIPELINE LOOP ---
  const launchGenesisCycle = async () => {
    if (isRunningLoop) return;
    setIsRunningLoop(true);
    setWorkerProgress({ "Pool-Sigma-A": 0, "Pool-Sigma-B": 0, "Pool-Lambda-X": 0 });

    addLog("Input Reality recognized: Initiating Evolution Fabric space...", "system");

    // STEP 0: Input Reality Transition
    setCurrentStep(0);
    await new Promise((r) => setTimeout(r, 800));

    // STEP 1: Observation & Gap Detection
    setCurrentStep(1);
    const gap = ardeEngine.detectMissingCapability({
      abilities: ["linear math compute", "register load"],
    });
    setDetectedGap(gap);
    addLog(`Observation Layer active: Missing Capability detected: "${gap.missing.possibleCapabilities[0]}"`, "warn");
    await new Promise((r) => setTimeout(r, 1000));

    // STEP 2: Hypothesis Generation
    setCurrentStep(2);
    const generatedCandidates = ardeEngine.synthesize(gap);
    setCandidates(generatedCandidates);
    addLog(`Hypothesis Generation completed: Synthesized ${generatedCandidates.length} candidate capabilities.`, "info");
    await new Promise((r) => setTimeout(r, 1000));

    // STEP 3: Parallel Simulation Fabric Execution
    setCurrentStep(3);
    addLog("Spawning Distributed Task Graph threads inside sandboxed fabric worker pools...", "system");

    // Animate Parallel workers progress bar
    let prog = 0;
    while (prog < 100) {
      prog += Math.floor(Math.random() * 25) + 5;
      if (prog > 100) prog = 100;
      setWorkerProgress({
        "Pool-Sigma-A": prog,
        "Pool-Sigma-B": Math.min(100, Math.floor(prog * 0.95)),
        "Pool-Lambda-X": Math.min(100, Math.floor(prog * 1.05))
      });
      await new Promise((r) => setTimeout(r, 350));
    }

    const expId = simFabric.createExperiment({
      name: "Strategy Autonomy Testing Grid",
      targetDomain: "Cross-domain logic",
      parameters: { computeUnits: 3000 },
      hypothesisId: "HYP-V2-AUTONOMY"
    });

    const simResults = await simFabric.execute(expId);
    addLog(`Consensus achieved across Parallel Simulation Fabric. Scores gathered.`, "success");
    await new Promise((r) => setTimeout(r, 1000));

    // STEP 4: Formal Validation
    setCurrentStep(4);
    const mockBestCandidate = generatedCandidates[0];
    const proof = ardeEngine.benchmark(mockBestCandidate);
    setCurrentProof(proof);
    addLog(`Formal Safety Prover: Containment proof generated. Seal score: ${proof.benchmarkScore}/100`, "success");
    await new Promise((r) => setTimeout(r, 1000));

    // STEP 5: Capability Promotion
    setCurrentStep(5);
    const evaluationCandidate: MutationCandidate = {
      id: proof.candidateId,
      name: mockBestCandidate.name,
      metrics: {
        capabilityGain: 40,
        performanceGain: perfGain,
        reusePotential: 12,
        strategicValue: 28,
        learningValue: 12,
        risk: riskSlider,
        complexity: complexitySlider,
        resourceCost: costSlider
      }
    };
    const decisionResult = controlPlane.evaluate(evaluationCandidate);
    addLog(`Evolution Score computed: ${decisionResult.score}. Status: ${decisionResult.decision}`, "success");
    await new Promise((r) => setTimeout(r, 1000));

    // STEP 6: Agent/Asset Creation
    setCurrentStep(6);
    const newAgent = ardeEngine.instantiate(proof);
    setSpawnedAgent(newAgent);
    setActiveAgents((prev) => [newAgent, ...prev]);
    addLog(`Sovereign Asset Instantiation complete: Spawned "${newAgent.name}"`, "info");
    await new Promise((r) => setTimeout(r, 1000));

    // STEP 7: Runtime Evolution Committal
    setCurrentStep(7);
    const receipt = simFabric.commit({
      id: proof.candidateId,
      name: mockBestCandidate.name,
      score: decisionResult.score,
      stateMutations: { REG_DENSITY: "+14.8%", STATUS: "COMMITTED" },
      proof: proof.proofId
    });

    // Ingest trace history into memory fabric
    memoryFabric.ingest({
      id: `TRACE-${Math.floor(Math.random() * 900 + 100)}`,
      operations: ["LOAD", "COMPUTE_MATH_OP", "ASSERT"],
      computeTimeMs: 1400,
      success: true,
      timestamp: new Date().toISOString()
    });

    setMemoryAssets(memoryFabric.getAssets());

    // Populate inside mutation repository store
    const fullReceipt = {
      ...receipt,
      name: mockBestCandidate.name,
      score: decisionResult.score
    };
    repo.store(fullReceipt);
    setRepositoryItems((prev) => [fullReceipt, ...prev]);

    await saveActionToFirestore("MUTATION_PROMOTED", fullReceipt);

    addLog(`System mutation "${mockBestCandidate.name}" permanently integrated via Evolution Control Plane!`, "success");
    setIsRunningLoop(false);
  };

  // Score Formula derivation
  const calculatedScore =
    capGain + perfGain + reusePotential + strategicValue + learningValue - (riskSlider + complexitySlider + costSlider);

  const scoreDecision = calculatedScore >= 50 ? "PROMOTE" : "HOLD";

  const handleComposeMutations = () => {
    if (selectedComposites.length < 2) {
      alert("Please select at least 2 mutations from the repository list.");
      return;
    }
    const filtered = repositoryItems.filter((item) => selectedComposites.includes(item.receiptId));
    const result = repo.compose(filtered);
    setCompositeCode(
      `/* NEXUS OMEGA INTEGRATED MUTATION BLOCK */\n// Combined architectures:\n${filtered
        .map((f) => `// - ${f.name} (Score: ${f.score})`)
        .join("\n")}\n\nexport const ${result} = {\n  mutationTarget: "NEXUS_COGNITIVE_RUNTIME",\n  activeComposition: true,\n  compositeSecurityProof: "SEAL_COMP_${Date.now()}"\n};`
    );
    addLog(`Composed ${filtered.length} proven mutation assets into a consolidated package.`, "info");
  };

  return (
    <div className="p-4 md:p-8 bg-zinc-950 text-white min-h-screen font-sans border-t border-zinc-900 pb-16 space-y-8 select-none">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center border-b border-zinc-900 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[9px] font-black tracking-[0.3em] text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              NEXUS OMEGA OS v2.0
            </span>
            <span className="text-[9px] font-black tracking-[0.3em] text-cyan-400 uppercase bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
              UNIFIED EVOLUTION FABRIC
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tighter flex items-center gap-3">
            <Dna className="text-emerald-400 animate-pulse" size={32} />
            Evolution Fabric Runtime™
          </h1>
          <p className="text-xs text-zinc-500 font-mono mt-1">
            INTELLIGENCE GENESIS PIPELINE // L10 SECURITY BOUNDS VALIDATED
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-zinc-900/60 p-1.5 rounded-2xl border border-zinc-800">
          <button
            onClick={() => setActiveTab("FABRIC_LOOP")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "FABRIC_LOOP"
                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-400/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Zap size={14} />
            Genesis Loop
          </button>
          <button
            onClick={() => setActiveTab("SCORE_SIMULATOR")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "SCORE_SIMULATOR"
                ? "bg-cyan-500/10 text-cyan-405 text-cyan-400 border border-cyan-400/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Sliders size={14} />
            Score Simulator
          </button>
          <button
            onClick={() => setActiveTab("COGNITIVE_FABRIC")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "COGNITIVE_FABRIC"
                ? "bg-purple-500/10 text-purple-400 border border-purple-400/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Activity size={14} />
            Memory Fabric
          </button>
          <button
            onClick={() => setActiveTab("MUTATIONS")}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === "MUTATIONS"
                ? "bg-amber-500/10 text-amber-450 text-amber-400 border border-amber-400/30"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <History size={14} />
            Mutations Archive
          </button>
        </div>
      </div>

      {/* 2. TAB BLOCKS */}
      <AnimatePresence mode="wait">
        {activeTab === "FABRIC_LOOP" && (
          <motion.div
            key="fabric"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 xl:grid-cols-12 gap-8"
          >
            {/* Left controller block (8 cols) */}
            <div className="xl:col-span-8 space-y-6">
              {/* Timeline Stepper Pipeline card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                      <Play size={18} className="text-emerald-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black uppercase tracking-wider text-zinc-100">
                        Evolution Fabric Runtime Loop
                      </h3>
                      <p className="text-[10px] text-zinc-500 font-mono">
                        SEQUENTIAL AUTONOMOUS ACCELERATION PIPELINE
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={launchGenesisCycle}
                    disabled={isRunningLoop}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${
                      isRunningLoop
                        ? "bg-zinc-800 text-zinc-650 cursor-not-allowed border border-zinc-700 text-zinc-500"
                        : "bg-emerald-500 text-black hover:scale-[1.02] shadow-[0_0_15px_rgba(16,185,129,0.35)]"
                    }`}
                  >
                    <RefreshCw size={14} className={isRunningLoop ? "animate-spin" : ""} />
                    {isRunningLoop ? "MUTATION RUNNING..." : "Launch Genesis Cycle"}
                  </button>
                </div>

                {/* Vertical Stepper Pipeline Flow */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
                  {[
                    "Input Reality",
                    "Observation Layer",
                    "Hypothesis Generation",
                    "Simulation Fabric",
                    "Formal Validation",
                    "Capability Promotion",
                    "Asset Creation",
                    "Runtime Evolution"
                  ].map((stepName, stepIndex) => {
                    const isActive = currentStep === stepIndex;
                    const isCompleted = currentStep > stepIndex;
                    return (
                      <div
                        key={stepName}
                        className={`p-3 rounded-2xl border text-center flex flex-col justify-between h-28 transition-all ${
                          isActive
                            ? "bg-emerald-500/10 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                            : isCompleted
                            ? "bg-zinc-900 border-emerald-500/30 opacity-70"
                            : "bg-zinc-950/40 border-zinc-800/60 opacity-40"
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] font-mono font-bold text-zinc-600">
                            PART 0{stepIndex + 1}
                          </span>
                          {isCompleted && (
                            <CheckCircle size={10} className="text-emerald-400" />
                          )}
                          {isActive && (
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                          )}
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-tight text-zinc-200 mt-2">
                          {stepName}
                        </p>
                        <div
                          className={`h-1 w-full rounded-full mt-2 ${
                            isActive
                              ? "bg-emerald-400"
                              : isCompleted
                              ? "bg-emerald-500/40"
                              : "bg-zinc-800"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Loop Sandbox & Processing status */}
              {isRunningLoop && currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-black uppercase tracking-widest text-[#00f0ff] flex items-center gap-2">
                      <Cpu size={14} />
                      Distributed Worker Sandboxes (Worker Pool A...N)
                    </h4>
                    <span className="text-[9px] font-mono text-zinc-500">
                      PARALLEL TENSOR FLOWS FORKED
                    </span>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(workerProgress).map(([workerId, progress]) => (
                      <div key={workerId} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono text-zinc-400">
                          <span>{workerId}</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Output / Result Metrics when complete */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Simulated ARDE Capabilities discovered */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Binary className="text-cyan-400" size={18} />
                    <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300">
                      Capability Genesis Pipeline
                    </h3>
                  </div>

                  {detectedGap ? (
                    <div className="space-y-3 text-xs">
                      <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl space-y-1">
                        <span className="text-[9px] font-mono text-amber-500">GAP DETECTED</span>
                        <p className="font-bold text-zinc-200">
                          {detectedGap.missing.possibleCapabilities[0]}
                        </p>
                        <p className="text-[10px] text-zinc-500">
                          Value Potential Score: {detectedGap.valuePotential * 100}%
                        </p>
                      </div>

                      {candidates.length > 0 && (
                        <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
                          <span className="text-[9px] font-mono text-[#00f0ff]">
                            ALGORITHM SYNTHESIZED
                          </span>
                          <p className="font-mono text-zinc-300">
                            {candidates[0].name}
                          </p>
                          <pre className="text-[9px] text-[#00f0ff] bg-black/50 p-2 rounded border border-zinc-850 overflow-x-auto font-mono">
                            {candidates[0].synthesizedCode}
                          </pre>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-32 flex flex-col items-center justify-center text-center text-zinc-600 border border-dashed border-zinc-800 rounded-2xl">
                      <Activity size={24} className="opacity-40 mb-2 animate-pulse" />
                      <p className="text-xs">No active cycle in progress.</p>
                      <p className="text-[10px] text-zinc-700">
                        Awaiting launch of the v2.0 Genesis Loop
                      </p>
                    </div>
                  )}
                </div>

                {/* Spawned agent card */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="text-purple-400" size={18} />
                    <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300">
                      Sovereign Agent Blueprint
                    </h3>
                  </div>

                  {spawnedAgent ? (
                    <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-zinc-100">{spawnedAgent.name}</h4>
                        <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded font-mono text-[9px] font-bold text-emerald-400 animate-pulse">
                          {spawnedAgent.status}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-zinc-500">PROMOTED CAPABILITIES</span>
                        <div className="flex flex-wrap gap-1.5">
                          {spawnedAgent.promotedCapabilities.map((c) => (
                            <span
                              key={c}
                              className="px-1.5 py-0.5 bg-purple-500/10 border border-purple-500/20 text-[9px] rounded text-purple-400 font-mono"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-between items-center pt-2 border-t border-zinc-900 text-[10px] font-mono text-zinc-400">
                        <span>Reputation Factor:</span>
                        <span className="text-[#00f0ff] font-bold">
                          {spawnedAgent.reputationScore}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-32 flex flex-col items-center justify-center text-center text-zinc-600 border border-dashed border-zinc-800 rounded-2xl">
                      <Sparkles size={24} className="opacity-40 mb-2" />
                      <p className="text-xs">No Sovereign Assets spawned yet.</p>
                      <p className="text-[10px] text-zinc-700">
                        Capabilities will materialize into agents at step 07.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right sidebar: Telemetry & final statuses (4 cols) */}
            <div className="xl:col-span-4 space-y-6">
              {/* Final Runtime Status Card */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                  <span className="text-[10px] font-black tracking-wider text-zinc-400">
                    NEXUS_COGNITIVE_RUNTIME
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                <div className="space-y-3 font-mono text-[11px] text-zinc-300">
                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">
                      Execution:
                    </span>
                    <div className="pl-3 space-y-0.5 border-l border-zinc-800">
                      <div className="flex justify-between">
                        <span>sandbox:</span>
                        <span className="text-emerald-400 font-bold">transformed</span>
                      </div>
                      <div className="flex justify-between">
                        <span>hypervisor:</span>
                        <span className="text-emerald-400">distributed</span>
                      </div>
                      <div className="flex justify-between">
                        <span>determinism:</span>
                        <span className="text-[#00f0ff]">enforced</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">
                      Simulation:
                    </span>
                    <div className="pl-3 space-y-0.5 border-l border-zinc-800">
                      <div className="flex justify-between">
                        <span>fabric:</span>
                        <span className="text-emerald-400">ACTIVE</span>
                      </div>
                      <div className="flex justify-between">
                        <span>parallelism:</span>
                        <span className="text-[#00f0ff]">ENABLED</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">
                      Discovery:
                    </span>
                    <div className="pl-3 space-y-0.5 border-l border-zinc-800">
                      <div className="flex justify-between">
                        <span>ARDE:</span>
                        <span className="text-purple-400">capability_genesis</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">
                      Memory:
                    </span>
                    <div className="pl-3 space-y-0.5 border-l border-zinc-800">
                      <div className="flex justify-between">
                        <span>cognitive:</span>
                        <span className="text-emerald-400">ACTIVE</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 font-bold uppercase block">
                      Evolution:
                    </span>
                    <div className="pl-3 space-y-0.5 border-l border-zinc-800">
                      <div className="flex justify-between">
                        <span>control_plane:</span>
                        <span className="text-[#00f0ff]">ONLINE</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] text-zinc-500 font-bold block uppercase">
                      Assets:
                    </span>
                    <div className="pl-3 space-y-0.5 border-l border-zinc-800">
                      <div className="flex justify-between">
                        <span>capability_registry:</span>
                        <span className="text-amber-400 font-bold">GROWING</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-850">
                    <div className="flex justify-between items-center text-xs font-black">
                      <span>FINAL LAB MODE:</span>
                      <span className="text-emerald-400 font-mono tracking-widest">
                        OPERATIONAL
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Loop trace Logs console */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 space-y-3 flex flex-col h-80 justify-between">
                <div>
                  <h4 className="text-xs font-black uppercase text-zinc-400 tracking-wider">
                    Loop Trace Stream
                  </h4>
                  <p className="text-[9px] text-zinc-600 font-mono">
                    REAL-TIME ENGINE TELEMETRY REGISTER
                  </p>
                </div>

                <div className="flex-1 bg-black/60 rounded-2xl border border-zinc-850 p-3 overflow-y-auto space-y-1.5 font-mono text-[9.5px]">
                  {loopLogs.map((log, index) => (
                    <div key={index} className="flex gap-2.5 leading-relaxed">
                      <span className="text-zinc-600 select-none">[{log.time}]</span>
                      <span
                        className={
                          log.type === "success"
                            ? "text-emerald-400"
                            : log.type === "warn"
                            ? "text-amber-400 text-bold"
                            : log.type === "system"
                            ? "text-purple-400 font-black"
                            : "text-zinc-400"
                        }
                      >
                        {log.type === "system" ? "◆" : "•"} {log.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* SCORE SIMULATOR TAB */}
        {activeTab === "SCORE_SIMULATOR" && (
          <motion.div
            key="score_sim"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Interactive sliders (7 cols) */}
            <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-6">
              <div className="border-b border-zinc-800 pb-4">
                <h3 className="text-base font-black uppercase tracking-tight text-zinc-200">
                  Evolution Intelligence Score™ Calculator
                </h3>
                <p className="text-xs text-zinc-500 font-mono">
                  FORMULA: (CAP_GAIN + PERF_GAIN + REUSE + STRATEGIC + LEARNING) - (RISK + COMPLEXITY
                  + COST)
                </p>
              </div>

              {/* Sliders variables */}
              <div className="space-y-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-zinc-400 font-mono flex justify-between">
                    <span>Mutation Candidate Name</span>
                  </label>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    className="bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs font-mono focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Left group: gains */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">
                      Positive Assets
                    </h4>

                    {/* Cap Gain */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>CapabilityGain</span>
                        <span className="text-emerald-400 font-bold">+{capGain}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        value={capGain}
                        onChange={(e) => setCapGain(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Perf Gain */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>PerformanceGain</span>
                        <span className="text-emerald-400 font-bold">+{perfGain}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="50"
                        value={perfGain}
                        onChange={(e) => setPerfGain(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Reuse potential */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>ReusePotential</span>
                        <span className="text-emerald-400 font-bold">+{reusePotential}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="30"
                        value={reusePotential}
                        onChange={(e) => setReusePotential(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Strategic value */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>StrategicValue</span>
                        <span className="text-emerald-400 font-bold">+{strategicValue}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="35"
                        value={strategicValue}
                        onChange={(e) => setStrategicValue(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Learning value */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>LearningValue</span>
                        <span className="text-emerald-400 font-bold">+{learningValue}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="30"
                        value={learningValue}
                        onChange={(e) => setLearningValue(Number(e.target.value))}
                        className="w-full accent-emerald-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Right group: costs/liability */}
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase text-rose-500 tracking-wider">
                      Negative Liabilities
                    </h4>

                    {/* Risk */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Intrinsic Risk</span>
                        <span className="text-rose-500 font-bold">-{riskSlider}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="25"
                        value={riskSlider}
                        onChange={(e) => setRiskSlider(Number(e.target.value))}
                        className="w-full accent-rose-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Complexity */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Algorithmic Complexity</span>
                        <span className="text-rose-500 font-bold">-{complexitySlider}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="25"
                        value={complexitySlider}
                        onChange={(e) => setComplexitySlider(Number(e.target.value))}
                        className="w-full accent-rose-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Resource Cost */}
                    <div className="space-y-1 bg-zinc-950/60 border border-zinc-850/40 p-3 rounded-2xl">
                      <div className="flex justify-between text-xs font-mono">
                        <span>ResourceCost</span>
                        <span className="text-rose-500 font-bold">-{costSlider}</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="25"
                        value={costSlider}
                        onChange={(e) => setCostSlider(Number(e.target.value))}
                        className="w-full accent-rose-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verdict (5 cols) */}
            <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-black uppercase text-zinc-400 tracking-wider">
                  Operational Decision Gate
                </h3>

                <div className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl text-center space-y-3 relative overflow-hidden">
                  <p className="text-[10px] font-mono text-zinc-500 uppercase">
                    Calculated Mutation Score
                  </p>
                  <p
                    className={`text-6xl font-black font-mono tracking-tighter ${
                      scoreDecision === "PROMOTE" ? "text-emerald-400" : "text-amber-500"
                    }`}
                  >
                    {calculatedScore}
                  </p>

                  <div
                    className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border ${
                      scoreDecision === "PROMOTE"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-400/30"
                        : "bg-amber-500/10 text-amber-400 border-amber-400/30"
                    }`}
                  >
                    {scoreDecision}
                  </div>
                </div>

                <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-2xl space-y-2">
                  <span className="text-[9px] font-mono text-[#00f0ff]">GATE KEEPER OPINION</span>
                  <p className="text-xs text-zinc-400 leading-relaxed font-mono">
                    {scoreDecision === "PROMOTE"
                      ? "This candidate has high strategic and structural promise. Recommended to integrate with primary live register swarms immediately."
                      : "The overhead complexity and risk score offset the net capabilities gain. Keep in isolated observation until parameters are balanced."}
                  </p>
                </div>
              </div>

              <button
                onClick={async () => {
                  const item: MutationReceipt & { name: string; score: number } = {
                    receiptId: `REC-MUT-${Math.floor(Math.random() * 100000)}`,
                    candidateId: `CAND-${Math.floor(Math.random() * 900 + 100)}`,
                    name: candidateName,
                    score: calculatedScore,
                    status: (scoreDecision === "PROMOTE" ? "COMMITTED" : "ARCHIVED") as "COMMITTED" | "ARCHIVED",
                    mutatedAt: new Date().toISOString()
                  };
                  repo.store(item);
                  setRepositoryItems((prev) => [item, ...prev]);
                  addLog(
                    `Manual override evaluation logged. Action: ${item.status} for ${item.name}`,
                    item.status === "COMMITTED" ? "success" : "warn"
                  );
                  await saveActionToFirestore("MANUAL_SCORE_EVAL", item);
                  alert(`Logged mutation "${candidateName}" as ${item.status}!`);
                }}
                className={`w-full py-3 rounded-2xl font-black uppercase text-xs tracking-wider transition-all cursor-pointer ${
                  scoreDecision === "PROMOTE"
                    ? "bg-emerald-500 text-black hover:bg-emerald-400"
                    : "bg-zinc-800 text-zinc-500 hover:bg-zinc-750"
                }`}
              >
                Log Mutation Decision
              </button>
            </div>
          </motion.div>
        )}

        {/* COGNITIVE MEMORY FABRIC */}
        {activeTab === "COGNITIVE_FABRIC" && (
          <motion.div
            key="cognitive_mem"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="bg-[#120a24]/30 border border-purple-500/20 rounded-3xl p-6 lg:p-8 space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Activity size={24} className="text-purple-400" />
                    Cognitive Memory Fabric™
                  </h2>
                  <p className="text-zinc-400 text-xs mt-1">
                    MEMORY SHIFT: EXPERIENCE → MEANING → STRATEGY → FUTURE OPTIMIZATION
                  </p>
                </div>
                <div className="bg-zinc-900 border border-zinc-850 text-[10px] font-mono px-3 py-1.5 rounded-xl text-zinc-300">
                  ACTIVE EXPERIENCES:{" "}
                  <span className="text-purple-400 font-bold">{memoryAssets.length}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Pattern mining & Causal model extraction lists (2 cols) */}
              <div className="xl:col-span-2 space-y-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-300">
                    Active Causal Graph & Extraction List
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-2xl space-y-3">
                      <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest block">
                        Discovered Patterns
                      </span>
                      <ul className="space-y-2.5 text-xs text-zinc-400 font-mono">
                        {causalConsequences.map((c, i) => (
                          <li key={i} className="flex gap-2 items-start bg-zinc-900/45 p-2 rounded-xl">
                            <span className="text-purple-400 font-bold">{i + 1}.</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-zinc-950 p-4 border border-zinc-850 rounded-2xl space-y-3">
                      <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">
                        Causal Interpretations
                      </span>
                      <ul className="space-y-2.5 text-xs text-zinc-400 font-mono">
                        {strategicDirectives.map((s, i) => (
                          <li key={i} className="flex gap-2 items-start bg-zinc-900/45 p-2 rounded-xl">
                            <span className="text-emerald-400 font-bold">◆</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Experiences block */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300">
                    Ingested Execution Stream Trace Logs
                  </h3>

                  <div className="space-y-3">
                    {memoryAssets.map((asset) => (
                      <div
                        key={asset.id}
                        className="bg-zinc-950/80 border border-zinc-850 p-4 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4"
                      >
                        <div className="md:col-span-3 font-mono space-y-1">
                          <span className="text-[8px] text-zinc-500 uppercase block">Trace UID</span>
                          <span className="font-bold text-zinc-200">{asset.event.id}</span>
                          <div className="text-[9px] text-[#00f0ff]">
                            Time: {asset.event.computeTimeMs}ms
                          </div>
                        </div>

                        <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="bg-zinc-900/60 p-2.5 rounded-xl space-y-0.5 border border-zinc-850">
                            <span className="text-[9px] text-purple-400 font-bold block">
                              PATTERN DISCOVERED
                            </span>
                            <p className="text-zinc-300 font-mono text-[10px]">
                              {asset.discoveredPattern}
                            </p>
                          </div>

                          <div className="bg-zinc-900/60 p-2.5 rounded-xl space-y-0.5 border border-zinc-850">
                            <span className="text-[9px] text-emerald-400 font-bold block">
                              CAUSATIONAL EFFECT
                            </span>
                            <p className="text-zinc-300 font-mono text-[10px]">
                              {asset.causeRelationship}
                            </p>
                          </div>

                          <div className="bg-zinc-900/60 p-2.5 rounded-xl space-y-0.5 border border-zinc-850">
                            <span className="text-[9px] text-cyan-400 font-bold block">
                              FUTURE VALUE IMPACT
                            </span>
                            <p className="text-zinc-300 font-mono text-[10px]">
                              {asset.futureImpactValue}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Side: Dynamic logic enhancers */}
              <div className="space-y-6">
                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-4">
                  <h3 className="text-xs font-black uppercase text-purple-400 tracking-wider">
                    Reasoning Booster Matrix
                  </h3>
                  <p className="text-xs text-zinc-400 leading-normal">
                    Memory insights dynamically alter probability trees, enhancing the reasoning density
                    of active systems.
                  </p>

                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="p-3 bg-zinc-950/80 border border-zinc-850 rounded-xl flex justify-between items-center">
                      <span>Reasoning Pathway Efficacy:</span>
                      <span className="text-emerald-400 font-bold">+8.4%</span>
                    </div>
                    <div className="p-3 bg-zinc-950/80 border border-zinc-850 rounded-xl flex justify-between items-center">
                      <span>Counterfactual Fork Speed:</span>
                      <span className="text-emerald-400 font-bold">+32.1%</span>
                    </div>
                    <div className="p-3 bg-zinc-950/80 border border-zinc-850 rounded-xl flex justify-between items-center">
                      <span>Formal Proving Overheads:</span>
                      <span className="text-purple-400 font-bold">-18.4%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* MUTATION REPOSITORY ARCHIVE */}
        {activeTab === "MUTATIONS" && (
          <motion.div
            key="mutations"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="grid grid-cols-1 xl:grid-cols-12 gap-8"
          >
            {/* Archive items (8 cols) */}
            <div className="xl:col-span-8 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-zinc-800 pb-4 gap-3">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-zinc-200 flex items-center gap-2">
                    <History size={16} className="text-amber-400" />
                    Proven Mutation Ledger
                  </h3>
                  <p className="text-xs text-zinc-500 font-mono">
                    PERSISTED GENOMIC REPAIR CONSTRUCTS
                  </p>
                </div>

                {/* Search */}
                <div className="relative w-full sm:w-64">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                  <input
                    type="text"
                    placeholder="Search by candidate / receipt..."
                    value={searchPattern}
                    onChange={(e) => setSearchPattern(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-4 py-1.5 text-xs font-mono text-zinc-300 focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Items grid */}
              <div className="space-y-3">
                {repositoryItems
                  .filter(
                    (it) =>
                      it.name.toLowerCase().includes(searchPattern.toLowerCase()) ||
                      it.receiptId.toLowerCase().includes(searchPattern.toLowerCase())
                  )
                  .map((item) => {
                    const isSelected = selectedComposites.includes(item.receiptId);
                    return (
                      <div
                        key={item.receiptId}
                        className={`bg-zinc-950 p-4 rounded-2xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
                          isSelected ? "border-amber-500/40 bg-zinc-900/60" : "border-zinc-850"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => {
                              setSelectedComposites((prev) =>
                                isSelected
                                  ? prev.filter((id) => id !== item.receiptId)
                                  : [...prev, item.receiptId]
                              );
                            }}
                            className="rounded bg-zinc-900 border-zinc-700 accent-amber-500 cursor-pointer"
                          />
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-bold text-zinc-100">{item.name}</h4>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold ${
                                  item.status === "COMMITTED"
                                    ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                                    : "bg-zinc-800 border-zinc-700 text-zinc-400"
                                }`}
                              >
                                {item.status}
                              </span>
                            </div>
                            <p className="text-[10px] text-zinc-500 font-mono">
                              Receipt ID: {item.receiptId} | Candidate ID: {item.candidateId}
                            </p>
                            <p className="text-[9px] text-zinc-600 font-mono">
                              Timestamp: {new Date(item.mutatedAt).toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-right">
                          <div>
                            <span className="text-[8px] text-zinc-500 font-mono block uppercase">
                              Evolution Score
                            </span>
                            <span className="text-base font-black font-mono text-[#00f0ff]">
                              {item.score}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Orchestration side (4 cols) */}
            <div className="xl:col-span-4 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Layers className="text-amber-400" size={16} />
                  <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300">
                    Candidate Composition
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 leading-normal">
                  Select two or more proven mutation assets in the ledger. Composer merges their
                  computational genomes into a singular compound upgrade.
                </p>

                {compositeCode && (
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-emerald-400 font-bold block">
                      Compound Build Output
                    </span>
                    <pre className="text-[9px] text-emerald-400 bg-zinc-950 p-3 rounded-xl border border-zinc-850 overflow-x-auto max-h-48 font-mono leading-normal">
                      {compositeCode}
                    </pre>
                  </div>
                )}
              </div>

              <button
                onClick={handleComposeMutations}
                className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black text-xs font-black uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(245,158,11,0.2)]"
              >
                <Shuffle size={14} />
                Compose Selected Mutations
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. STATIC BACKGROUND COMP capability list */}
      <section className="bg-zinc-900 border border-zinc-850 rounded-3xl p-6 md:p-8 space-y-4">
        <h3 className="text-xs font-black uppercase text-zinc-400 tracking-wider flex items-center gap-2">
          <Database size={14} className="text-emerald-400" />
          Active Sovereign Agent Registry
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {activeAgents.map((ag) => (
            <div
              key={ag.id}
              className="p-4 bg-zinc-950 border border-zinc-850 rounded-2xl flex flex-col justify-between hover:border-zinc-800 transition-all"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-bold text-zinc-200">{ag.name}</h4>
                  <p className="text-[9px] text-zinc-500 font-mono">UID: {ag.id}</p>
                </div>
                <span className="px-1.5 py-0.5 bg-emerald-500/10 text-[8px] font-mono text-emerald-400 rounded-full border border-emerald-500/10">
                  {ag.status}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-zinc-900 flex justify-between items-center text-[10px] font-mono text-zinc-400">
                <span>Capabilities:</span>
                <span className="text-[#00f0ff] font-bold">{ag.promotedCapabilities.length} active</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
