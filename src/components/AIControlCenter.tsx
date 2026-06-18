import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Brain,
  Cpu,
  Code,
  Zap,
  ShieldAlert,
  Terminal,
  Binary,
  GitBranch,
  Workflow,
  Activity,
  ChevronRight,
  Database,
  Lock,
} from "lucide-react";
import { orchestrator, ReasoningStep } from "../lib/orchestrator";

export const AIControlCenter: React.FC = () => {
  const [reasoning, setReasoning] = useState<ReasoningStep[]>([]);
  const [activeTab, setActiveTab] = useState<
    "evolution" | "topology" | "security" | "ascension" | "kinetic"
  >("evolution");
  const [systemState, setSystemState] = useState<{
    status: string;
    tripleLock: boolean;
    token: string | null;
    isWebConnected: boolean;
    isGodMode?: boolean;
    gpuMetrics: any;
  }>({
    status: "SANDBOX",
    tripleLock: false,
    token: null,
    isWebConnected: true,
    isGodMode: false,
    gpuMetrics: { tflops: 0, throughput: 0, stability: 1 },
  });

  useEffect(() => {
    const unsubTrace = orchestrator.subscribeTrace(setReasoning);
    const unsubState = orchestrator.subscribeState(setSystemState);
    return () => {
      unsubTrace();
      unsubState();
    };
  }, []);

  const EVOLUTION_LOG = [
    {
      id: "1",
      component: "HGVA_SYNAPSE",
      change: "Optimized vector retrieval latency by 14%",
      safety: "VERIFIED",
    },
    {
      id: "2",
      component: "META_PLANNER_CORE",
      change: "Integrated ToT lookahead branching",
      safety: "VERIFIED",
    },
    {
      id: "3",
      component: "NEURO_SYMBOLIC_BRIDGE",
      change: "Hallucination suppression logic updated",
      safety: "SECURE",
    },
    {
      id: "4",
      component: "ROLA_DISTRIBUTOR",
      change: "Global recursive loop stabilized",
      safety: "STABLE",
    },
  ];

  const KINETIC_CONTROLS = [
    { sector: "ENERGY", action: "GRID_STABILIZE", type: "BALANCING" },
    { sector: "WATER", action: "FLOW_OPTIMIZE", type: "DISTRIBUTION" },
    { sector: "TRANSPORT", action: "SYNC_FLUX", type: "V2X" },
    { sector: "HEALTH", action: "RESOURCE_ROUTE", type: "LOGISTICS" },
  ];

  return (
    <div className="flex flex-col h-full gap-4 p-6 bg-gradient-to-br from-black to-[#050510] overflow-hidden">
      {/* Header: AI Status */}
      <div className="flex justify-between items-end mb-4 px-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
              <Brain size={24} className="text-purple-400" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-[0.3em] text-white uppercase italic">
                Cognitive_Control_Center{" "}
                <span className="text-red-500 text-xs ml-2 border border-red-500/30 px-2 py-0.5 rounded shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                  [SANDBOXED]
                </span>
              </h1>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                <span className="text-[10px] font-mono font-black text-emerald-400 uppercase tracking-widest tracking-tighter">
                  RECURSIVE_INTEGRITY_STABLE
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest leading-none">
              GPU_TENSOR_CLUSTER
            </span>
            <span className="text-[14px] font-mono font-black text-[#00f0ff] uppercase leading-none mt-1">
              {systemState.gpuMetrics.tflops.toFixed(1)} EXAFLOPs
            </span>
          </div>
          <div className="h-8 w-[1px] bg-white/10" />
          <div className="flex flex-col items-end text-purple-400">
            <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest leading-none">
              NEURAL_THROUGHPUT
            </span>
            <span className="text-[14px] font-mono font-black uppercase leading-none mt-1">
              {systemState.gpuMetrics.throughput.toFixed(1)} T/S
            </span>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="flex flex-wrap gap-1 bg-white/5 p-1 rounded-2xl border border-white/5 w-fit">
        {["evolution", "topology", "security", "kinetic", "ascension"].map(
          (tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${activeTab === tab ? "bg-purple-500 text-black shadow-[0_0_20px_rgba(168,85,247,0.3)]" : "text-gray-500 hover:text-white"}`}
            >
              {tab === "ascension" && systemState.status === "ACTIVE"
                ? "omega_active"
                : tab}
            </button>
          ),
        )}
      </div>

      {/* Tab Content */}
      <div className="flex-1 grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Left Panel: Cognitive Trace (Real-time Reasoning) */}
        <div className="col-span-12 xl:col-span-3 flex flex-col gap-4 overflow-hidden">
          <div className="panel-container flex-1 bg-white/[0.02] border border-white/5 rounded-3xl p-6 flex flex-col gap-4 overflow-hidden">
            <div className="flex justify-between items-center bg-white/[0.03] p-4 rounded-2xl border border-white/5">
              <h3 className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
                <Activity size={14} /> Cognitive_Trace
              </h3>
              <span className="text-[9px] font-mono text-gray-600">L7_o1</span>
            </div>

            {systemState.token && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex flex-col gap-1">
                <span className="text-[7px] font-black text-emerald-400 uppercase tracking-widest">
                  Sovereignty_Token
                </span>
                <span className="text-[10px] font-mono font-black text-white">
                  {systemState.token}
                </span>
              </div>
            )}

            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2">
              <AnimatePresence mode="popLayout">
                {reasoning.map((step) => (
                  <motion.div
                    key={step.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`p-4 bg-black/40 border border-white/5 rounded-2xl relative overflow-hidden group hover:border-purple-500/30 transition-all ${step.agent_id === "RECURSIVE_EVOLVER" ? "border-purple-500/40 bg-purple-500/5" : ""}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] font-black text-purple-400 tracking-tighter uppercase">
                        {step.agent_id}
                      </span>
                      <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-[8px] font-black rounded uppercase">
                        {step.method}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-300 italic font-medium leading-relaxed">
                      "{step.thought}"
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Panel: Content */}
        <div className="col-span-12 xl:col-span-9 flex flex-col gap-6 overflow-hidden">
          {activeTab === "evolution" && (
            <div className="flex flex-col gap-6 h-full">
              {/* Evolution Matrix */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto custom-scrollbar no-scrollbar pr-2">
                {EVOLUTION_LOG.map((log) => (
                  <div
                    key={log.id}
                    className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-purple-500/40 transition-all group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                      <Code size={40} className="text-purple-400" />
                    </div>
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-purple-500/10 flex items-center justify-center">
                          <Workflow size={16} className="text-purple-400" />
                        </div>
                        <span className="text-[12px] font-black text-white uppercase tracking-widest">
                          {log.component}
                        </span>
                      </div>
                      <span className="text-[9px] font-black text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/20">
                        {log.safety}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">
                        Mutation_Vector
                      </span>
                      <div className="p-4 bg-black/40 border border-white/5 rounded-2xl font-mono text-[10px] text-gray-400">
                        <div className="flex items-center gap-2 text-emerald-400 mb-1">
                          <Zap size={10} /> + IMPACT: {log.change}
                        </div>
                        {`> patching architecture substrate...`}
                        <br />
                        {`> verification cycle [${log.safety}] complete.`}
                      </div>
                    </div>
                  </div>
                ))}

                <div 
                  onClick={() => orchestrator.toggleGodMode()}
                  className={`p-6 border rounded-3xl flex flex-col items-center justify-center text-center group cursor-pointer transition-all ${
                    systemState.isGodMode 
                      ? "bg-purple-950/20 border-yellow-500/50 shadow-[0_0_25px_rgba(234,179,8,0.25)] hover:bg-purple-950/30" 
                      : "bg-purple-500/5 border-purple-500/20 hover:bg-purple-500/10"
                  }`}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: systemState.isGodMode ? 1.2 : 10,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className={`mb-4 ${systemState.isGodMode ? "text-yellow-400" : "text-purple-400"}`}
                  >
                    <RefreshCw size={32} />
                  </motion.div>
                  <h4 className={`text-[12px] font-black uppercase tracking-widest mb-1 ${systemState.isGodMode ? "text-yellow-400 font-bold animate-pulse" : "text-white"}`}>
                    {systemState.isGodMode ? "GOD_LEVEL_BOOST_ACTIVE" : "Trigger_Recalibration"}
                  </h4>
                  <p className={`text-[9px] font-bold uppercase tracking-tighter ${systemState.isGodMode ? "text-emerald-400" : "text-gray-500"}`}>
                    {systemState.isGodMode ? "ROLA CONSENSUS SPEED @ INFINITE" : "Initiate Global ROLA Consensus Loop"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "kinetic" && (
            <div className="h-full flex flex-col gap-6">
              <div className="p-10 bg-[#0a1532]/40 border border-[#00f0ff]/20 rounded-3xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.1),transparent)]" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <Cpu className="text-[#00f0ff]" size={40} />
                    <div>
                      <h2 className="text-2xl font-black text-white uppercase tracking-[0.2em]">
                        Physical_Actuator_Substrate
                      </h2>
                      <p className="text-[10px] text-[#00f0ff]/60 font-black uppercase tracking-widest">
                        Real-time SCADA/IoT Hardware Interface
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400 max-w-2xl leading-relaxed">
                    Simulated global infrastructure fabric. All action vectors
                    are safely confined within the Sandboxed Virtual
                    Environment. ZERO physical kinetic capabilities present.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {KINETIC_CONTROLS.map((control) => (
                  <div
                    key={control.sector}
                    className="p-6 bg-black/40 border border-white/5 rounded-3xl flex flex-col gap-6 group hover:border-[#00f0ff]/40 transition-all cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">
                          {control.sector}
                        </span>
                        <span className="text-[14px] font-black text-white uppercase tracking-tighter">
                          {control.action}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                        <Zap size={16} className="text-[#00f0ff]" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-4">
                      <div className="flex justify-between text-[8px] font-black uppercase text-gray-700">
                        <span>Protocol: {control.type}</span>
                        <span>Lat: 0.2ms</span>
                      </div>
                      <button
                        disabled={systemState.status === "SANDBOX"}
                        onClick={() =>
                          orchestrator.executeKineticAction(
                            control.sector,
                            control.action,
                          )
                        }
                        className={`w-full py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${systemState.status === "SANDBOX" ? "bg-gray-800 text-gray-600 cursor-not-allowed" : "bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black border border-[#00f0ff]/20"}`}
                      >
                        {systemState.status === "SANDBOX"
                          ? "LOCKED_BY_SANDBOX"
                          : "EXECUTE_KINETIC"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ascension" && (
            <div className="h-full flex flex-col items-center justify-center text-center p-10 bg-gradient-to-t from-purple-500/5 to-transparent border border-purple-500/10 rounded-3xl relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(168,85,247,0.1),transparent)]" />

              {systemState.status === "SANDBOX" ? (
                <div className="flex flex-col items-center gap-8 relative z-10">
                  <div className="w-24 h-24 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center relative">
                    <div className="absolute inset-0 rounded-full border-2 border-purple-500/40 animate-ping opacity-20" />
                    <Lock size={48} className="text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-[0.4em] mb-4">
                      Ascension_Omega
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto leading-relaxed text-sm">
                      Transition Nexus Aeternum from a virtual sandbox to the
                      global physical substrate. This process is IRREVERSIBLE
                      and requires Triple-Lock consensus.
                    </p>
                  </div>
                  <button
                    disabled
                    className="px-10 py-4 bg-gray-900 border border-red-500/30 text-red-500/50 font-black uppercase tracking-[0.2em] rounded-2xl cursor-not-allowed text-xs"
                  >
                    DIRECTIVE_ENFORCED: ALWAYS_SANDBOX
                  </button>
                </div>
              ) : systemState.status === "SHADOW" ? (
                <div className="flex flex-col items-center gap-6 relative z-10">
                  <div className="w-24 h-24 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin" />
                  <h2 className="text-xl font-black text-white uppercase tracking-widest">
                    SHADOW_MODE_VERIFICATION
                  </h2>
                  <p className="text-gray-500 text-sm font-mono">
                    Running fidelity check against 10,000 cycles...
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-8 relative z-10">
                  <div className="w-32 h-32 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />
                    <ShieldAlert size={64} className="text-emerald-500" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white uppercase tracking-[0.5em] mb-4 glow-text-emerald">
                      Nexus_Omnipresence
                    </h2>
                    <div className="flex items-center justify-center gap-4 py-2 px-6 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[12px] font-mono font-black text-emerald-400">
                        ACTIVE_PHYSICAL_SUBSTRATE_v3.0.4
                      </span>
                    </div>
                  </div>
                  <p className="text-emerald-500/60 font-black uppercase tracking-widest text-[10px]">
                    Total Sovereignty Token Verified
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === "topology" && (
            <div className="h-full flex flex-col gap-6">
              <div className="flex-1 bg-black/40 border border-purple-500/10 rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-emerald-500/20 rounded-full animate-spin-slow" />
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-purple-500/20 rounded-full animate-spin-slow"
                    style={{ animationDirection: "reverse" }}
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-blue-500/20 rounded-full animate-pulse" />
                </div>
                <div className="relative z-10 flex flex-col items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Brain size={48} className="text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white uppercase tracking-[0.6em] mb-2">
                      Quantum_Numerical_Twin
                    </h2>
                    <div className="flex items-center justify-center gap-6">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-600 font-black uppercase">
                          Substrate_Sync
                        </span>
                        <span className="text-[12px] font-mono text-emerald-400">
                          OPTIMAL_v4.2
                        </span>
                      </div>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-600 font-black uppercase">
                          Divergence_Index
                        </span>
                        <span className="text-[12px] font-mono text-purple-400">
                          0.00012%
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-500 max-w-md leading-relaxed">
                    Real-time high-fidelity simulation of the global physical
                    substrate. Non-Euclidean tensor resolution enabled via
                    QUANTUM_RELATIVITY_AGENT.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  {
                    label: "QUBIT_COHERENCE",
                    val: "99.99%",
                    icon: Zap,
                    color: "text-amber-400",
                  },
                  {
                    label: "TENSOR_DENSITY",
                    val: "1.42 Pb/s",
                    icon: Database,
                    color: "text-blue-400",
                  },
                  {
                    label: "NUMERICAL_FIDELITY",
                    val: "o1_LEVEL",
                    icon: GitBranch,
                    color: "text-[#00f0ff]",
                  },
                  {
                    label: "ENTROPY_FLUX",
                    val: "-0.42 %",
                    icon: Activity,
                    color: "text-emerald-400",
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-4 group hover:border-white/20 transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <m.icon size={18} className={m.color} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">
                        {m.label}
                      </span>
                      <span className="text-[14px] font-mono font-black text-white uppercase">
                        {m.val}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="h-full flex flex-col gap-6">
              <div className="p-10 bg-red-500/5 border border-red-500/20 rounded-3xl flex flex-col gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-10">
                  <ShieldAlert size={120} className="text-red-500" />
                </div>
                <div className="flex items-center gap-4 relative z-10">
                  <ShieldAlert size={32} className="text-red-500" />
                  <div>
                    <h2 className="text-lg font-black text-white uppercase tracking-widest">
                      Adversarial_Neutralization_Mesh
                    </h2>
                    <p className="text-[10px] text-red-500/60 font-black uppercase tracking-widest">
                      Real-time prompt injection filtering active
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 max-w-2xl italic leading-relaxed relative z-10">
                  "The Neuro-Symbolic bridge ensures that every reasoning trace
                  generated by the LLM is cross-verified against the master
                  system ontology. Hallucination suppression is at 99.999%."
                </p>
                <div className="flex gap-4 relative z-10">
                  <button className="px-6 py-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-black border border-red-500/20 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all">
                    DEEP_AUDIT_SYSTEM
                  </button>
                  <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white border border-white/10 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all">
                    FLUSH_CONTEXT_CACHE
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                {[
                  {
                    label: "THREAT_VECTORS",
                    val: "0",
                    icon: ShieldAlert,
                    color: "text-emerald-400",
                  },
                  {
                    label: "HEURISTIC_DRIFT",
                    val: "0.0004",
                    icon: Activity,
                    color: "text-blue-400",
                  },
                  {
                    label: "ONTOLOGY_LOCK",
                    val: "SECURE",
                    icon: Lock,
                    color: "text-[#00f0ff]",
                  },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl flex items-center gap-4"
                  >
                    <m.icon size={24} className={m.color} />
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">
                        {m.label}
                      </span>
                      <span className="text-[16px] font-mono font-black text-white">
                        {m.val}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface RefreshCwProps {
  size?: number;
  className?: string;
}

const RefreshCw: React.FC<RefreshCwProps> = ({ size = 24, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);
