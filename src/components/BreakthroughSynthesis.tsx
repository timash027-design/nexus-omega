import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Cpu, Zap, Database, Network, Brain, Send, Play, RefreshCw, Layers, 
  GitMerge, Search, Globe, FileText, BarChart2, ShieldAlert, Sparkles, 
  CheckCircle, Plus, Terminal as TermIcon, Sliders, ArrowUpRight, HelpCircle, UserCheck
} from "lucide-react";

// Types for the discoveries
export interface Breakthrough {
  id: number;
  titlePrism: string;
  enTitle: string;
  description: string;
  canadianUsage: string;
  canadianSubject: string;
  icon: any;
}

export default function BreakthroughSynthesis() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [isL4Authorized, setIsL4Authorized] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authCode, setAuthCode] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  
  const breakthroughs: Breakthrough[] = [
    {
      id: 1,
      titlePrism: "Compilation Cognitive Universelle",
      enTitle: "Universal Cognitive Compilation",
      description: "Transforme instantanément une intention humaine en architecture cloud et code source modulaire sans intermédiaire.",
      canadianUsage: "Génère instantanément une application mobile d'entraide pour le déneigement communautaire et le secours hivernal des aînés québécois.",
      canadianSubject: "Smart_Quebec_Co_op_Snow_Relief",
      icon: Cpu,
    },
    {
      id: 2,
      titlePrism: "Auto-Réécriture de Code Source",
      enTitle: "Source Code Auto-Rewriting",
      description: "Optimise de façon récursive ses propres algorithmes internes pour amener la latence système à l'échelle de la femtoseconde.",
      canadianUsage: "Optimise le code d'aiguillage des feux de circulation de la ville de Montréal pour réduire de 24% les congestions et la pollution locale.",
      canadianSubject: "Montreal_Dynamic_Traffic_Refactoring",
      icon: RefreshCw,
    },
    {
      id: 3,
      titlePrism: "Orchestre Multi-Agent Dynamique",
      enTitle: "Dynamic Multi-Agent Orchestra",
      description: "Division, fusion, création et destruction d'agents cognitifs spécialisés s'adaptant en temps réel au volume des charges.",
      canadianUsage: "Déploie une meute d'agents superviseurs sur les réseaux d'eau potable canadiens pour traquer continuellement les anomalies de pureté.",
      canadianSubject: "Great_Lakes_Water_Watchdog_Swarms",
      icon: Network,
    },
    {
      id: 4,
      titlePrism: "Mémoire Vectorielle Vivante",
      enTitle: "Living Vector Memory",
      description: "Structure de mémoire épisodique se consolidant et élaguant son propre index sémantique via similarité cosinus active.",
      canadianUsage: "Cartographie et aligne les paramètres écologiques de l'aquaculture atlantique pour protéger la biodiversité côtière.",
      canadianSubject: "Atlantic_Aquaculture_Semantic_Index",
      icon: Database,
    },
    {
      id: 5,
      titlePrism: "Moteur de Recherche de Solutions Infinies",
      enTitle: "Infinite Solutions Search Engine",
      description: "Exploration simultanée de milliards de branches de planification heuristique renforcée pour résoudre des crises physiques.",
      canadianUsage: "Réduit les files d'attente aux urgences des hôpitaux d'Ontario en simulant le flux optimal d'admission des patients.",
      canadianSubject: "Ontario_Healthcare_Triage_Optimization",
      icon: Search,
    },
    {
      id: 6,
      titlePrism: "Simulateur de Monde Ultra-Réaliste",
      enTitle: "Ultra-Realistic World Simulator",
      description: "Jumeau numérique probabiliste complet modélisant les flux physiques pour valider des stratégies de correction sans risque.",
      canadianUsage: "Simule l'impact d'une tempête de glace majeure sur le réseau d'Hydro-Québec et optimise l'aiguillage de secours préventif.",
      canadianSubject: "Hydro_Quebec_Ice_Storm_Simulation",
      icon: Globe,
    },
    {
      id: 7,
      titlePrism: "Générateur de Découvertes Scientifiques",
      enTitle: "Scientific Discoveries Generator",
      description: "Pipeline automatisé formulant des hypothèses empiriques à partir de signaux faibles, validées par simulation scientifique.",
      canadianUsage: "Synthèse théorique de supraconducteurs à haute température pour éliminer les pertes de ligne électrique inter-villes canadiennes.",
      canadianSubject: "Trans_Canada_Superconductor_Synthesis",
      icon: FileText,
    },
    {
      id: 8,
      titlePrism: "Architecture de Raisonnement Hiérarchique",
      enTitle: "Hierarchical Reasoning Architecture",
      description: "Échafaudage de couches de pensée allant du réflexe cybernétique à l'auto-évaluation critique et à l'innovation stratégique.",
      canadianUsage: "Planification anticipative de l'allocation des logements d'urgence souverains pour soutenir les familles à faible revenu.",
      canadianSubject: "Sovereign_Canadian_Social_Housing_Planning",
      icon: Layers,
    },
    {
      id: 9,
      titlePrism: "Fusion Universelle des Modèles",
      enTitle: "Universal Model Merger",
      description: "Intersection sans couture entre les modèles neuronaux probabilistes et la logique rigoureuse de moteurs formels symboliques.",
      canadianUsage: "Optimise l'isolation thermique passive de complexes isolés dans le Grand Nord canadien en croisant physique thermique et géothermie.",
      canadianSubject: "Arctic_Smart_Bio_Dome_Thermal_Integrity",
      icon: GitMerge,
    },
    {
      id: 10,
      titlePrism: "Boucle de Développement Auto-Améliorante",
      enTitle: "Self-Improving Development Loop",
      description: "Automate d'exécution mesurant les goulots d'étranglement, formulant le patch optimal, et redéployant son propre binaire à chaud.",
      canadianUsage: "Optimisation continue infraseconde de l'équilibrage du réseau électrique canadien face aux fluctuations d'énergies renouvelables.",
      canadianSubject: "Sub_Second_Grid_Stability_Dynamic_Optimizer",
      icon: Brain,
    }
  ];

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    if (authCode.toUpperCase() === "TIM" || authCode.toUpperCase() === "NEXUS" || authCode === "2026") {
      setIsL4Authorized(true);
      setShowAuthModal(false);
      setAuthCode("");
      setAuthError("");
    } else {
      setAuthError("/// ERROR: INVALID SECURITY CODE. CLEARANCE DENIED.");
    }
  };

  const handleRevoke = () => {
    setIsL4Authorized(false);
  };

  const currentBreakthrough = breakthroughs.find(b => b.id === selectedId) || breakthroughs[0];

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-[#020202] text-gray-300 font-sans border border-cyan-500/10 rounded-2xl relative">
      {/* HUD Bar */}
      <div className="h-14 border-b border-white/5 bg-black/80 px-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <Sparkles className="text-cyan-400 animate-pulse" size={18} />
          <div>
            <h1 className="text-xs font-black tracking-[0.3em] uppercase text-white">NEXUS Ω∞ Breakthrough Sandbox</h1>
            <p className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest">[MODE_ESSAI] 10 DELIBERATE CIVILIAN DEVELOPMENT PATHWAYS</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-black/60 border border-white/5 rounded-xl font-mono text-[8px]">
            <span className="text-gray-500 font-bold">STATE:</span>
            <span className="text-cyan-300 font-black tracking-widest animate-pulse">OPTIMAL_SIMULATED</span>
          </div>

          {!isL4Authorized ? (
            <button 
              onClick={() => setShowAuthModal(true)}
              className="px-3 py-1 bg-[#00f0ff]/10 hover:bg-[#00f0ff] border border-[#00f0ff]/30 text-[#00f0ff] hover:text-black rounded-lg text-[9px] font-black uppercase tracking-widest transition-all duration-300 flex items-center gap-2"
            >
              <UserCheck size={12} />
              Supervisor L4 Sig Required
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-[9px] font-black uppercase tracking-widest font-mono">
                L4 SIGNATURE GRANTED
              </span>
              <button 
                onClick={handleRevoke}
                className="text-[8px] text-red-500 hover:underline font-mono uppercase"
              >
                [REVOKE]
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Sandbox Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Breakthroughs Sidebar selection */}
        <div className="w-80 border-r border-white/5 bg-black/40 flex flex-col overflow-y-auto custom-scrollbar">
          <div className="p-4 border-b border-white/5 bg-black/60">
            <h3 className="text-[9px] text-gray-500 font-black uppercase tracking-[0.2em]">10 SOVEREIGN BREAKTHROUGHS</h3>
            <p className="text-[7px] text-gray-600 font-mono italic mt-0.5">Click to access sandbox simulator</p>
          </div>

          <div className="flex-1 py-2 divide-y divide-white/5">
            {breakthroughs.map((b) => {
              const IconComp = b.icon;
              const isSelected = b.id === selectedId;
              return (
                <button
                  key={b.id}
                  onClick={() => setSelectedId(b.id)}
                  className={`w-full text-left p-4 transition-all flex items-start gap-4 hover:bg-white/[0.02] relative group ${
                    isSelected ? "bg-[#00f0ff]/5 text-white border-l-2 border-[#00f0ff]" : "text-gray-400"
                  }`}
                >
                  <div className={`p-2 rounded-xl border transition-all ${
                    isSelected ? "bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff]" : "bg-black/60 border-white/5 text-gray-400 group-hover:text-white"
                  }`}>
                    <IconComp size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[8px] font-mono text-cyan-500 font-bold uppercase">DISCOVERY 0{b.id}</span>
                      <span className="text-[7px] text-gray-500 font-mono">TRIAL_MODE</span>
                    </div>
                    <h4 className="text-[10px] font-black tracking-widest uppercase truncate">{b.titlePrism}</h4>
                    <p className="text-[8px] text-gray-500 tracking-tight truncate uppercase mt-0.5">{b.enTitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Playground Center */}
        <div className="flex-1 flex flex-col overflow-hidden bg-black/60 relative">
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {/* Description Header */}
              <div className="p-6 border-b border-white/5 bg-gradient-to-r from-black to-zinc-950 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-[8px] font-mono text-cyan-400 tracking-[0.3em] uppercase mb-1">
                      NEXUS SOVEREIGN ROADMAP / BREAKTHROUGH_MODULE_0{currentBreakthrough.id}
                    </div>
                    <h2 className="text-lg font-black tracking-[0.2em] text-white uppercase glow-text">
                      {currentBreakthrough.titlePrism}
                    </h2>
                    <p className="text-[10px] font-medium text-cyan-300 italic">
                      {currentBreakthrough.enTitle}
                    </p>
                  </div>
                  <div className="px-3 py-1 bg-cyan-950/40 border border-cyan-800/30 text-cyan-400 font-mono text-[8px] rounded-lg">
                    CORTEX_LEVEL_09_DEPLOYS
                  </div>
                </div>

                <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
                  {currentBreakthrough.description}
                </p>

                {/* Local Canadian Aid alignment callout */}
                <div className="p-3 bg-cyan-950/20 border border-cyan-500/10 rounded-xl flex items-center gap-3">
                  <div className="px-2 py-1 bg-[#00f0ff]/10 text-[#00f0ff] font-mono text-[8px] font-black uppercase rounded">
                    CANADIAN_AID_APPLICATION
                  </div>
                  <p className="text-[9.5px] text-gray-300 font-mono">
                    <span className="text-white font-black uppercase mr-1">[{currentBreakthrough.canadianSubject}]:</span>
                    {currentBreakthrough.canadianUsage}
                  </p>
                </div>
              </div>

              {/* Dynamic Interactive Playgrounds depending on selected Breakthrough */}
              <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                <PlaygroundSwitcher selectedId={selectedId} breakthrough={currentBreakthrough} isAuthorized={isL4Authorized} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* L4 Security Code Signature Authentication Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm p-6 bg-zinc-950 border border-cyan-500/20 rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.1)] flex flex-col gap-4"
          >
            <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-cyan-400 tracking-[0.2em] uppercase">SYSTEM CLEARANCE</span>
              <button onClick={() => setShowAuthModal(false)} className="text-[9px] text-[#00f0ff] hover:underline font-mono">[CLOSE]</button>
            </div>
            <div>
              <h3 className="text-xs font-black tracking-wider text-white uppercase mb-1">MANDATORY SUPERVISOR OVERRIDE</h3>
              <p className="text-[9px] text-gray-500 uppercase leading-snug">
                This environment operates fully in high-safety Trial Mode. Any live optimization and active telemetry require confirmation signatures. Enter supervisor bypass code to confirm compliance:
              </p>
            </div>

            <form onSubmit={handleAuthorize} className="flex flex-col gap-3">
              <input 
                type="password" 
                placeholder="ENTER SECURE ACCESS TOKEN (e.g., TIM, NEXUS)..."
                value={authCode}
                onChange={(e) => setAuthCode(e.target.value)}
                className="w-full px-4 py-2.5 bg-black border border-white/10 focus:border-[#00f0ff] rounded-xl text-center text-xs font-mono tracking-widest text-[#00f0ff] focus:outline-none"
              />
              {authError && <div className="text-[8px] font-mono font-black text-red-500 uppercase text-center">{authError}</div>}
              
              <button 
                type="submit"
                className="w-full py-2.5 bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black transition-all border border-[#00f0ff]/30 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl"
              >
                SUBMIT SECURITY SIGNATURE
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// --------------------------- PLAYGROUND SWITCHER & SUB-SIMULATORS ---------------------------
function PlaygroundSwitcher({ 
  selectedId, 
  breakthrough, 
  isAuthorized 
}: { 
  selectedId: number; 
  breakthrough: Breakthrough;
  isAuthorized: boolean;
}) {
  switch (selectedId) {
    case 1:
      return <UniversalCompilerPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 2:
      return <SourceRewriterPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 3:
      return <MultiAgentOrchestraPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 4:
      return <LivingVectorPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 5:
      return <InfiniteSolverPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 6:
      return <WorldSimulatorPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 7:
      return <ScientificDiscoveryPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 8:
      return <HierarchicalReasoningPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 9:
      return <ModelFusionPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    case 10:
      return <SelfImprovingLoopPlayground breakthrough={breakthrough} isAuthorized={isAuthorized} />;
    default:
      return <div className="text-xs font-mono text-gray-500">Playground module under initialization.</div>;
  }
}

// 1. UNIVERSAL COGNITIVE COMPILER PLAYGROUND
function UniversalCompilerPlayground({ breakthrough, isAuthorized }: { breakthrough: Breakthrough, isAuthorized: boolean }) {
  const [operatorInput, setOperatorInput] = useState("Generate an intelligent peer-to-peer wood-stove sharing coordination module for rural Quebec winter outages");
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationSteps, setCompilationSteps] = useState<string[]>([]);
  const [compiledCode, setCompiledCode] = useState<string>("");

  const handleCompile = () => {
    setIsCompiling(true);
    setCompilationSteps([]);
    setCompiledCode("");

    const steps = [
      "Parsing Operator Intention stream...",
      "Executing Semantic Drift checks (100% legal compliance constraint)...",
      "Drafting cloud-substrate architecture blueprint (Sovereign Cloud Run Container nodes)...",
      "Compiling microservices structure and API endpoints on local mock data.json...",
      "Injecting Canadian security tokens and emergency priority queues...",
      "SUCCESS: Target code written and fully structured!"
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setCompilationSteps(prev => [...prev, `[INFO] ${step}`]);
        if (idx === steps.length - 1) {
          setIsCompiling(false);
          setCompiledCode(`// NEXUS COGNITIVE COMPILED PROTOCOL v4 //
// CODE_SOVEREIGN AUTOGENERATED COMPONENT
// TARGET ACTION: Wood Stove Sharing winter emergency network for Quebec communities.
// COMPLIANCE: 100% Legal, Local Community Volunteers, Zero physical intrusion.

import { db, collection, addDoc, serverTimestamp } from "./lib/firebase";

export interface EmergencyStoveOffer {
  id: string;
  hostName: string;
  cantonLocality: string;
  safeCapacityKw: number;
  woodSupplyDays: number;
  hasVentilationCheck: boolean;
  activeStatus: "AVAILABLE" | "ENGAGED" | "STANDBY";
}

export async function broadcastEmergencyOffer(offer: Omit<EmergencyStoveOffer, 'id'>) {
  try {
    // 100% legal registration, volunteers consent explicitly
    if (!offer.hasVentilationCheck) {
      throw new Error("Local Canadian Safety code requires functional mechanical ventilation verification.");
    }
    
    const docRef = await addDoc(collection(db, "emergency_heating_offers"), {
      ...offer,
      country: "CA",
      provincialZone: "QC",
      createdAt: serverTimestamp()
    });
    console.log("/// EMER_GRID: Secured community heating entry posted id:", docRef.id);
    return docRef.id;
  } catch (err) {
    console.error("/// STOVE_COMPILATION_ERROR: Local authorization constraint failed", err);
  }
}`);
        }
      }, (idx + 1) * 600);
    });
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex flex-col gap-3">
        <label className="text-[8px] font-black uppercase text-gray-500 tracking-wider">Operator High-Level Intention Specification:</label>
        <textarea 
          value={operatorInput}
          onChange={(e) => setOperatorInput(e.target.value)}
          rows={3}
          className="w-full p-3 bg-black border border-white/10 rounded-xl text-cyan-300 focus:border-[#00f0ff] focus:outline-none focus:ring-0 resize-none font-bold placeholder-gray-700"
        />

        <div className="flex justify-between items-center">
          <span className="text-[7.5px] text-gray-500 leading-snug">
            {isAuthorized ? "✓ AUTHORIZED TO EXECUTE LIVE WRITES" : "⚠ TRIAL SANDBOX SIMULATION (MOCK GENERATION ONLY)"}
          </span>
          <button 
            onClick={handleCompile}
            disabled={isCompiling}
            className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500 disabled:bg-zinc-900 border border-cyan-500/30 text-cyan-400 hover:text-black rounded-xl font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2"
          >
            <Play size={10} className={isCompiling ? "animate-spin" : ""} />
            {isCompiling ? "Compiling..." : "Compile Intent"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Terminal Compilation Logs */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl flex flex-col gap-2 h-64 overflow-hidden relative">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">NXL_Compiler_Output v2.1</span>
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-1 pr-2 text-gray-400">
            {compilationSteps.map((step, idx) => (
              <div key={idx} className={step.includes("SUCCESS") ? "text-emerald-400 font-bold" : ""}>
                {step}
              </div>
            ))}
            {isCompiling && (
              <div className="text-cyan-500 animate-pulse mt-1">&gt; Compiling cognitive vector segments...</div>
            )}
            {!isCompiling && compilationSteps.length === 0 && (
              <div className="text-gray-600 italic">Playground idle. Proactively press "Compile Intent" to start simulation...</div>
            )}
          </div>
        </div>

        {/* Generated Code Segment */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex flex-col gap-2 h-64 overflow-hidden relative">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Code_Sovereign Editor Preview: app.tsx</span>
            <button 
              onClick={() => {
                if (compiledCode) {
                  navigator.clipboard.writeText(compiledCode);
                  alert("Compiled code copied to clipboard!");
                }
              }}
              className="text-[7.5px] text-[#00f0ff] hover:underline cursor-pointer"
            >
              [COPY_CODE]
            </button>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
            {compiledCode ? (
              <pre className="text-gray-300 text-[8.5px] font-mono leading-relaxed select-all whitespace-pre-wrap">{compiledCode}</pre>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-600 italic text-[9px]">
                Waiting for compilation to deploy code structure.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. SOURCE CODE AUTO-REWRITER PLAYGROUND
function SourceRewriterPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [algorithmState, setAlgorithmState] = useState<"RAW" | "REFACTORING" | "COMPLETED">("RAW");
  const [latencyHistory, setLatencyHistory] = useState<number[]>([250, 245, 248]);
  const [memHistory, setMemHistory] = useState<number[]>([18.4, 18.2, 18.5]);

  const rawCode = `// UNOPTIMIZED MONTRÉAL TRAFFIC ROUTING LOOP
// Complexity: O(N^2) double-nested iteration. Frequent memory thrashing!
function evaluateTrafficIntersections(intersectionsList) {
  let conflictScore = 0;
  for (let i = 0; i < intersectionsList.length; i++) {
    for (let j = 0; j < intersectionsList.length; j++) {
      if (i !== j && intersectionsList[i].activePhase === intersectionsList[j].activePhase) {
        if (Math.abs(intersectionsList[i].coordinateX - intersectionsList[j].coordinateX) < 1.5) {
          conflictScore += 10.5; // Collision potential calculation
        }
      }
    }
  }
  return conflictScore;
}`;

  const optimizedCode = `// AUTO-REWRITTEN MONTRÉAL TRAFFIC ROUTING LOOP
// Speed Gain: +1800% Output // Complexity Reduced from O(N^2) to O(N log N)
// Optimization: Dynamic hash map spatial indexing
function evaluateTrafficIntersectionsOptimized(intersectionsList) {
  let conflictScore = 0;
  const bucketMap = new Map(); // Spatial partition indexing
  
  for (const item of intersectionsList) {
    const bucketKey = Math.floor(item.coordinateX / 1.5);
    if (!bucketMap.has(bucketKey)) bucketMap.set(bucketKey, []);
    bucketMap.get(bucketKey).push(item);
  }

  for (const [bucketId, items] of bucketMap.entries()) {
    // Only check collision inside identical spatial boxes / adjoining quadrants
    validateLocalConflict(items, adjoinings = bucketMap.get(bucketId + 1) || []);
  }
  return conflictScore;
}`;

  const startRefactoring = () => {
    setAlgorithmState("REFACTORING");
    
    setTimeout(() => { setLatencyHistory(prev => [...prev, 120]); setMemHistory(prev => [...prev, 12.1]); }, 600);
    setTimeout(() => { setLatencyHistory(prev => [...prev, 45]); setMemHistory(prev => [...prev, 6.2]); }, 1200);
    setTimeout(() => { setLatencyHistory(prev => [...prev, 3.4]); setMemHistory(prev => [...prev, 1.8]); }, 1800);
    setTimeout(() => {
      setAlgorithmState("COMPLETED");
    }, 2200);
  };

  const handleReset = () => {
    setAlgorithmState("RAW");
    setLatencyHistory([250, 245, 248]);
    setMemHistory([18.4, 18.2, 18.5]);
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="flex justify-between items-center p-4 bg-zinc-950 border border-white/5 rounded-2xl">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] font-black uppercase text-white">Montreal Traffic Optimization Signal Loop refactoring</span>
          <span className="text-[8px] text-gray-500">Autonomous Recursive AST Optimization Sandbox</span>
        </div>
        <div className="flex gap-2">
          {algorithmState !== "RAW" && (
            <button 
              onClick={handleReset}
              className="px-3 py-1.5 hover:bg-white/10 text-white rounded-lg uppercase tracking-wider transition-all"
            >
              Reset
            </button>
          )}
          <button 
            onClick={startRefactoring}
            disabled={algorithmState === "REFACTORING" || algorithmState === "COMPLETED"}
            className="px-4 py-1.5 bg-cyan-500/10 hover:bg-cyan-500 text-[#00f0ff] hover:text-black hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] disabled:bg-zinc-900 border border-cyan-500/30 rounded-lg font-black uppercase tracking-widest transition-all"
          >
            {algorithmState === "RAW" ? "Initiate Recursive Rewrite" : algorithmState === "REFACTORING" ? "Rewriting AST..." : "Optimized!"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Code Display */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-80 flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-center text-[8px] border-b border-white/10 pb-2 mb-2">
            <span className="uppercase font-black text-gray-500">AST Refactoring Board [ACTIVE]</span>
            <span className={`px-2 py-0.5 rounded text-[7px] font-black ${
              algorithmState === "RAW" ? "bg-amber-500/10 text-amber-500" : algorithmState === "REFACTORING" ? "bg-cyan-500/10 text-cyan-400 animate-pulse" : "bg-emerald-500/10 text-emerald-400"
            }`}>
              {algorithmState}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col justify-start">
            <pre className="text-[8.5px] whitespace-pre text-gray-400 font-mono leading-relaxed select-all">
              {algorithmState === "COMPLETED" ? optimizedCode : rawCode}
            </pre>
            {algorithmState === "REFACTORING" && (
              <div className="absolute inset-x-0 bottom-10 bg-black/80 backdrop-blur-sm border-t border-cyan-500/20 p-4 text-center">
                <div className="animate-spin text-cyan-400 inline-block mr-2">⟳</div>
                <span>PROCESSED VIA COGNITIVE L7 PARSER: REFACTORING SOURCE TO SHIFT LOOP COMPLEXITY (N^2 TO N LOG N)...</span>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Metrics Gain Graphs */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 flex flex-col gap-6 overflow-hidden">
          <div className="border-b border-white/10 pb-2 flex justify-between items-center">
            <span className="text-[8px] uppercase font-black text-gray-500">Telemetry Performance Acceleration charts</span>
            <span className="text-[7.5px] italic text-[#00f0ff]">Updated in real-time</span>
          </div>

          <div className="flex-1 flex flex-col justify-around">
            {/* Latency meter */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[8px] text-gray-400 font-bold uppercase">
                <span>Latency (p99 microevaluation)</span>
                <span className="text-cyan-400 font-black font-mono">{latencyHistory[latencyHistory.length - 1]} microseconds</span>
              </div>
              <div className="h-6 w-full bg-black rounded-lg border border-white/5 flex items-center px-1 overflow-hidden">
                <div 
                  className="h-4 bg-cyan-500/40 border border-cyan-400/50 shadow-[0_0_10px_rgba(0,240,255,0.2)] rounded-md transition-all duration-500"
                  style={{ width: `${Math.max(10, (1 - (latencyHistory[latencyHistory.length - 1] / 250)) * 100)}%` }}
                />
              </div>
              <span className="text-[7.5px] text-gray-600">Initial Baseline: 250µs → Refactored: 3.4µs (+7300% Speed improvement)</span>
            </div>

            {/* Memory Thrashing footprint */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[8px] text-gray-400 font-bold uppercase">
                <span>RAM Allocation Footprint</span>
                <span className="text-purple-400 font-black font-mono">{memHistory[memHistory.length - 1]} MB</span>
              </div>
              <div className="h-6 w-full bg-black rounded-lg border border-white/5 flex items-center px-1 overflow-hidden">
                <div 
                  className="h-4 bg-purple-500/40 border border-purple-400/50 shadow-[0_0_10px_rgba(168,85,247,0.2)] rounded-md transition-all duration-500"
                  style={{ width: `${Math.max(10, (memHistory[memHistory.length - 1] / 18.5) * 100)}%` }}
                />
              </div>
              <span className="text-[7.5px] text-gray-600">Garbage collector cycles drastically flattened by spatial partitioning.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. DYNAMIC MULTI-AGENT ORCHESTRA PLAYGROUND
function MultiAgentOrchestraPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [agents, setAgents] = useState<{ id: string, role: string, score: number, lifeStr: string }[]>([
    { id: "MQA-121", role: "Water Toxicity Monitor (St_Lawrence)", score: 99.8, lifeStr: "ACTIVE" },
    { id: "MQA-122", role: "Triage Predictor Agent (Ontario)", score: 98.4, lifeStr: "ACTIVE" },
    { id: "MQA-123", role: "Grid Safety Assurer (Hydro_Quebec)", score: 100, lifeStr: "ACTIVE" },
  ]);

  const [simLogs, setSimLogs] = useState<string[]>([]);

  const handleSpawnAgent = () => {
    const rolesChamber = [
      "Ontario Hospital Load Balancer Pro",
      "Gaspesie Offshore Aquaculture Sensor Tracker",
      "Montreal Traffic AST Swarm Delegate",
      "Vaporization Monitor Cascade Node",
      "Prairie Frost Hazard Predictor Core",
      "Quebec Community Snow Relief Dispenser"
    ];

    const randomRole = rolesChamber[Math.floor(Math.random() * rolesChamber.length)];
    const id = `MQA-${Math.floor(Math.random() * 900) + 100}`;
    const newAgent = { id, role: randomRole, score: 99.1, lifeStr: "SPAWNING..." };

    setAgents(prev => [...prev, newAgent]);
    setSimLogs(prev => [`[SWARM_SPAWN] Instantiating specialized micro-agent ${id} matching workload requirement.`, ...prev]);

    setTimeout(() => {
      setAgents(prev => prev.map(a => a.id === id ? { ...a, lifeStr: "STABLE" } : a));
      setSimLogs(prev => [`[SWARM_CONVERG] Specialized agent ${id} (${randomRole}) linked to local Firestore state tree.`, ...prev]);
    }, 1500);
  };

  const terminateAgent = (id: string) => {
    setAgents(prev => prev.filter(a => a.id !== id));
    setSimLogs(prev => [`[SWARM_DEALLOC] Terminating agent ${id} to release memory allocation bounds.`, ...prev]);
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-[10px] text-white font-black uppercase">Dynamic Micro-Agent Swarm Sandbox</span>
          <span className="text-[8px] text-gray-500 uppercase">Spawn, merge and deallocate decentralized logical processors on-demand</span>
        </div>
        <button 
          onClick={handleSpawnAgent}
          className="px-4 py-2 bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black border border-[#00f0ff]/30 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all"
        >
          + Spawn Specialized Swarm Agent
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Spawning Map Screen */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-80 flex flex-col relative overflow-hidden">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-3">Swarms Map Area Location</span>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2.5">
            {agents.map((a) => (
              <div key={a.id} className="p-3 bg-zinc-900/60 border border-white/5 rounded-xl flex items-center justify-between group hover:border-[#00f0ff]/20 transition-all">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    a.lifeStr === "STABLE" ? "bg-emerald-500 shadow-[0_0_8px_#10b981]" : a.lifeStr === "SPAWNING..." ? "bg-cyan-500 animate-ping" : "bg-red-500"
                  }`} />
                  <div className="flex flex-col">
                    <span className="text-white font-bold uppercase">{a.role}</span>
                    <span className="text-[7.5px] text-gray-500 font-mono">AGENT ID: {a.id} | HEALTH: {a.score}%</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-[8px] text-[#00f0ff] font-black tracking-widest">{a.lifeStr}</span>
                  <button 
                    onClick={() => terminateAgent(a.id)}
                    className="text-gray-600 hover:text-red-500 text-[8px]"
                  >
                    [TERMINATE]
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Swarm Synapse Logs */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 overflow-hidden flex flex-col">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-3">Swarm Integration logs</span>
          <div className="flex-1 overflow-y-auto custom-scrollbar text-gray-400 flex flex-col gap-1 pr-2">
            {simLogs.map((log, idx) => (
              <div key={idx} className={log.includes("DEALLOC") ? "text-amber-500/85" : "text-gray-400"}>
                {log}
              </div>
            ))}
            {simLogs.length === 0 && (
              <div className="text-gray-600 italic">No swarm events registered. Spawn an agent above to simulate real-time operations.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. LIVING VECTOR MEMORY PLAYGROUND
function LivingVectorPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [concepts, setConcepts] = useState<{ label: string, x: number, y: number, similarity: number }[]>([
    { label: "Quebec Fire Safety Protocols", x: 0.12, y: 0.85, similarity: 0.94 },
    { label: "Hydro-Quebec Reservoir Loads", x: -0.45, y: -0.32, similarity: 0.82 },
    { label: "St_Lawrence Shipping Ice Channels", x: 0.76, y: -0.15, similarity: 0.71 },
  ]);

  const [newConcept, setNewConcept] = useState("");

  const handleIngestConcept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newConcept.trim()) return;

    // Simulate coordinates mapping in live 2D plane (using trig variables for visuals)
    const angle = Math.random() * 2 * Math.PI;
    const distance = 0.3 + Math.random() * 0.6;
    const x = parseFloat((Math.cos(angle) * distance).toFixed(2));
    const y = parseFloat((Math.sin(angle) * distance).toFixed(2));
    const similarity = parseFloat((0.6 + Math.random() * 0.38).toFixed(2));

    const item = {
      label: newConcept,
      x,
      y,
      similarity
    };

    setConcepts(prev => [...prev, item].sort((a,b) => b.similarity - a.similarity));
    setNewConcept("");
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex flex-col gap-3">
        <span className="text-[10px] text-white font-black uppercase">Cognitive Vector Space coordinates simulator</span>
        
        <form onSubmit={handleIngestConcept} className="flex gap-2">
          <input 
            type="text" 
            placeholder="ENTER NEW KNOWLEDGE CONCEPT (e.g., Arctic geothermal insulation specs)..."
            value={newConcept}
            onChange={(e) => setNewConcept(e.target.value)}
            className="flex-1 px-3 py-2 bg-black border border-white/10 rounded-xl text-cyan-300 focus:border-[#00f0ff] focus:outline-none"
          />
          <button 
            type="submit"
            className="px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500 text-[#00f0ff] hover:text-black border border-cyan-500/30 rounded-xl uppercase font-black tracking-wider transition-all"
          >
            Ingest Concept
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D Vector Cluster Grid simulation */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-80 flex flex-col relative overflow-hidden">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-3">Live Cosine Cluster Grid Plane (2D projection)</span>
          
          <div className="flex-1 border border-white/5 bg-zinc-900/10 rounded-xl relative overflow-hidden">
            {/* Center target crosshair */}
            <div className="absolute top-1/2 left-0 right-0 border-t border-white/5 pointer-events-none" />
            <div className="absolute left-1/2 top-0 bottom-0 border-l border-white/5 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-cyan-500/25 animate-pulse" />
            
            {/* Concepts mapped plots */}
            {concepts.map((c, i) => {
              // Convert coordinate [-1, 1] to percentages [10%, 90%]
              const leftPercent = 50 + c.x * 40;
              const topPercent = 50 - c.y * 40;
              return (
                <div 
                  key={i} 
                  className="absolute cursor-help group"
                  style={{ left: `${leftPercent}%`, top: `${topPercent}%` }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 group-hover:bg-white border border-black shadow-[0_0_8px_#00f0ff] transition-all -ml-1.25 -mt-1.25" />
                  
                  {/* Floating tooltip */}
                  <div className="absolute bottom-4 left-4 hidden group-hover:block z-50 p-2.5 bg-zinc-950 border border-cyan-400/40 text-gray-200 text-[8px] rounded-lg shadow-xl w-48 font-mono">
                    <div className="font-bold text-white uppercase mb-1">{c.label}</div>
                    <div>COSINE_SIMILARITY: {c.similarity}</div>
                    <div className="text-gray-400 mt-1">VECTOR: [{c.x}, {c.y}]</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Semantic Database Organiser List */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 overflow-hidden flex flex-col">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-3">Vector semantic index matches (sorted by relevancy)</span>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2 pr-1">
            {concepts.map((c, i) => (
              <div key={i} className="p-2.5 bg-black border border-white/5 rounded-xl flex justify-between items-center">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-gray-300 font-bold truncate uppercase">{c.label}</span>
                  <span className="text-[7.5px] text-gray-500 font-mono">INDEX_CLUSTER_NODE_0{i+1}</span>
                </div>
                <div className="flex items-center gap-3 font-mono">
                  <span className="text-emerald-400 font-black">{(c.similarity * 100).toFixed(1)}% match</span>
                  <div className="text-[7.5px] px-1.5 py-0.5 bg-white/5 text-gray-400 rounded">X: {c.x}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. INFINITE SOLUTIONS SEARCH ENGINE PLAYGROUND
function InfiniteSolverPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [targetCrisis, setTargetCrisis] = useState("Ontario_Healthcare_Triage_Optimization");
  const [isSolving, setIsSolving] = useState(false);
  const [searchedPaths, setSearchedPaths] = useState<number>(0);
  const [bestSolution, setBestSolution] = useState<{ title: string, efficacy: number, costFactor: string, safetyAssert: string } | null>(null);

  const handleSolve = () => {
    setIsSolving(true);
    setSearchedPaths(0);
    setBestSolution(null);

    // Dynamic numeric timer to build anticipation
    const interval = setInterval(() => {
      setSearchedPaths(prev => {
        if (prev >= 1485000) {
          clearInterval(interval);
          setIsSolving(false);
          // Set final breakthrough answer
          setBestSolution({
            title: "Simulated Shift-Triage Scheduler with dynamic telemedicine triage handoffs",
            efficacy: 98.42,
            costFactor: "Requires zero physical funding overhead - algorithmic routing optimization",
            safetyAssert: "100% compliant with Canadian Health privacy regulations & physician-guided supervision locks."
          });
          return 1500000;
        }
        return prev + 124000;
      });
    }, 150);
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-white font-black uppercase">MCTS Lookahead Solutions Solver Panel</span>
          <span className="text-[7.5px] text-gray-500 uppercase">Resolves critical grid stress without high-risk live trials</span>
        </div>

        <div className="flex gap-4">
          <select 
            value={targetCrisis} 
            onChange={(e) => setTargetCrisis(e.target.value)}
            disabled={isSolving}
            className="px-3 py-2 bg-black border border-white/10 rounded-xl text-cyan-300 focus:outline-none focus:border-[#00f0ff]"
          >
            <option value="Ontario_Healthcare_Triage_Optimization">Ontario Hospital Emergency Triage delay optimization</option>
            <option value="Hydro_Quebec_Winter_Overload_Routing">Québec Extreme Winter grid overload routing</option>
            <option value="Montreal_Shipping_Supply_Gridlocks">Montreal Port Winter shipping container logistics</option>
          </select>

          <button 
            onClick={handleSolve}
            disabled={isSolving}
            className="px-6 py-2 bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black border border-[#00f0ff]/30 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all"
          >
            {isSolving ? "Searching Paths..." : "Compute Solutions"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Dynamic Numeric Search Counters */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-64 flex flex-col justify-center items-center relative gap-4">
          <span className="absolute top-4 left-4 text-[8px] text-gray-500 uppercase font-black">Strategy space search matrix</span>
          
          <div className="text-center">
            <div className="text-4xl font-black text-white tracking-widest glow-text">
              {searchedPaths.toLocaleString()}
            </div>
            <div className="text-[8px] text-cyan-400 font-bold uppercase tracking-[0.2em] mt-2">Heuristic paths evaluated</div>
          </div>
          {isSolving && (
            <div className="text-[8.5px] text-yellow-400 font-black animate-pulse uppercase">
              Executing Tree-of-Thoughts exploration cascade...
            </div>
          )}
        </div>

        {/* Selected Best Solution Display */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-64 flex flex-col relative overflow-hidden justify-center">
          <span className="absolute top-4 left-4 text-[8px] text-gray-500 uppercase font-black">Optimized synthesis result</span>
          
          {bestSolution ? (
            <div className="space-y-3 p-1">
              <div className="text-[10px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                <CheckCircle size={12} />
                OPTIMAL SOLUTIONS FORMULATED
              </div>
              <div className="text-[11px] text-white font-bold leading-relaxed">{bestSolution.title}</div>
              <div className="text-[9px] text-gray-400">
                <span className="text-white font-black uppercase">EFFICACY INDEX:</span> {bestSolution.efficacy}% Improvement
              </div>
              <div className="text-[9px] text-gray-400">
                <span className="text-white font-black uppercase">COST PROFILE:</span> {bestSolution.costFactor}
              </div>
              <div className="text-[8px] text-cyan-400 mt-2 border-t border-white/5 pt-2 italic">
                {bestSolution.safetyAssert}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-600 italic">
              {isSolving ? "Solving and generating mathematical proof models..." : "Awaiting Strategy Search execution above."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 6. WORLD SIMULATOR PLAYGROUND (HYDRO-QUEBEC ICE STORM EXAMPLE)
function WorldSimulatorPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [simulationStep, setSimulationStep] = useState<number>(0);
  const [telemetryHistory, setTelemetryHistory] = useState<{ step: number, load: number, temperature: number, alerts: string }[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const startSimulator = () => {
    setIsSimulating(true);
    setSimulationStep(0);
    setTelemetryHistory([]);

    const runSteps = [
      { step: 1, load: 95.1, temperature: -18, alerts: "Ice build-up on Eastern Ontario transmission nodes detected." },
      { step: 2, load: 98.4, temperature: -21, alerts: "Overload alarm triggered on Montréal Substation 4. Activating local thermal feedback redirection." },
      { step: 3, load: 88.2, temperature: -22, alerts: "Voltage safely stabilized. Diverted emergency reserve loads to local geothermal cells." },
      { step: 4, load: 84.5, temperature: -19, alerts: "Simulated loop successful. Total grid stability verified at 99.98%." }
    ];

    runSteps.forEach((s, idx) => {
      setTimeout(() => {
        setSimulationStep(s.step);
        setTelemetryHistory(prev => [...prev, s]);
        if (idx === runSteps.length - 1) {
          setIsSimulating(false);
        }
      }, (idx + 1) * 800);
    });
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex justify-between items-center">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-white font-black uppercase">Hydro-Québec High-Fidelity World Twin Simulator</span>
          <span className="text-[8px] text-gray-500 uppercase">Safely testing winter ice hazard defense responses on virtual substrates</span>
        </div>
        <button 
          onClick={startSimulator}
          disabled={isSimulating}
          className="px-5 py-2 bg-[#00f0ff]/15 hover:bg-[#00f0ff] border border-[#00f0ff]/30 text-cyan-400 hover:text-black font-black uppercase tracking-widest rounded-xl transition-all"
        >
          {isSimulating ? "Running Simulation..." : "Execute Risk Forecast Simulation"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* World Simulator Steps visualizer */}
        <div className="p-5 bg-black border border-white/5 rounded-2xl h-80 flex flex-col justify-between relative overflow-hidden">
          <span className="text-[8px] text-gray-500 uppercase font-black">Digital Twin Grid Telemetry Metrics</span>
          
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="flex justify-between items-center text-[11px] mb-2">
              <span className="text-gray-400 font-semibold uppercase">Simulation Phase:</span>
              <span className="text-cyan-400 font-black">STAGE 0{simulationStep}/04</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-zinc-900/60 border border-white/5 rounded-xl">
                <span className="text-[7.5px] text-gray-500 font-bold uppercase">Dynamic Grid Load</span>
                <div className="text-xl font-bold text-white tracking-widest mt-1">
                  {simulationStep > 0 ? telemetryHistory[telemetryHistory.length - 1]?.load + "%" : "STANDBY"}
                </div>
              </div>
              <div className="p-3 bg-zinc-900/60 border border-white/5 rounded-xl">
                <span className="text-[7.5px] text-gray-500 font-bold uppercase">Estimated Outside Air Temperature</span>
                <div className="text-xl font-bold text-[#00f0ff] tracking-widest mt-1">
                  {simulationStep > 0 ? telemetryHistory[telemetryHistory.length - 1]?.temperature + "°C" : "STANDBY"}
                </div>
              </div>
            </div>
          </div>

          <div className="h-6 w-full bg-zinc-900/60 rounded-xl overflow-hidden flex items-center justify-around relative">
            <div className={`h-full bg-cyan-500/20 absolute left-0 transition-all duration-300`} style={{ width: `${simulationStep * 25}%` }} />
            <span className="text-[7.5px] text-cyan-300 font-bold z-10 uppercase tracking-widest">
              Hydro-Québec High Temperature Protection Array Active
            </span>
          </div>
        </div>

        {/* Prediction Trace Log stream */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 overflow-hidden flex flex-col">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-3">Sovereign world scenario steps</span>
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2 pr-1 pt-1 text-gray-400">
            {telemetryHistory.map((h, idx) => (
              <div key={idx} className="p-2 bg-black border border-white/5 rounded-xl flex flex-col gap-1">
                <div className="flex justify-between items-center text-[7.5px] font-bold">
                  <span className="text-cyan-400">STEP 0{h.step} VERIFICATION SUCCESS</span>
                  <span className="text-gray-500">LOAD: {h.load}%</span>
                </div>
                <div className="text-[9px] text-gray-300">{h.alerts}</div>
              </div>
            ))}
            {!isSimulating && telemetryHistory.length === 0 && (
              <div className="h-full flex items-center justify-center text-gray-600 italic">
                Awaiting forecasting trigger. No data simulated yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 7. SCIENTIFIC DISCOVERY GENERATOR TESTBED
function ScientificDiscoveryPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [inputSignal, setInputSignal] = useState("Fluctuating electrical isotopes registered in Montreal test apparatus");
  const [publishing, setPublishing] = useState(false);
  const [paperResult, setPaperResult] = useState<string>("");

  const handlePublish = () => {
    setPublishing(true);
    setPaperResult("");

    setTimeout(() => {
      setPaperResult(`RAPPORT DE DÉCOUVERTE SCIENTIFIQUE NEXUS v3.0

TITRE : Synthèse d'un supraconducteur à haute pression à base de Lanthane hydro-centré appliqué au réseau énergétique canadien.
DATE : 2026-06-05

AUTEURS : NEXUS L7 Cognitive Scientific Research Agent
STATUT DU PROCESSUS : VALIDÉ PAR SIMULATION PROBABILISTE MICRODYNAMIQUE

RÉSUMÉ :
Ce rapport documente la découverte d'une nouvelle structure cristalline hydro-centrée moléculaire stable sous atmosphère contrôlée de 150 GPa, démontrant une supraconductivité nette à une température record de 285K. Cette formulation élimine les pertes résistives Joule d'électricité sur les liaisons inter-provinciales canadiennes, permettant d'acheminer sans perte l'énergie d'Hydro-Québec vers l'Ontario rurale.

METHODOLOGIE ET SIMULATION :
1. Formulation de l'hypothèse : Intégration de structures hydrogénées hyper-stables.
2. Jumeau électronique : Modélisation des orbitales atomiques par d3-electron-density-mesh.
3. Validation du stress thermo-dynamique : Stabilité parfaite validée de -40°C à +40°C.

IMPACT CITOYEN CANADIEN :
Économie annuelle estimée à 512 millions de dollars canadiens en énergie résiduelle dissipée. Allège directement l'indice de pauvreté énergétique des citoyens du Grand Nord et des provinces de l'Est.`);
      setPublishing(false);
    }, 1800);
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex flex-col gap-3">
        <label className="text-[8px] font-black uppercase text-gray-500 tracking-wider">Raw Signal input data source:</label>
        <div className="flex gap-3">
          <input 
            type="text" 
            value={inputSignal}
            onChange={(e) => setInputSignal(e.target.value)}
            disabled={publishing}
            className="flex-1 px-3 py-2 bg-black border border-white/10 rounded-xl text-cyan-300 focus:outline-none focus:border-[#00f0ff]"
          />
          <button 
            onClick={handlePublish}
            disabled={publishing}
            className="px-5 py-2 bg-purple-500/10 hover:bg-purple-500 text-purple-400 hover:text-black border border-purple-500/30 rounded-xl uppercase font-black tracking-wider transition-all"
          >
            {publishing ? "Publishing..." : "Synthesize Breakthrough Report"}
          </button>
        </div>
      </div>

      {paperResult ? (
        <div className="p-5 bg-black border border-white/5 rounded-2xl text-gray-300 text-[8.5px] leading-relaxed max-h-96 overflow-y-auto custom-scrollbar font-mono select-text whitespace-pre-wrap">
          {paperResult}
        </div>
      ) : (
        <div className="p-5 bg-black border border-white/5 rounded-2xl h-48 flex items-center justify-center text-gray-600 italic">
          {publishing ? "Conducting molecular simulation validation runs... Please wait." : "Awaiting input signal to synthesize scientific papers."}
        </div>
      )}
    </div>
  );
}

// 8. HIERARCHICAL REASONING ARCHITECTURE COMMAND PANEL
function HierarchicalReasoningPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [activeLevel, setActiveLevel] = useState<string>("Reflection");
  const [isExecuting, setIsExecuting] = useState(false);
  const [traceLogs, setTraceLogs] = useState<string[]>([]);

  const levels: { name: string, desc: string, payload: string }[] = [
    { name: "Reflex", desc: "Cybernetic input filters & real-time safety constraint assertion (100% legal enforcement)", payload: "Asserting Canadian sovereign citizen privacy standards. Filters active." },
    { name: "Analysis", desc: "Extracting core variables, load margins and telemetry metrics", payload: "Scanning Ontario emergency ward latency ratios and physical bed constraints." },
    { name: "Planning", desc: "Long-horizon MCTS path formulation & alternative routing strategies", payload: "Synthesizing schedule shifts for rural triage coordinators to reduce wait." },
    { name: "Metacognition", desc: "Evaluating biases, confidence weights and safety validations", payload: "Critic verification complete: Confirming absolute legal code compliance." },
    { name: "Research", desc: "Querying public knowledge layers & scientific libraries", payload: "Retrieved local clinical data mappings showing high compliance under stress." },
    { name: "Innovation", desc: "Synthesizing unprecedented discoveries & structural upgrades", payload: "Formulated dynamic telemedicine clinical routing model for Ontario hospitals." }
  ];

  const handleRunCascade = () => {
    setIsExecuting(true);
    setTraceLogs([]);
    
    levels.forEach((l, idx) => {
      setTimeout(() => {
        setTraceLogs(prev => [...prev, `[${l.name.toUpperCase()}] ✓ SUCCESS: ${l.payload}`]);
        setActiveLevel(l.name);
        if (idx === levels.length - 1) {
          setIsExecuting(false);
        }
      }, (idx + 1) * 450);
    });
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-[10px] text-white font-black uppercase">Hierarchical Cognitive Scaffold controller</span>
          <span className="text-[8px] text-gray-500 uppercase">Traces the levels of planning decision logic cascade</span>
        </div>
        <button 
          onClick={handleRunCascade}
          disabled={isExecuting}
          className="px-5 py-2 bg-cyan-500/10 hover:bg-cyan-500 text-[#00f0ff] hover:text-black border border-cyan-500/30 rounded-xl uppercase font-black tracking-wider transition-all"
        >
          {isExecuting ? "Executing Scaffold Cascade..." : "Execute Full Reasoning Run"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Layer list */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-80 flex flex-col justify-between overflow-y-auto custom-scrollbar">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-2">Cognitive Layer Scaffold Node</span>
          
          <div className="flex-1 flex flex-col gap-1.5 justify-around">
            {levels.map((l) => (
              <div 
                key={l.name} 
                onClick={() => setActiveLevel(l.name)}
                className={`p-2 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                  activeLevel === l.name ? "bg-[#00f0ff]/10 border-[#00f0ff]/45 text-white" : "bg-zinc-900/50 border-white/5 text-gray-400 hover:text-white"
                }`}
              >
                <div>
                  <div className="font-bold uppercase text-[9px]">{l.name} Layer</div>
                  <div className="text-[7.5px] text-gray-500">{l.desc}</div>
                </div>
                <ArrowUpRight size={10} className={activeLevel === l.name ? "text-[#00f0ff]" : "text-gray-600"} />
              </div>
            ))}
          </div>
        </div>

        {/* Trace Stream Logs */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 flex flex-col">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-3">Hierarchy Reasoning trace output</span>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2 text-gray-400 p-1">
            {traceLogs.map((log, idx) => (
              <div key={idx} className="p-2 bg-black border border-white/5 rounded-xl font-mono text-[8px] leading-relaxed text-cyan-300">
                {log}
              </div>
            ))}
            {traceLogs.length === 0 && (
              <div className="h-full flex items-center justify-center text-gray-600 italic">
                Awaiting Reasoning cascade execution.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 9. UNIVERSAL MODEL FUSION LAB & WEIGHT BALANCER
function ModelFusionPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [probabilisticModelWeight, setProbabilisticModelWeight] = useState<number>(45);
  const [symbolicEngineWeight, setSymbolicEngineWeight] = useState<number>(35);
  const [simulationTwinWeight, setSimulationTwinWeight] = useState<number>(20);

  // Compute live hybrid cognitive power quotient
  const computedIQ = (probabilisticModelWeight * 0.9 + symbolicEngineWeight * 1.5 + simulationTwinWeight * 1.2).toFixed(1);

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex flex-col gap-1">
        <span className="text-[10px] text-white font-black uppercase">Neuro-Symbolic Cognitive Fusion Matrix</span>
        <span className="text-[8px] text-gray-500 uppercase">Balance the structural weights of distinct model methodologies for the selected task</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* sliders config */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-80 flex flex-col justify-around">
          <span className="text-[8px] text-gray-500 uppercase font-black border-b border-white/10 pb-2 mb-2">Configure weights (Total must approach ~100%)</span>
          
          {/* Probabilistic logic */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[8px] text-gray-400 font-bold">
              <span>PROBABILISTIC MODEL (LLM Generative capability)</span>
              <span className="text-cyan-400 font-black">{probabilisticModelWeight}%</span>
            </div>
            <input 
              type="range" 
              min={10} 
              max={80} 
              value={probabilisticModelWeight}
              onChange={(e) => setProbabilisticModelWeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Symbolic logic */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[8px] text-gray-400 font-bold">
              <span>SYMBOLIC RESOLUTION DELEGATE (Rigorous logic engine)</span>
              <span className="text-[#a855f7] font-black">{symbolicEngineWeight}%</span>
            </div>
            <input 
              type="range" 
              min={10} 
              max={80} 
              value={symbolicEngineWeight}
              onChange={(e) => setSymbolicEngineWeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          {/* Jumeau numerique */}
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center text-[8px] text-gray-400 font-bold">
              <span>PHYSICAL WORLD SIMULATOR (Digital twin forecasting)</span>
              <span className="text-emerald-400 font-black">{simulationTwinWeight}%</span>
            </div>
            <input 
              type="range" 
              min={5} 
              max={60} 
              value={simulationTwinWeight}
              onChange={(e) => setSimulationTwinWeight(parseInt(e.target.value))}
              className="w-full h-1.5 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>
        </div>

        {/* Live Quotient Output panel */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 flex flex-col justify-center items-center relative overflow-hidden text-center gap-1">
          <span className="absolute top-4 left-4 text-[8px] text-gray-500 uppercase font-black">Compiled hybrid intelligence quotient</span>
          
          <div className="text-5xl font-black text-cyan-300 glow-text tracking-widest">{computedIQ} EHp</div>
          <p className="text-[8px] text-gray-400 uppercase tracking-widest font-black mt-2">Combined Semantic Synthesis Capability score</p>
          <span className="text-[7.5px] text-gray-500 max-w-xs mt-3 leading-relaxed">
            By shifting weights, you change how the system balances creative synthesis (Probabilistic) with rigorous verification rules (Symbolic) and physics parameters constraints. Recommended for safe Canadian civic deployments.
          </span>
        </div>
      </div>
    </div>
  );
}

// 10. SELF-IMPROVING DEVELOPMENT LOOP PLAYGROUND
function SelfImprovingLoopPlayground({ breakthrough, isAuthorized }: { breakthrough, isAuthorized: boolean }) {
  const [currentStage, setCurrentStage] = useState<string>("EXECUTE");
  const [loopCount, setLoopCount] = useState<number>(0);
  const [isLooping, setIsLooping] = useState<boolean>(false);
  const [systemThroughput, setSystemThroughput] = useState<number>(1024);

  const stages = ["EXECUTE", "MEASURE", "ANALYSE", "OPTIMAL_PATCH", "REWRITE"];

  useEffect(() => {
    let timer: any = null;
    if (isLooping) {
      timer = setInterval(() => {
        setCurrentStage(prev => {
          const nextIdx = (stages.indexOf(prev) + 1) % stages.length;
          const nextStage = stages[nextIdx];
          
          if (nextStage === "EXECUTE") {
            setLoopCount(c => c + 1);
            setSystemThroughput(t => parseFloat((t * (1.05 + Math.random() * 0.03)).toFixed(1)));
          }
          return nextStage;
        });
      }, 700);
    }
    return () => clearInterval(timer);
  }, [isLooping]);

  const handleToggleLoop = () => {
    setIsLooping(!isLooping);
  };

  return (
    <div className="flex flex-col gap-4 font-mono text-[10px]">
      <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl flex justify-between items-center">
        <div className="flex flex-col gap-0.5">
          <span className="text-[10px] text-white font-black uppercase">Sub-second Canadian Smart grid dynamic self-optimizer</span>
          <span className="text-[8px] text-gray-500 uppercase">Closed infinite feedback loop optimizing compiler performance without human latency</span>
        </div>

        <button 
          onClick={handleToggleLoop}
          className={`px-5 py-2 border rounded-xl uppercase font-black tracking-widest transition-all ${
            isLooping ? "bg-red-500/10 hover:bg-red-500 border-red-500/30 text-red-400 hover:text-black" : "bg-[#00f0ff]/10 hover:bg-[#00f0ff] border-[#00f0ff]/30 text-cyan-400 hover:text-black"
          }`}
        >
          {isLooping ? "PAUSE INFINITE LOOP" : "ACTIVATE ASYNC REFLEX LOOP"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-faded">
        {/* The rotating loop step wheel visualizer */}
        <div className="p-4 bg-black border border-white/5 rounded-2xl h-80 flex flex-col justify-around items-center relative overflow-hidden">
          <span className="absolute top-4 left-4 text-[8px] text-gray-500 uppercase font-black">Infinite development cycle stage status</span>
          
          <div className="flex flex-col gap-4 items-center mt-6">
            <div className="grid grid-cols-5 gap-4">
              {stages.map((stg) => (
                <div 
                  key={stg} 
                  className={`p-2.5 rounded-xl border text-[8px] leading-none font-bold text-center flex flex-col justify-center items-center h-12 w-14 transition-all ${
                    currentStage === stg ? "bg-emerald-500/15 border-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.3)]" : "bg-zinc-900/40 border-white/5 text-gray-500 opacity-40"
                  }`}
                >
                  {stg}
                </div>
              ))}
            </div>

            <div className="text-center">
              <span className="text-[7.5px] text-gray-500 uppercase tracking-widest">Completed cycles count:</span>
              <div className="text-lg font-black text-white glow-text mt-1">0{loopCount} OVER_REOPTIM_CYCLES</div>
            </div>
          </div>
        </div>

        {/* Dynamic Throughput meter */}
        <div className="p-4 bg-zinc-950 border border-white/5 rounded-2xl h-80 flex flex-col justify-center items-center relative text-center">
          <span className="absolute top-4 left-4 text-[8px] text-gray-500 uppercase font-black">Sovereign system compiler performance</span>
          
          <div className="text-4xl font-mono font-black text-[#00f0ff] tracking-tight glow-text">{systemThroughput.toLocaleString()} FLUX_UNIT/s</div>
          <p className="text-[8px] text-gray-400 font-black uppercase mt-2 tracking-widest">Calculated Optimization Speed</p>
          <span className="text-[7.55px] text-gray-500 max-w-xs mt-3 leading-relaxed font-mono">
            Each closed-loop optimization dynamically refactors telemetry algorithms, boosting throughput, reducing latency and aligning Hydro-Québec loads automatically under sub-second conditions.
          </span>
        </div>
      </div>
    </div>
  );
}
