import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Activity, Cpu, Brain, Sliders, Play, RotateCcw, ShieldAlert, Zap, 
  Terminal, Globe, BookOpen, Layers, CheckCircle2, ChevronRight, BarChart3, 
  HelpCircle, Server, FileText, Compass, AlertCircle, RefreshCw, Eye, ArrowRight, Check, X, ShieldCheck
} from "lucide-react";
import Holostage from "./Holostage";
import { 
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";

type ActiveSubTab = "PHASE2_INTEL" | "PHASE3_TWIN" | "PHASE4_SIMUL" | "PHASE5_RESEARCH" | "PHASE6_FABRIC";

export default function AutonomousIntelligenceView() {
  const [activeSubTab, setActiveSubTab] = useState<ActiveSubTab>("PHASE2_INTEL");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("AUTONOMIC_CORE_STANDBY");

  // PHASE 2 STATES
  const [obsData, setObsData] = useState<any>(null);
  const [weaknesses, setWeaknesses] = useState<any[]>([]);
  const [proposals, setProposals] = useState<any[]>([]);
  const [selectedProposal, setSelectedProposal] = useState<any>(null);

  const [intelSubView, setIntelSubView] = useState<"SWARM_PROPOSALS" | "META_AGENT_L0">("SWARM_PROPOSALS");
  const [pineconeStatus, setPineconeStatus] = useState<any>(null);
  const [pineconeNodes, setPineconeNodes] = useState<any[]>([]);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [activePrompts, setActivePrompts] = useState<Record<string, string>>({});
  const [selectedPromptRole, setSelectedPromptRole] = useState<string>("L7_DECOMPOSER");
  const [editedPrompt, setEditedPrompt] = useState<string>("");
  const [rsiRunning, setRsiRunning] = useState(false);
  
  // Transition actions loader trackers
  const [testingGateId, setTestingGateId] = useState<string | null>(null);
  const [testingSandboxId, setTestingSandboxId] = useState<string | null>(null);

  // PHASE 3 STATES
  const [twinState, setTwinState] = useState<any>(null);
  const [launchingMission, setLaunchingMission] = useState(false);
  const [newMission, setNewMission] = useState({ name: "", priority: "HIGH" });

  // PHASE 4 STATES
  const [simScenario, setSimScenario] = useState("Solar Flare Inosphere Induction Grid Spike");
  const [simIntensity, setSimIntensity] = useState(1.5);
  const [simResult, setSimResult] = useState<any>(null);
  const [simulating, setSimulating] = useState(false);

  // PHASE 5 STATES
  const [researchState, setResearchState] = useState<any>(null);
  const [generatingPaper, setGeneratingPaper] = useState(false);

  // PHASE 6 STATES
  const [fabricState, setFabricState] = useState<any>(null);

  // Run initial state loading on mount
  useEffect(() => {
    loadAllPhasesTelemetry();
  }, []);

  const loadAllPhasesTelemetry = async () => {
    setLoading(true);
    try {
      // Fetch Phase 2 (Observations, Weaknesses, Proposals/Ledger)
      const obsRes = await fetch("/api/v1/autonomous/intelligence/observation");
      const obsJson = await obsRes.json();
      setObsData(obsJson);

      const weakRes = await fetch("/api/v1/autonomous/intelligence/analysis");
      const weakJson = await weakRes.json();
      setWeaknesses(weakJson.weaknesses || []);

      const listRes = await fetch("/api/v1/autonomous/intelligence/optimizations");
      const listJson = await listRes.json();
      setProposals(listJson);
      if (listJson && listJson.length > 0) {
        // Keep previously selected proposal if index exists, else default to first
        setSelectedProposal((prev: any) => {
          const matching = listJson.find((p: any) => p.id === prev?.id);
          return matching || listJson[0];
        });
      }

      // Fetch Phase 3
      const twinRes = await fetch("/api/v1/autonomous/twin/state");
      const twinJson = await twinRes.json();
      setTwinState(twinJson);

      // Fetch Phase 5
      const resRes = await fetch("/api/v1/autonomous/research/state");
      const resJson = await resRes.json();
      setResearchState(resJson);

      // Fetch Phase 6
      const fabRes = await fetch("/api/v1/autonomous/fabric/clusters");
      const fabJson = await fabRes.json();
      setFabricState(fabJson);

      // Fetch dynamic active prompts from L0 Meta-Agent
      try {
        const promptsRes = await fetch("/api/v1/autonomous/prompts");
        const promptsJson = await promptsRes.json();
        setActivePrompts(promptsJson);
      } catch (pe) {
        console.warn("Failed to fetch dynamic system prompts:", pe);
      }

      // Fetch Pinecone Vector telemetry
      try {
        const pinRes = await fetch("/api/v1/autonomous/pinecone/status");
        const pinJson = await pinRes.json();
        setPineconeStatus(pinJson);

        const nodesRes = await fetch("/api/v1/autonomous/pinecone/nodes");
        const nodesJson = await nodesRes.json();
        setPineconeNodes(nodesJson);
      } catch (pe) {
        console.warn("Failed to fetch Pinecone status:", pe);
      }

      setStatusMessage("NEXUS_OMEGA_SECURE_SYNC");
    } catch (e) {
      console.error("Failed to load autonomous system endpoints:", e);
      setStatusMessage("LOCAL_MOCK_FALLBACK_ENGAGED");
    } finally {
      setLoading(false);
    }
  };

  // Sync edited prompt with selected agent role
  useEffect(() => {
    if (activePrompts && activePrompts[selectedPromptRole]) {
      setEditedPrompt(activePrompts[selectedPromptRole]);
    }
  }, [selectedPromptRole, activePrompts]);

  // Generate an optimization patch proposal
  const handleProposeOptimization = async () => {
    setLoading(true);
    setStatusMessage("META_AGENT_BOTTLENECK_SCAN_ACTIVE");
    try {
      const res = await fetch("/api/v1/autonomous/intelligence/optimize", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(`PROPOSAL_FORMULATED: "${data.proposal.actionItem}"`);
        // reload proposals list
        const listRes = await fetch("/api/v1/autonomous/intelligence/optimizations");
        const listJson = await listRes.json();
        setProposals(listJson);
        setSelectedProposal(data.proposal);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage("PROPOSAL_FAILED");
    } finally {
      setLoading(false);
    }
  };

  // EvolutionGate Safety Checks
  const handleExecuteGate = async (propId: string) => {
    setTestingGateId(propId);
    setStatusMessage("CONVERTING_EVOLUTION_GATE_POLICIES");
    try {
      const res = await fetch(`/api/v1/autonomous/intelligence/proposals/${propId}/gate`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(data.message);
        // reload telemetry to update active status
        await loadAllPhasesTelemetry();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTestingGateId(null);
    }
  };

  // Isolated Sandbox Staging Profiling
  const handleExecuteSandbox = async (propId: string) => {
    setTestingSandboxId(propId);
    setStatusMessage("CREATING_CONTAINERIZED_SANDBOX_STAGING");
    try {
      const res = await fetch(`/api/v1/autonomous/intelligence/proposals/${propId}/sandbox`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(data.message);
        await loadAllPhasesTelemetry();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTestingSandboxId(null);
    }
  };

  // Critical Human Authorization
  const handleAuthorizeProposal = async (propId: string, approve: boolean) => {
    setLoading(true);
    setStatusMessage(approve ? "MERGING_OPTIMIZATION_TO_PROD_FABRIC" : "DISCARDING_PROPOSAL");
    try {
      const endpoint = approve ? "approve" : "reject";
      const res = await fetch(`/api/v1/autonomous/intelligence/proposals/${propId}/${endpoint}`, { method: "POST" });
      const data = await res.json();
      setStatusMessage(data.message);
      await loadAllPhasesTelemetry();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRollback = async (propId: string) => {
    setLoading(true);
    setStatusMessage("TRIGGERING_TACHYON_ROLLBACK");
    try {
      const res = await fetch(`/api/v1/autonomous/intelligence/rollback/${propId}`, { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(`POLICIES_REVERTED_OK [${propId}]`);
        // Select empty or reload
        const listRes = await fetch("/api/v1/autonomous/intelligence/optimizations");
        const listJson = await listRes.json();
        setProposals(listJson);
        if (listJson.length > 0) {
          setSelectedProposal(listJson[0]);
        } else {
          setSelectedProposal(null);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTriggerRSIEvolution = async () => {
    setRsiRunning(true);
    setStatusMessage("INJECTING_MUTATION_SEED_RSI_SWEEP");
    try {
      const res = await fetch("/api/v1/autonomous/intelligence/rsi/evolve", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(`MUTATION_METRIC_PROPOSAL_GENERATED: ${data.proposal.id}`);
        await loadAllPhasesTelemetry();
        setSelectedProposal(data.proposal);
      } else {
        setStatusMessage(data.message || "RSI_MUTATION_SKIPPED");
      }
    } catch (err) {
      console.error(err);
      setStatusMessage("RSI_MUTATION_FAILED");
    } finally {
      setRsiRunning(false);
    }
  };

  const handleDeployPromptManually = async () => {
    setLoading(true);
    setStatusMessage(`DEPLOYING_DOCKERIZED_INSTRUCTIONS_TO_[${selectedPromptRole}]`);
    try {
      const res = await fetch("/api/v1/autonomous/prompts/deploy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: selectedPromptRole, prompt: editedPrompt })
      });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(`COMMITTED_INSTRUCTIONS_TO_[${selectedPromptRole}]`);
        const promptsRes = await fetch("/api/v1/autonomous/prompts");
        const promptsJson = await promptsRes.json();
        setActivePrompts(promptsJson);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage("DEPLOY_PROMPT_FAILED");
    } finally {
      setLoading(false);
    }
  };

  // Phase 3 Launch Mission
  const handleLaunchMission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMission.name) return;
    setLaunchingMission(true);
    setStatusMessage("CONSTRUCTING_WARROOM_TEAM_RECON");
    try {
      const res = await fetch("/api/v1/autonomous/twin/mission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMission)
      });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(`MISSION_ARMED: "${data.mission.name}" matches criteria.`);
        setNewMission({ name: "", priority: "HIGH" });
        const twinRes = await fetch("/api/v1/autonomous/twin/state");
        const twinJson = await twinRes.json();
        setTwinState(twinJson);
        window.dispatchEvent(new CustomEvent("nexus-refresh-telemetry"));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLaunchingMission(false);
    }
  };

  // Phase 4 Predictor Engine
  const handleExecuteSimulation = async () => {
    setSimulating(true);
    setStatusMessage("SOLVING_RANDOM_STOCHASTIC_MATRICES");
    try {
      const res = await fetch("/api/v1/autonomous/simulation/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scenarioName: simScenario, intensity: simIntensity })
      });
      const data = await res.json();
      setSimResult(data);
      setStatusMessage("SIMULATION_FORECAST_COMPLETED");
    } catch (err) {
      console.error(err);
    } finally {
      setSimulating(false);
    }
  };

  // Phase 5 Scholar Engine
  const handleTriggerScholarFactory = async () => {
    setGeneratingPaper(true);
    setStatusMessage("IDENTIFYING_KNOWLEDGE_GAPS_FORMULATING_ABSTRACTS");
    try {
      const res = await fetch("/api/v1/autonomous/research/experiment", { method: "POST" });
      const data = await res.json();
      if (data.success) {
        setStatusMessage(`PUBLISHED_THESIS: "${data.report.title}" compiled.`);
        const resRes = await fetch("/api/v1/autonomous/research/state");
        const resJson = await resRes.json();
        setResearchState(resJson);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingPaper(false);
    }
  };

  // Safe variables checks
  const metrics = obsData?.metrics || {
    activeThreads: 14,
    databaseLatencyMs: 8,
    queueBacklog: 0,
    accumulatedLogs: 34,
    cpuLoadObserved: 22.4,
    memoryFootprintMb: 362.1,
    cacheEfficiencyScore: 0.9875,
    agentThroughputRate: 48.2
  };

  const threatRadarData = twinState ? [
    { subject: "Latency Margin", A: 100 - (metrics.databaseLatencyMs * 4), fullMark: 100 },
    { subject: "Memory Align", A: 100 - (twinState.riskProfile.memoryOverpressure * 300), fullMark: 100 },
    { subject: "Compute Margin", A: 100 - (metrics.cpuLoadObserved * 1.5), fullMark: 100 },
    { subject: "Security Shield", A: 100 - (twinState.riskProfile.securityThreatIndex * 1000), fullMark: 100 },
    { subject: "Resource Budget", A: 96, fullMark: 100 },
    { subject: "Thread Capacity", A: 88, fullMark: 100 }
  ] : [];

  return (
    <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-12 gap-5 h-full relative" id="autonomous-intelligence-universe">
      
      {/* LEFT SECTION: CENTRAL NAVIGATION OF AUTONOMY */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
        
        {/* CONTROL CORE HEAD WITH REAL ENTERPRISE DESIGN */}
        <Holostage className="p-5 flex flex-col justify-between select-none relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 blur-[40px] rounded-full pointer-events-none" />
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-[#00f0ff] animate-pulse">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-xs font-black tracking-[0.2em] text-white uppercase flex items-center gap-1.5">
                NEXUS_OMEGA <span className="text-[#00f0ff] animate-pulse">∞</span>
              </h2>
              <span className="text-[7.5px] font-mono text-gray-500 font-bold uppercase">SAFE EVOLUTION CORE</span>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="flex justify-between items-center text-[9px] font-mono border-b border-white/5 pb-2">
              <span className="text-gray-500">MAPPING_STRATEGY</span>
              <span className="text-[#00f0ff] font-extrabold uppercase text-[8px] tracking-wide bg-cyan-400/5 border border-cyan-400/20 px-1.5 py-0.5 rounded">
                Strict Gate & Stage
              </span>
            </div>
            <div className="flex justify-between items-center text-[9px] font-mono border-b border-white/5 pb-2">
              <span className="text-gray-500">HUMAN_OVERRIDE</span>
              <span className="text-emerald-400 font-extrabold uppercase">CRITICAL ENABLED</span>
            </div>
            <div className="flex justify-between items-center text-[9px] font-mono">
              <span className="text-gray-500">SYSTEM_STATE</span>
              <span className={`font-black uppercase tracking-wider text-[8px] truncate ${loading ? "text-yellow-400 animate-pulse" : "text-[#00f0ff]"}`}>
                {statusMessage}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <button 
              onClick={loadAllPhasesTelemetry} 
              disabled={loading}
              className="px-3 py-2 bg-white/5 hover:bg-white/10 text-[8.5px] tracking-wider font-extrabold uppercase rounded-lg border border-white/5 text-gray-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw size={10} className={loading ? "animate-spin" : ""} />
              Force Poll
            </button>
            <button 
              onClick={handleProposeOptimization}
              disabled={loading}
              className="px-3 py-2 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-[8.5px] tracking-wider font-black uppercase rounded-lg shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Zap size={10} />
              Propose Patch
            </button>
          </div>
        </Holostage>

        {/* SWARM NAVIGATION SWITCHER */}
        <Holostage className="p-3 flex flex-col gap-1">
          <div className="text-[8px] font-black text-gray-500 tracking-[0.3em] uppercase p-2 mb-1">
            Autonomic Expansion Layers
          </div>
          {[
            { id: "PHASE2_INTEL", label: "P2: Intellige. Layer", icon: Cpu, desc: "Self-Observe, Profile & Optimize" },
            { id: "PHASE3_TWIN", label: "P3: Executive Twin", icon: Brain, desc: "Goals, Strategies & Risk Minds" },
            { id: "PHASE4_SIMUL", label: "P4: Simulation Uni.", icon: Sliders, desc: "Monte Carlo & Counterfactuals" },
            { id: "PHASE5_RESEARCH", label: "P5: Research Fact.", icon: BookOpen, desc: "Hypothesis & Automated Thesis" },
            { id: "PHASE6_FABRIC", label: "P6: Planet Fabric", icon: Globe, desc: "Multi-Cloud Kubernetes Engine" }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeSubTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSubTab(item.id as ActiveSubTab)}
                className={`w-full p-2.5 rounded-xl border transition-all text-left flex items-start gap-3 cursor-pointer select-none
                  ${active 
                    ? "bg-[#00f0ff] border-cyan-400 text-black shadow-[0_0_15px_rgba(0,240,255,0.2)]" 
                    : "bg-transparent border-transparent text-gray-400 hover:bg-white/[0.02]"
                  }
                `}
              >
                <div className={`p-2 rounded-lg ${active ? "bg-black/15 text-black" : "bg-white/5 text-purple-400"}`}>
                  <Icon size={14} />
                </div>
                <div className="min-w-0">
                  <div className={`text-[9.5px] font-black tracking-wide ${active ? "text-black" : "text-white"}`}>
                    {item.label}
                  </div>
                  <div className={`text-[7.5px] truncate font-mono mt-0.5 ${active ? "text-black/60" : "text-gray-500"}`}>
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </Holostage>

        {/* ACTIVE COGNITIVE GRAPH SCHEMATIC MAP OVERLAY */}
        <Holostage className="p-4 flex-1 overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 text-[8.5px] font-black text-gray-500 tracking-wider">
              <span>SYSTEM PROFILE SENSORS</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="space-y-2.5">
              <ProfileGauge label="Active Swarm Threads" value={`${metrics.activeThreads} w-pools`} percent={68} />
              <ProfileGauge label="Database Response Rate" value={`${metrics.databaseLatencyMs} ms`} percent={14} color="bg-cyan-400" />
              <ProfileGauge label="Total Thread Load" value={`${metrics.cpuLoadObserved}% CPU`} percent={metrics.cpuLoadObserved} color="bg-yellow-400" />
              <ProfileGauge label="Unified Local Memory" value={`${metrics.memoryFootprintMb} MB`} percent={metrics.memoryFootprintMb / 10} color="bg-purple-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-white/5 space-y-2 font-mono text-[8px]">
            <div className="flex justify-between text-gray-500">
              <span>EVOLUTION_THRESHOLD</span>
              <span className="text-[#00f0ff]">&gt; 11% Gain</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>SANITISED_SAFETY_BOUNDS</span>
              <span className="text-emerald-400">Strict Staging</span>
            </div>
          </div>
        </Holostage>
      </div>

      {/* RIGHT SECTION: MAIN TELEMETRY WORKSPACE VIEW */}
      <div className="col-span-12 lg:col-span-9 flex flex-col gap-4">
        
        {/* STRUCTURAL ARCHITECTURE ROADMAP OVERLAY BANNER */}
        <div className="grid grid-cols-9 gap-1 bg-[#101014] border border-white/5 rounded-xl p-2 select-none text-center text-[7px] font-black tracking-wider text-gray-500">
          <div className="p-1 px-1.5 rounded bg-cyan-400/5 text-[#00f0ff] border border-cyan-400/10">USER IN</div>
          <div className="p-1">→</div>
          <div className="p-1 text-purple-400">EXECUTIVE CORE</div>
          <div className="p-1">→</div>
          <div className="p-1 text-amber-400">MISSION PLANNER</div>
          <div className="p-1">→</div>
          <div className="p-1 text-pink-400">A/B SANDBOX</div>
          <div className="p-1">→</div>
          <div className="p-1 text-emerald-400 flex items-center justify-center gap-1 bg-emerald-400/5 border border-emerald-400/10 uppercase">
            <CheckCircle2 size={8} className="text-emerald-400 animate-pulse" /> DEPLOYED CORE
          </div>
        </div>

        <AnimatePresence mode="wait">
          
          {/* PHASE 2: AUTONOMOUS INTELLIGENCE LAYER */}
          {activeSubTab === "PHASE2_INTEL" && (
            <motion.div 
              key="phase2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-12 gap-4 h-full"
            >
              {/* SUB-VIEW TAB NAVIGATION */}
              <div className="col-span-12 flex items-center justify-between border-b border-white/5 pb-2.5">
                <div className="flex gap-2">
                  <button 
                    onClick={() => setIntelSubView("SWARM_PROPOSALS")} 
                    className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all border cursor-pointer
                      ${intelSubView === "SWARM_PROPOSALS" 
                        ? "bg-purple-500/10 border-purple-500/30 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.15)]" 
                        : "bg-transparent border-transparent text-gray-400 hover:text-white"
                      }
                    `}
                  >
                    SWARM_PROPOSALS
                  </button>
                  <button 
                    onClick={() => setIntelSubView("META_AGENT_L0")} 
                    className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-wider rounded-lg transition-all border cursor-pointer
                      ${intelSubView === "META_AGENT_L0" 
                        ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300 shadow-[0_0_10px_rgba(0,240,255,0.15)]" 
                        : "bg-transparent border-transparent text-gray-400 hover:text-white"
                      }
                    `}
                  >
                    L0_META_COMPILER & VECTOR_DB
                  </button>
                </div>
                <div className="text-[7.5px] font-mono text-gray-400 uppercase flex items-center gap-1.5 font-extrabold">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  RSI Loop Status: STANDBY_ACTIVE
                </div>
              </div>

              {intelSubView === "SWARM_PROPOSALS" ? (
                <>
                  {/* Bottleneck analysis panel */}
                  <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col min-h-[300px]">
                  <div className="flex justify-between items-center mb-5">
                    <div>
                      <h3 className="text-xs font-black tracking-wider uppercase text-[#00f0ff]">Self_Observation_Engine</h3>
                      <p className="text-[8px] text-gray-500 uppercase font-mono mt-0.5">Continuous analysis of bottlenecks and weak spots</p>
                    </div>
                    <div className="text-[7.5px] font-mono text-gray-500 border border-white/5 bg-white/[0.01] px-2 py-1 rounded">
                      VER_PROFILER_2.5
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto">
                    <table className="w-full text-left font-mono text-[9px]">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-500">
                          <th className="pb-2">Subsystem Core Name</th>
                          <th className="pb-2">Vulnerability Index</th>
                          <th className="pb-2">Autonomic Suggestion</th>
                          <th className="pb-2 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {weaknesses.map((w, idx) => (
                          <tr key={idx} className="hover:bg-white/[0.01]">
                            <td className="py-2.5 text-white font-bold">{w.title}</td>
                            <td className="py-2.5 text-yellow-500 font-bold">{(w.index * 100).toFixed(0)} pts</td>
                            <td className="py-2.5 text-gray-400">{w.recommendation}</td>
                            <td className="py-2.5 text-right font-black">
                              <span className="px-1.5 py-0.5 bg-cyan-400/10 text-[#00f0ff] rounded border border-cyan-400/20 text-[7px]">
                                {w.severity}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] text-gray-500 font-mono">
                    <span>Self-validation coverage: <strong className="text-emerald-400">99.84% Verified</strong></span>
                    <span>Rollback buffer capacity: 16 slots available</span>
                  </div>
                </Holostage>

                {/* Proposals History/Ledger Left List */}
                <Holostage className="p-4 h-[256px] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-[9.5px] font-black tracking-widest text-purple-400 uppercase">
                        Optimization Proposals Log
                      </h4>
                      <span className="text-[7.5px] text-gray-500 font-mono uppercase">Evolution Gate Queued</span>
                    </div>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-3">Self-generated architectural parameter modifications</p>

                    <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
                      {proposals.length === 0 ? (
                        <div className="p-6 text-center text-gray-500 font-mono text-[8px] border border-dashed border-white/5 rounded-xl">
                          NO ACTIVE LEDGER CORES REGISTERED
                          <br />
                          Click "Propose Patch" in the sidebar to generate via Gemini.
                        </div>
                      ) : (
                        proposals.map((prop, idx) => {
                          const active = selectedProposal?.id === prop.id;
                          return (
                            <div 
                              key={prop.id} 
                              onClick={() => setSelectedProposal(prop)}
                              className={`p-2.5 border rounded-lg cursor-pointer transition-all flex items-center justify-between gap-3
                                ${active 
                                  ? "bg-purple-500/10 border-purple-500/40 text-white" 
                                  : "bg-white/[0.01] border-white/5 text-gray-400 hover:bg-white/[0.02] hover:border-white/10"
                                }
                              `}
                            >
                              <div className="min-w-0">
                                <span className="text-[9.5px] font-extrabold block truncate leading-tight">
                                  {prop.actionItem}
                                </span>
                                <span className="text-[7px] text-gray-500 font-mono block mt-1">
                                  Target: {prop.targetModule} • Expected Gain: +{(prop.expectedGain * 100).toFixed(1)}%
                                </span>
                              </div>
                              <span className={`text-[7px] font-mono font-black uppercase tracking-wider px-1.5 py-0.5 rounded border
                                ${prop.status === "DEPLOYED" ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400" :
                                  prop.status === "REJECTED" ? "bg-red-400/10 border-red-400/30 text-red-500" :
                                  prop.status === "AWAITING_APPROVAL" ? "bg-amber-400/10 border-amber-400/30 text-amber-400 animate-pulse" :
                                  prop.status === "STAGING" ? "bg-purple-400/10 border-purple-400/30 text-purple-400" :
                                  "bg-white/5 border-white/10 text-gray-400"}
                              `}>
                                {prop.status}
                              </span>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                  <div className="text-[7.5px] text-gray-500 font-mono uppercase border-t border-white/5 pt-1.5 flex justify-between items-center">
                    <span>Target Sandbox: 100% Isolated Sandbox Environment</span>
                    <span>Proposals Registered: {proposals.length}</span>
                  </div>
                </Holostage>
              </div>

              {/* Evolution Gate Staging & Verification Terminal (Right Panel) */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[572px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-purple-400 mb-1 flex items-center gap-1.5">
                      <Terminal size={14} className="text-[#00f0ff]" />
                      Self_Improvement_Coordinator
                    </h3>
                    <p className="text-[8px] text-gray-500 font-mono uppercase mb-4">
                      Policy history ledger, evolution check, sandbox testing & rollback
                    </p>

                    {selectedProposal ? (
                      <div className="space-y-4">
                        {/* Proposal card detail */}
                        <div className="bg-[#050505] border border-white/5 p-4 rounded-xl space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-[8px] font-black text-gray-500 font-mono">PROPOSAL DEFINITION</span>
                            <span className="text-[7.5px] font-mono text-gray-500">{selectedProposal.timestamp}</span>
                          </div>
                          <div>
                            <span className="text-[12px] text-white font-black block leading-tight">{selectedProposal.actionItem}</span>
                            <span className="text-[8px] font-medium font-mono text-[#00f0ff] block mt-1">{selectedProposal.targetModule}</span>
                          </div>
                          <p className="text-[9px] text-gray-400 font-medium leading-relaxed bg-white/[0.02] border border-white/5 p-2 rounded-lg pr-3">
                            "{selectedProposal.changeDescription}"
                          </p>
                          
                          {/* Basic proposal values */}
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="bg-white/[0.01] border border-white/5 p-2 rounded-lg">
                              <span className="text-[7px] text-gray-500 font-mono block">EXPECTED GAIN</span>
                              <span className="text-emerald-400 text-xs font-black">+{(selectedProposal.expectedGain * 100).toFixed(1)}%</span>
                            </div>
                            <div className="bg-white/[0.01] border border-white/5 p-2 rounded-lg">
                              <span className="text-[7px] text-gray-500 font-mono block">RISK INDEX</span>
                              <span className={`text-xs font-black ${selectedProposal.risk > 0.3 ? "text-red-400" : "text-purple-400"}`}>
                                {(selectedProposal.risk * 100).toFixed(0)}%
                              </span>
                            </div>
                            <div className="bg-white/[0.01] border border-white/5 p-2 rounded-lg">
                              <span className="text-[7px] text-gray-500 font-mono block">CONFIDENCE</span>
                              <span className="text-white text-xs font-bold">{((selectedProposal.confidence || 0.95)*100).toFixed(0)}%</span>
                            </div>
                          </div>
                        </div>

                        {/* STEP 1: Evolution Safety Gate Evaluation */}
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                              <span className="text-[9px] font-black text-white uppercase tracking-wider">EvolutionGate Check</span>
                            </div>
                            <span className="text-[7.5px] font-mono text-gray-500">L7 Policy Framework</span>
                          </div>
                          <p className="text-[8.5px] text-gray-400 leading-tight">
                            Evaluates the patch against automated CCPA compliance, system noise limits, and absolute gains metric limits (Gain &gt; 11% / Risk &lt; 32%).
                          </p>
                          <div className="flex gap-2.5 items-center">
                            <button
                              onClick={() => handleExecuteGate(selectedProposal.id)}
                              disabled={selectedProposal.status !== "PROPOSED" || testingGateId === selectedProposal.id}
                              className={`px-3 py-1.5 rounded-lg font-black text-[8px] uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5
                                ${selectedProposal.status === "PROPOSED" 
                                  ? "bg-[#00f0ff] hover:bg-cyan-400 text-black shadow-[0_0_10px_rgba(0,240,255,0.15)]" 
                                  : "bg-white/5 border border-white/5 text-gray-500 cursor-not-allowed"
                                }
                              `}
                            >
                              {testingGateId === selectedProposal.id ? "Evaluating policies..." : "Run safety gate inspection"}
                            </button>
                            <span className="text-[8px] font-mono text-gray-500 flex items-center gap-1">
                              Status: 
                              <strong className={`uppercase ${selectedProposal.status !== "PROPOSED" ? "text-emerald-400" : "text-yellow-400"}`}>
                                {selectedProposal.status === "PROPOSED" ? "Pending Inspection" : "Gate Validation Met: OK"}
                              </strong>
                            </span>
                          </div>
                        </div>

                        {/* STEP 2: Containerized Sandbox Profiling */}
                        {selectedProposal.status !== "PROPOSED" && selectedProposal.status !== "REJECTED" && (
                          <div className="p-4 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                                <span className="text-[9px] font-black text-white uppercase tracking-wider">Staging Container Sandbox Run</span>
                              </div>
                              <span className="text-[7.5px] font-mono text-gray-500">Controlled Staging</span>
                            </div>
                            <p className="text-[8.5px] text-gray-400 leading-tight">
                              Initializes a temporary, containerized application context replication to execute side-by-side A/B simulation loops, checking metric changes.
                            </p>
                            
                            {selectedProposal.metricsDelta ? (
                              <div className="bg-[#050505] p-3 border border-white/5 rounded-lg space-y-2 text-[8px] font-mono text-gray-400">
                                <div className="flex justify-between border-b border-white/5 pb-1">
                                  <span>SIMULATED LATENCY COMPACTION (A/B Test):</span>
                                  <span className="text-emerald-400 font-bold">{selectedProposal.metricsDelta.latencyControlMs}ms (Control) → {selectedProposal.metricsDelta.latencyTreatmentMs}ms (Treated)</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-1">
                                  <span>EFFECTIVE LATENCY REDUCTION:</span>
                                  <span className="text-emerald-400 font-black">{selectedProposal.metricsDelta.latencyDeltaPercentage}% compaction</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-1">
                                  <span>PROJECTED CACHE VOLATILE MEM REDUCTION:</span>
                                  <span className="text-cyan-400">-{selectedProposal.metricsDelta.memoryReductionMb} MB reclaimed</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>A/B CONVERGENCE SCORING INDEX:</span>
                                  <span className="text-purple-400 font-extrabold">{selectedProposal.metricsDelta.abTestScore * 100}% Stability Delta</span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex gap-2.5 items-center">
                                <button
                                  onClick={() => handleExecuteSandbox(selectedProposal.id)}
                                  disabled={selectedProposal.status !== "STAGING" || testingSandboxId === selectedProposal.id}
                                  className={`px-3 py-1.5 rounded-lg font-black text-[8px] uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5
                                    ${selectedProposal.status === "STAGING" 
                                      ? "bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.2)]" 
                                      : "bg-white/5 border border-white/5 text-gray-500 cursor-not-allowed"
                                    }
                                  `}
                                >
                                  {testingSandboxId === selectedProposal.id ? "Analyzing sandbox metrics..." : "Initialize staging simulation loop"}
                                </button>
                                <span className="text-[8px] font-mono text-gray-500">
                                  Simulates live network workloads
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* STEP 3: Critical Human-in-The-Loop Approval & Rollback Release */}
                        {selectedProposal.status === "AWAITING_APPROVAL" && (
                          <div className="p-4 bg-gradient-to-r from-purple-950/20 to-cyan-950/20 border border-purple-500/30 rounded-xl space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-[9px] font-black text-amber-400 flex items-center gap-1.5 uppercase">
                                <ShieldAlert size={12} className="animate-pulse" />
                                Critical human approval layer
                              </span>
                              <span className="text-[7.5px] font-mono text-gray-500">SIGN-OFF REQUESTED</span>
                            </div>
                            <p className="text-[8.5px] text-gray-300 leading-tight">
                              Sandbox metrics delta verifies positive system optimization. Direct human authorization is required to pull and deploy parameters into production containers safely.
                            </p>
                            <div className="flex gap-2 font-mono">
                              <button
                                onClick={() => handleAuthorizeProposal(selectedProposal.id, true)}
                                className="px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white text-[8.5px] tracking-wider font-extrabold uppercase rounded-lg shadow-[0_0_10px_rgba(16,185,129,0.2)] transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <Check size={11} strokeWidth={3} />
                                Authorize & Deploy Path
                              </button>
                              <button
                                onClick={() => handleAuthorizeProposal(selectedProposal.id, false)}
                                className="px-3.5 py-2 bg-white/5 hover:bg-red-500/10 text-gray-300 hover:text-red-400 text-[8.5px] tracking-wider font-extrabold uppercase rounded-lg border border-white/5 hover:border-red-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                              >
                                <X size={11} strokeWidth={3} />
                                Dismiss Proposal
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Deployed states / Rollback triggers */}
                        {selectedProposal.status === "DEPLOYED" && (
                          <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl flex justify-between items-center">
                            <div>
                              <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block">POLICY ACTIVE IN PROD</span>
                              <span className="text-[8px] text-gray-500 block font-mono mt-0.5">Continuous runtime optimization running compliant.</span>
                            </div>
                            <button
                              onClick={() => handleRollback(selectedProposal.id)}
                              className="px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 font-extrabold text-[8px] uppercase rounded-lg border border-red-500/20 transition-all cursor-pointer"
                            >
                              Emergency Rollback
                            </button>
                          </div>
                        )}
                        {selectedProposal.status === "REJECTED" && (
                          <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-xl">
                            <span className="text-[9px] font-black text-red-500 uppercase tracking-widest block">PROPOSAL DISCARDED</span>
                            <span className="text-[8px] text-gray-500 block font-mono mt-0.5">Parameters flagged incompatible with sandbox policy guidelines.</span>
                          </div>
                        )}

                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-white/5 rounded-2xl h-[280px]">
                        <Sliders size={24} className="text-purple-500/40 mb-3 animate-pulse" />
                        <span className="text-[8.5px] text-gray-400 uppercase font-mono leading-relaxed">
                          No proposal active. 
                          <br />
                          Use "Propose Patch" control core parameters in left console to generate patch.
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/5 text-center font-mono text-[8.5px] text-gray-500 uppercase">
                    Continuous Autonomic Audit Active
                  </div>
                </Holostage>
              </div>
                </>
              ) : (
                <div className="col-span-12 grid grid-cols-12 gap-4">
                  
                  {/* LEFT: L0 System Prompt Controller */}
                  <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                    <Holostage className="p-5 flex-1 flex flex-col min-h-[500px] justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <div>
                            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">
                              L0_Prompt_Optimizer
                            </h3>
                            <p className="text-[8px] text-gray-500 font-mono uppercase mt-0.5">
                              Modify system instructions or run self-iterative mutations (RSI)
                            </p>
                          </div>
                          <span className="text-[7.5px] font-mono text-gray-500 uppercase px-2 py-0.5 border border-white/5 bg-white/[0.01] rounded font-bold">
                            Core_L0_Optimiser
                          </span>
                        </div>

                        {/* Prompt Selector Buttons */}
                        <div className="grid grid-cols-4 gap-1.5 mb-4">
                          {["L7_DECOMPOSER", "C_X_EXECUTOR", "OSINT_RETRIEVER", "FORMAL_VERIFIER"].map((role) => (
                            <button
                              key={role}
                              onClick={() => setSelectedPromptRole(role)}
                              className={`p-2 text-[8px] font-mono font-bold uppercase border rounded transition-all text-center cursor-pointer truncate
                                ${selectedPromptRole === role
                                  ? "bg-[#00f0ff]/10 border-[#00f0ff]/40 text-cyan-300"
                                  : "bg-white/[0.01] border-white/5 text-gray-400 hover:bg-white/[0.02] hover:border-white/10"
                                }
                              `}
                            >
                              {role.replace("_", " ")}
                            </button>
                          ))}
                        </div>

                        {/* Interactive prompt description and stats */}
                        <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-xl text-[8.5px] text-gray-400 mb-4 space-y-1.5">
                          <div>
                            <span className="text-white font-black">Role Description:</span>{" "}
                            {selectedPromptRole === "L7_DECOMPOSER" && "Autonomous planning parser, causal dependency DAG resolver, Monte Carlo Tree Search driver."}
                            {selectedPromptRole === "C_X_EXECUTOR" && "Operational TypeScript / Web / SQL synthesizer, ensuring strict type-safety and sanitised schemas."}
                            {selectedPromptRole === "OSINT_RETRIEVER" && "Tavily web investigator, telemetry scraper, formatting context builder."}
                            {selectedPromptRole === "FORMAL_VERIFIER" && "Zero-trust compliance guard, safety containment auditor, security risk analysis critic."}
                          </div>
                          <div className="flex gap-4 font-mono text-[7px] text-gray-500 mt-1">
                            <span>Tokens: ~{editedPrompt ? Math.round(editedPrompt.length / 4) : 0}</span>
                            <span>State: Cached & Active</span>
                          </div>
                        </div>

                        {/* Main Prompt Textarea */}
                        <div className="space-y-1.5">
                          <label className="text-[7.5px] font-black tracking-widest text-gray-500 font-mono uppercase block font-bold">System Instructions Editor</label>
                          <textarea
                            value={editedPrompt}
                            onChange={(e) => setEditedPrompt(e.target.value)}
                            className="w-full h-[250px] bg-[#050505] border border-white/10 rounded-xl p-3 font-mono text-[9px] text-white leading-relaxed focus:border-cyan-400 focus:outline-[#00f0ff] transition-all scrollbar-thin"
                          />
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/5 flex flex-col md:flex-row gap-2">
                        <button
                          onClick={handleDeployPromptManually}
                          disabled={loading || rsiRunning}
                          className="flex-1 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-500 hover:from-cyan-500 hover:to-blue-400 text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(0,240,255,0.15)] disabled:opacity-40 font-bold"
                        >
                          <CheckCircle2 size={12} />
                          Deploy Active Instructions
                        </button>
                        <button
                          onClick={handleTriggerRSIEvolution}
                          disabled={loading || rsiRunning}
                          className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_12px_rgba(168,85,247,0.15)] disabled:opacity-40 font-bold"
                        >
                          <RefreshCw size={12} className={rsiRunning ? "animate-spin" : ""} />
                          {rsiRunning ? "Mutating System..." : "Recursive Mutation Run (RSI)"}
                        </button>
                      </div>
                    </Holostage>
                  </div>

                  {/* RIGHT: Pinecone Vector Database Mapping */}
                  <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                    <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[500px]">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <div>
                            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">
                              Pinecone_Vector_Cache_Explorer
                            </h3>
                            <p className="text-[8px] text-gray-500 font-mono uppercase mt-0.5">
                              Geometric projection of high-dimensional semantic memory clusters
                            </p>
                          </div>
                          <span className={`text-[7px] font-mono font-black uppercase px-2 py-0.5 rounded border font-bold
                            ${pineconeStatus?.configured 
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                              : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                            }
                          `}>
                            {pineconeStatus?.engineType || "Simulated Local DB"}
                          </span>
                        </div>

                        {/* Pinecone connection details */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div className="bg-[#050505] border border-white/5 p-2 rounded-lg text-[8px] font-mono">
                            <span className="text-gray-500 block">INDEX_HOST:</span>
                            <span className="text-white truncate block">{pineconeStatus?.indexHost || "Simulated Memory Fallback"}</span>
                          </div>
                          <div className="bg-[#050505] border border-white/5 p-2 rounded-lg text-[8px] font-mono">
                            <span className="text-gray-500 block">DIMENSION:</span>
                            <span className="text-white block">768-D (Text-Embedding-004)</span>
                          </div>
                        </div>

                        {/* Connection Warning if not configured */}
                        {!pineconeStatus?.configured && (
                          <div className="p-3 border border-amber-500/20 bg-amber-500/5 bg-opacity-10 rounded-xl mb-3 text-[8px] leading-relaxed text-amber-300">
                            <strong>Interactive Sandbox Notice:</strong> No real Pinecone credentials discovered in application environment variables. Currently gracefully defaulting to the Local Cosine-Similarity simulated database cluster. Supply <code>PINECONE_API_KEY</code> and <code>PINECONE_INDEX_HOST</code> to configure direct connectivity.
                          </div>
                        )}

                        {/* Glow SVG Scatter Projection Grid */}
                        <div className="bg-black/40 border border-white/5 rounded-xl p-3 relative select-none">
                          <div className="absolute top-2 right-2 text-[7px] font-mono text-gray-600 font-bold">PROJECTION: t-SNE 2D PLANE</div>
                          <div className="aspect-square w-full max-h-[170px] flex items-center justify-center relative">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                              {/* Draw grid lines */}
                              <line x1="10" y1="50" x2="90" y2="50" stroke="white" strokeWidth="0.05" strokeDasharray="1,1" strokeOpacity="0.2" />
                              <line x1="50" y1="10" x2="50" y2="90" stroke="white" strokeWidth="0.05" strokeDasharray="1,1" strokeOpacity="0.2" />
                              
                              {/* Draw vector rings */}
                              <circle cx="50" cy="50" r="30" fill="none" stroke="cyan" strokeWidth="0.1" strokeDasharray="2,2" strokeOpacity="0.2" />
                              <circle cx="50" cy="50" r="15" fill="none" stroke="purple" strokeWidth="0.1" strokeDasharray="2,2" strokeOpacity="0.15" />

                              {/* Central Origin Anchor representing Executive Core */}
                              <circle cx="50" cy="50" r="1.5" fill="#00f0ff" />
                              
                              {/* Plot active semantic vectors */}
                              {pineconeNodes.map((node) => {
                                // Translate -50,50 coords to SVG 10,90 viewport box
                                const svgX = 50 + (node.x || 0) * 0.7;
                                const svgY = 50 - (node.y || 0) * 0.7;
                                const isSelected = selectedNode?.id === node.id;
                                return (
                                  <g key={node.id} className="cursor-pointer group" onClick={() => setSelectedNode(node)}>
                                    {/* connection line to origin */}
                                    <line x1="50" y1="50" x2={svgX} y2={svgY} stroke={isSelected ? "cyan" : "purple"} strokeWidth="0.15" strokeOpacity={isSelected ? 0.6 : 0.2} />
                                    {/* outer pulsing halo */}
                                    <circle cx={svgX} cy={svgY} r={isSelected ? 3.5 : 2} fill="none" stroke={isSelected ? "cyan" : "purple"} strokeWidth="0.5" className={isSelected ? "animate-ping animate-duration-1000" : ""} opacity={isSelected ? 0.8 : 0.4} />
                                    {/* node core point */}
                                    <circle cx={svgX} cy={svgY} r={1.5} fill={isSelected ? "#00f0ff" : "#d8b4fe"} className="transition-all duration-300" />
                                  </g>
                                );
                              })}
                            </svg>
                          </div>
                        </div>

                        {/* Selected vector node details card */}
                        {selectedNode ? (
                          <div className="mt-3 bg-[#050505] border border-white/5 p-3 rounded-lg space-y-2 text-[8px] font-mono">
                            <div className="flex justify-between text-white border-b border-white/5 pb-1 font-bold">
                              <span>Selected Vector node:</span>
                              <span className="text-[#00f0ff] uppercase">{selectedNode.id}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-1.5 text-[7.5px] text-gray-400">
                              <div>Namespace: <strong className="text-white">{selectedNode.namespace}</strong></div>
                              <div>Similarity Match: <strong className="text-[#00f0ff]">{selectedNode.metadata?.relevance || "Cosine Optimized"}</strong></div>
                            </div>
                            <p className="text-[7.5px] text-gray-500 leading-tight">
                              <strong>METADATA_TOPIC:</strong> "{selectedNode.metadata?.topic || "Autonomous system context slice"}"
                            </p>
                          </div>
                        ) : (
                          <div className="mt-3 text-center p-3 border border-dashed border-white/5 rounded-lg text-gray-500 font-mono text-[7.5px]">
                            Click on any node in the vector space projection grid to inspect semantic metadata.
                          </div>
                        )}
                      </div>

                      <div className="text-[7.5px] text-gray-500 font-mono text-center uppercase border-t border-white/5 pt-1.5 mt-2">
                        Cosine Similarity Algorithm is calculated across all 768 dimensions
                      </div>
                    </Holostage>
                  </div>

                </div>
              )}
            </motion.div>
          )}

          {/* PHASE 3: DIGITAL TWIN EXECUTIVE */}
          {activeSubTab === "PHASE3_TWIN" && (
            <motion.div 
              key="phase3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-12 gap-4 h-full"
            >
              {/* Strategic Goals Panel */}
              <div className="col-span-12 xl:col-span-8 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 min-h-[300px] flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-[#00f0ff] mb-1">
                      Executive_Twin_Goal_Engine
                    </h3>
                    <p className="text-[8px] text-gray-500 font-mono uppercase mb-5">Hierarchical evaluation of objectives and strategies</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
                      {twinState?.goals.map((goal: any, idx: number) => (
                        <div key={idx} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl flex flex-col justify-between h-[100px]">
                          <div>
                            <span className="text-[9px] font-black text-[#00f0ff] uppercase tracking-wider block">Goal Model</span>
                            <span className="text-[10px] text-gray-300 font-medium block mt-1 leading-tight">{goal.title}</span>
                          </div>
                          <div className="flex justify-between items-center text-[8.5px] font-mono mt-3">
                            <span className="text-emerald-400 font-black">{goal.status}</span>
                            <span className="text-white font-bold">{goal.progress}%</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-[9px] font-black tracking-wider text-purple-400 uppercase mb-3">Constraints & Rules Matrix</h4>
                    <div className="space-y-2">
                      {twinState?.constraints.map((c: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center bg-white/[0.01] border border-white/5 p-2 rounded-lg font-mono text-[8.5px]">
                          <span className="text-gray-400 font-bold">{c.name}</span>
                          <span className="text-[#00f0ff] font-extrabold">{c.actual}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[8px] color-gray-500 font-mono">
                    <span>Active Decision-Authority Clearance: LEVEL_7</span>
                    <span>Resources Allocated: vCPU: 42.5% | Thread Limit: 16</span>
                  </div>
                </Holostage>

                {/* Mission team launcher form */}
                <Holostage className="p-4 h-[180px] flex flex-col justify-between">
                  <div>
                    <h4 className="text-[9.5px] font-black tracking-widest text-[#00f0ff] uppercase mb-3">
                      Autonomous_Mission_Planner
                    </h4>
                    <form onSubmit={handleLaunchMission} className="flex gap-3">
                      <input 
                        type="text" 
                        placeholder="Define mission objectives (e.g., Evacuate congested APAC nodes)"
                        value={newMission.name}
                        onChange={(e) => setNewMission({ ...newMission, name: e.target.value })}
                        className="flex-1 bg-black/60 border border-white/10 rounded-xl px-4 py-2 text-[10px] text-white focus:outline-none focus:border-[#00f0ff] font-mono"
                      />
                      <select 
                        value={newMission.priority}
                        onChange={(e) => setNewMission({ ...newMission, priority: e.target.value })}
                        className="bg-black/60 border border-white/10 rounded-xl px-3 text-[10px] text-white font-black"
                      >
                        <option value="CRITICAL">Urgent</option>
                        <option value="HIGH">High</option>
                        <option value="MEDIUM">Medium</option>
                      </select>
                      <button 
                        type="submit" 
                        disabled={launchingMission}
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-black hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] text-[10px] tracking-wider uppercase rounded-xl transition-all cursor-pointer"
                      >
                        Launch S-Team
                      </button>
                    </form>
                  </div>
                  <div className="text-[7.5px] text-gray-500 font-mono uppercase mt-2">
                    Missions automatically spawn temporary sandbox agent cohorts (Cognitive Broker, Sovereign Custodian).
                  </div>
                </Holostage>
              </div>

              {/* Threat alignment risk metric */}
              <div className="col-span-12 xl:col-span-4 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[496px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-[#00f0ff] mb-2">
                      Twin_Risk_Scanner
                    </h3>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-6">Threat score index multi-variable assessment</p>

                    <div className="h-[220px] w-full flex items-center justify-center">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={threatRadarData}>
                          <PolarGrid stroke="#333" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: "#666", fontSize: 8 }} />
                          <PolarRadiusAxis hide />
                          <Radar name="Risk Coverage" dataKey="A" stroke="#00f0ff" fill="#00f0ff" fillOpacity={0.15} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-3 mt-6">
                      <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <ShieldAlert size={14} className="text-[#00f0ff]" />
                          <span className="text-[10px] font-black text-gray-300">Overall Hazard Matrix</span>
                        </div>
                        <span className="text-emerald-400 font-black text-xs">{(twinState?.riskProfile.overallScore * 100).toFixed(1)}% Safe</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center font-mono text-[8px] text-gray-600 tracking-wider">
                    DECS_LEDGER_MUTEX_VERIFIED
                  </div>
                </Holostage>
              </div>
            </motion.div>
          )}

          {/* PHASE 4: SIMULATION UNIVERSE */}
          {activeSubTab === "PHASE4_SIMUL" && (
            <motion.div 
              key="phase4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-12 gap-4 h-full"
            >
              {/* Scenario parameters sliders */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[350px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase mb-1">
                      Simulation_Universe_Core
                    </h3>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-5">Predicting outcomes before committing tactical adjustments</p>

                    <div className="space-y-4">
                      <div>
                        <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider block mb-2">Scenario profile template</label>
                        <select 
                          value={simScenario}
                          onChange={(e) => setSimScenario(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 p-3 text-[10px] text-white rounded-xl font-bold focus:border-[#00f0ff]"
                        >
                          <option value="Solar Flare Inosphere Induction Grid Spike">Solar Flare Ionosphere Induction Grid Spike</option>
                          <option value="Deep State Layer 7 Cyber Attack Swarm">Deep State Layer 7 Cyber Attack Swarm</option>
                          <option value="Sudden APAC Regional Router Disconnect">Sudden APAC Regional Router Disconnect</option>
                          <option value="Episodic Cache Overflow Avalanche">Episodic Cache Overflow Avalanche</option>
                        </select>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Disruption Intensity Coefficient</label>
                          <span className="text-[#00f0ff] font-bold text-xs">{simIntensity.toFixed(1)}x</span>
                        </div>
                        <input 
                          type="range"
                          min="0.5"
                          max="5.0"
                          step="0.1"
                          value={simIntensity}
                          onChange={(e) => setSimIntensity(parseFloat(e.target.value))}
                          className="w-full h-1 bg-white/15 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleExecuteSimulation}
                    disabled={simulating}
                    className="w-full py-3 bg-[#00f0ff] text-black hover:bg-cyan-400 font-extrabold text-[10px] tracking-widest uppercase rounded-xl mt-6 shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {simulating ? (
                      <>
                        <RefreshCw size={12} className="animate-spin" />
                        RUNNING_MONTE_CARLO_TRIALS...
                      </>
                    ) : (
                      <>
                        <Play size={12} fill="currentColor" />
                        INITIALIZE_DECISION_SIMULATOR
                      </>
                    )}
                  </button>
                </Holostage>
              </div>

              {/* Simulation outcomes chart and counterfactual predictions */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[350px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase mb-1">
                      Decision_Forecast_Engine
                    </h3>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-4">Monte Carlo trial projections and stability curves</p>

                    {simResult ? (
                      <div className="space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-2">
                          <span className="text-gray-400">MEAN_PROJECTED_STABILITY:</span>
                          <span className="text-emerald-400 font-black">{(simResult.meanProjectedStability * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-2">
                          <span className="text-gray-400">BOUNDS_CONFIDENCE_INTERVAL:</span>
                          <span className="text-purple-400 font-bold">
                            {(simResult.confidenceInterval.lowerBound * 100).toFixed(1)}% - {(simResult.confidenceInterval.upperBound * 100).toFixed(1)}%
                          </span>
                        </div>

                        <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 mt-4">Counterfactual Strategies Analyzed:</h4>
                        <div className="space-y-2">
                          {simResult.counterfactuals.map((cf: any, idx: number) => (
                            <div key={idx} className="p-2.5 bg-white/[0.01] border border-white/5 rounded-xl flex justify-between items-center font-mono text-[9px]">
                              <span className="text-white font-medium">{cf.strategy}</span>
                              <span className={`font-black ${cf.recommended ? "text-[#00f0ff]" : "text-gray-500"}`}>
                                {(cf.projectedStability * 100).toFixed(1)}% {cf.recommended ? "✔ Rec" : ""}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-white/5 rounded-2xl h-[200px]">
                        <Sliders size={24} className="text-purple-500/40 mb-3 animate-pulse" />
                        <span className="text-[8px] text-gray-500 uppercase font-mono">Select a scenario and hit compile to simulate outcomes.</span>
                      </div>
                    )}
                  </div>

                  <div className="text-[7px] text-gray-500 font-mono text-center uppercase">
                    Solver computes 40 stochastically offset iterations in realtime
                  </div>
                </Holostage>
              </div>
            </motion.div>
          )}

          {/* PHASE 5: RESEARCH FACTORY */}
          {activeSubTab === "PHASE5_RESEARCH" && (
            <motion.div 
              key="phase5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-12 gap-4 h-full"
            >
              {/* Hypothesis panel and knowledge gap checklists */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[350px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-[#00f0ff] mb-1">
                      Autonomous_Research_Factory
                    </h3>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-5">Continuous academic gap identification and reasoning</p>

                    <h4 className="text-[9px] font-black text-purple-400 uppercase tracking-wider mb-2">Identified Knowledge Gaps</h4>
                    <div className="space-y-1.5 mb-5">
                      {researchState?.activeGaps.map((gap: any, idx: number) => (
                        <div key={idx} className="flex justify-between items-center p-2 bg-white/[0.01] border border-white/5 rounded-lg text-[9px] font-mono">
                          <span className="text-gray-300 font-medium">{gap.title}</span>
                          <span className={`font-black ${gap.status === "SOLVED" ? "text-emerald-400" : "text-yellow-400 animate-pulse"}`}>
                            {gap.status}
                          </span>
                        </div>
                      ))}
                    </div>

                    <h4 className="text-[9px] font-black text-[#00f0ff] uppercase tracking-wider mb-2">Formulated Hypotheses</h4>
                    <div className="space-y-2">
                      {researchState?.activeHypotheses.map((h: any, idx: number) => (
                        <div key={idx} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                          <span className="text-[10px] text-white font-bold block">{h.title}</span>
                          <span className="text-[8px] text-gray-400 block mt-1 font-mono leading-tight">{h.details}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleTriggerScholarFactory}
                    disabled={generatingPaper}
                    className="w-full py-3 bg-[#00f0ff] hover:bg-cyan-400 text-black text-[10px] tracking-widest font-extrabold uppercase rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {generatingPaper ? (
                      <>
                        <RefreshCw size={12} className="animate-spin" />
                        CONDUCTING_EXPERIMENTS_&_WRITING...
                      </>
                    ) : (
                      <>
                        <BookOpen size={12} />
                        TRIGGER_RESEARCH_CYCLE
                      </>
                    )}
                  </button>
                </Holostage>
              </div>

              {/* Published scholastic literature reports */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[350px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase mb-1">
                      Scholastic_Literature_Leads
                    </h3>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-4">Automatically compiling academic papers of research findings</p>

                    <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
                      {researchState?.publishedReports.length === 0 ? (
                        <div className="p-6 text-center text-gray-500 font-mono text-[8px] border border-dashed border-white/5 rounded-2xl">
                          NO ACADEMIC DISCOVERIES PUBLISHED YET
                          <br />
                          Conduct experiments to seed the content register.
                        </div>
                      ) : (
                        researchState?.publishedReports.map((report: any, idx: number) => (
                          <div key={idx} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] text-[#00f0ff] font-bold tracking-wide">{report.title}</span>
                              <span className="text-[7px] text-gray-500 font-mono uppercase">{report.creator}</span>
                            </div>
                            <span className="text-[8px] text-gray-400 font-mono leading-tight block line-clamp-2">
                              {report.abstract || "Scientific finding generated dynamically using LLM logic."}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="text-[7.5px] text-gray-500 font-mono text-center uppercase">
                    Published reports sync into the cognitive memory library
                  </div>
                </Holostage>
              </div>
            </motion.div>
          )}

          {/* PHASE 6: PLANET-SCALE DISTRIBUTED INTELLIGENCE FABRIC */}
          {activeSubTab === "PHASE6_FABRIC" && (
            <motion.div 
              key="phase6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-12 gap-4 h-full"
            >
              {/* Multi cloud region nodes list mapping */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 min-h-[350px] flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-black tracking-widest uppercase text-[#00f0ff] mb-1">
                      Multi-Cloud_Fabric_Consensus
                    </h3>
                    <p className="text-[8px] text-gray-500 uppercase font-mono mb-5">Topological nodes monitoring globally distributed systems</p>

                    <div className="space-y-3">
                      {fabricState?.clusters.map((c: any, idx: number) => (
                        <div key={idx} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
                              <Server size={14} />
                            </div>
                            <div>
                              <span className="text-[9.5px] font-bold text-white block">{c.cloud}</span>
                              <span className="text-[7.5px] text-gray-500 font-mono block uppercase">{c.region} • {c.nodes} active compute nodes</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-emerald-400 font-black tracking-widest font-mono block">{c.health.toFixed(1)}%</span>
                            <span className="text-[7px] text-gray-500 font-mono uppercase block mt-0.5">{c.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-center justify-between font-mono text-[9px] mt-4">
                    <span className="text-gray-400">Active Consensus Quorum Protocol:</span>
                    <span className="text-[#00f0ff] font-extrabold">{fabricState?.activeQuorumConsensus || "RAFT-MULTIPHASIC-V2"}</span>
                  </div>
                </Holostage>
              </div>

              {/* Kubernetes deployment YAML manifest files */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 min-h-[350px] flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <div>
                        <h3 className="text-xs font-black tracking-widest text-purple-400 uppercase">
                          K8S_Production_Architecture_Blueprint
                        </h3>
                        <p className="text-[8px] text-gray-500 uppercase font-mono mt-0.5">Manifest deployment configuration specifications</p>
                      </div>
                      <div className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[7px] font-mono rounded">
                        KUBERNETES_YAML
                      </div>
                    </div>

                    <div className="bg-[#050505] border border-white/5 p-4 rounded-xl max-h-[240px] overflow-y-auto font-mono text-[8px] text-gray-300 select-all leading-relaxed whitespace-pre scrollbar-thin">
                      {fabricState?.yaml || "# Generating cluster blueprints..."}
                    </div>
                  </div>

                  <div className="text-[7px] text-gray-500 font-mono text-center uppercase">
                    Configured for high availability multi-region replicas with automatic health checks
                  </div>
                </Holostage>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

    </div>
  );
}

function ProfileGauge({ label, value, percent, color = "bg-[#00f0ff]" }: { label: string, value: string, percent: number, color?: string }) {
  const capped = Math.max(2, Math.min(100, percent));
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center text-[8px] font-mono uppercase">
        <span className="text-gray-500 font-semibold">{label}</span>
        <span className="text-white font-black">{value}</span>
      </div>
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div style={{ width: `${capped}%` }} className={`h-full ${color} rounded-full`} />
      </div>
    </div>
  );
}
