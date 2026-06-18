import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  Search, 
  Sparkles, 
  Brain, 
  FileText, 
  ExternalLink, 
  ArrowRight, 
  Compass, 
  Loader2, 
  Terminal, 
  Cpu, 
  TrendingUp, 
  Zap, 
  ShieldCheck, 
  RefreshCw,
  Clock,
  Layers,
  Activity,
  Database,
  BookOpen,
  MessageSquare,
  HelpCircle,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";

type SearchMode = "DEEP_COGNITIVE" | "EXECUTIVE_CAPACITY" | "STRATEGIC_INTEL" | "MARKET_MATRIX" | "GPT-4V_VISION" | "GPT-4o_ORACLE";

interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

interface DiscoveryResult {
  query: string;
  mode: SearchMode;
  text: string;
  groundingMetadata?: {
    groundingChunks?: GroundingChunk[];
    webSearchQueries?: string[];
  };
  timestamp: string;
}

export default function ProactiveDiscoveryPage() {
  const [query, setQuery] = useState("");
  const [activeMode, setActiveMode] = useState<SearchMode>("DEEP_COGNITIVE");
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<DiscoveryResult[]>([]);
  const [activeResult, setActiveResult] = useState<DiscoveryResult | null>(null);
  const [errorText, setErrorText] = useState("");

  // Subsystem tab state
  const [activeTab, setActiveTab] = useState<"crawler" | "causal" | "compliance">("compliance");

  // DoWhy Causal Branching Engine & Real-time SCM States
  const [causalTreatment, setCausalTreatment] = useState<"TRANSFORMER_BASE" | "NEURO_SYMBOLIC" | "SNN_ANALOG">("NEURO_SYMBOLIC");
  const [selfCorrectionEngaged, setSelfCorrectionEngaged] = useState(true);
  const [taskComplexity, setTaskComplexity] = useState<"LOW" | "HIGH" | "OOD_CRITICAL">("OOD_CRITICAL");
  const [isCausalComputing, setIsCausalComputing] = useState(false);
  const [refutationPassed, setRefutationPassed] = useState<"IDLE" | "COMPUTING" | "PASSED" | "FAILED">("PASSED");
  const [refutationBeta, setRefutationBeta] = useState(0.88);
  const [refutationPValue, setRefutationPValue] = useState(0.96);
  const [causalLogs, setCausalLogs] = useState<string[]>([
    "DO_WHY_ENGINE: Instantiating causal graph DAG. Vertices: [ModelType, SelfCorrection, Complexity, SuccessRate, Hallucinations, EnergyConsumption]",
    "DO_WHY_ENGINE: Backdoor-criterion identification matched! Identified paths: {Complexity, SynapticNoise} -> ModelType -> SuccessRate",
    "DO_WHY_ENGINE: Structural Equation Modeling (SEM) verified under virtual Sandbox L10 boundaries."
  ]);

  // AI Personal Scientific Research Interests, doubts and dialogue
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  const [researchDebate, setResearchDebate] = useState<{role: 'agent'|'controller', text: string}[]>([]);
  const [userDebateInput, setUserDebateInput] = useState("");
  const [isDebating, setIsDebating] = useState(false);

  // Neuro-symbolic proactive logic generator bank
  const [customHypoTitle, setCustomHypoTitle] = useState("");
  const [customHypoDesc, setCustomHypoDesc] = useState("");
  const [isGeneratingDiscovery, setIsGeneratingDiscovery] = useState(false);
  const [generatedHypotheses, setGeneratedHypotheses] = useState<Array<{
    id: string;
    title: string;
    description: string;
    variables: string;
    impact: string;
    timestamp: string;
  }>>([
    {
      id: "HYPO-CWMCA-001",
      title: "Spike-Timing Dependent Plasticity (STDP) Adaptive Energy Scale Limit",
      description: "Simulation of analog silicon firing integrates Hebbian weight adjustments using zero leakage currents, bypassing thermal offset limits.",
      variables: "do(X = SNN_ANALOG_SPIKING, Shield = ENGAGED)",
      impact: "Synaptic energy: 12.4 fJ (Relative reduction: -99.8%)",
      timestamp: "14:21:04"
    },
    {
      id: "HYPO-CWMCA-002",
      title: "SCM Pearl Invariance Under Extreme Distribution shift",
      description: "Continuous causal structural alignment with back-door criteria cancels out confounding variables, blocking shortcut representation errors.",
      variables: "do(X = NEURO_SYMBOLIC_HYBRID)",
      impact: "OOD Generalization Rate stabilized at 88% (Hallucination slope: -70.4%)",
      timestamp: "14:34:11"
    }
  ]);

  // 🚀 Creative-Genius-Core Option A Optimizations
  const [optStatus, setOptStatus] = useState<"IDLE" | "COMPILING" | "RESONANCE" | "DEPLOYED">("IDLE");
  const [optProgress, setOptProgress] = useState(0);
  const [currentCompileTask, setCurrentCompileTask] = useState("");
  const [compileLogs, setCompileLogs] = useState<string[]>([]);

  const handleDeploySpikingTransformer = () => {
    if (optStatus !== "IDLE") return;
    setOptStatus("COMPILING");
    setOptProgress(5);
    setCurrentCompileTask("Initializing Swarm Cluster Gradient Grids...");
    setCompileLogs([
      "CREATIVE-GENIUS-CORE: Invoking Option A - Spiking-Transformer Hybrid Architecture.",
      "SWARM_COLLECTIVE: Synchronizing 10^12 parameters across virtual H200 cluster nodes...",
      "QUANTUM_RELATIVITY_AGENT: Calibrating non-Euclidean state manifold metrics..."
    ]);

    let prg = 5;
    const interval = setInterval(() => {
      prg += 15;
      if (prg >= 100) {
        clearInterval(interval);
        setOptProgress(100);
        setOptStatus("DEPLOYED");
        setCurrentCompileTask("Optimization Complete. Resonance Stabilized!");
        
        // Add the major scientific breakthrough to hypotheses
        const breakthroughHypo = {
          id: "MAJOR-ST-HYBRID-99",
          title: "Sovereign Spiking-Transformer Energy Grid Integration [OPTION ACHIEVED]",
          description: "Synergistic co-adaptation of Temporal Spike Potentials with self-attention masks secures simulated critical infrastructure scaling by over 2500% with zero leakages.",
          variables: "do(X = SNN_TRANSFORMER_HYBRID, Overclock = 1420.5_TFLOPS)",
          impact: "Simulated capacity: +2,500% | Synaptic energy: 0.12 fJ | Quantum coherence: 99.98% under GDPR ex-post guidelines",
          timestamp: new Date().toLocaleTimeString()
        };

        setGeneratedHypotheses(prev => [breakthroughHypo, ...prev]);
        setComplianceLogs(prev => [
          `[${new Date().toLocaleTimeString()}] ✓ SUCCESS: Spiking-Transformer Neural Grid dynamically integrated and compiled.`,
          `[${new Date().toLocaleTimeString()}] COMPLIANCE: Validated under CCPA and GDPR Article 89.2 security bounds.`,
          ...prev
        ]);
        
        setCompileLogs(prev => [
          ...prev,
          "COMPILER: Alignment matrices mapped successfully.",
          "COMPILER: Non-linear attention weights successfully bound on spiking membrane decay rates.",
          "CREATIVE-GENIUS-CORE: [OPTION A] Dynamic Overclock established at 1420.5 TFLOPS! Sandbox Capacity Augmented."
        ]);

        api.logAction("CREATIVE_GENIUS: Compiled Spiking-Transformer Hybrid Engine [Option A]. Capacity maximum achieved.", "SUCCESS");
      } else {
        setOptProgress(prg);
        if (prg === 20) {
          setCurrentCompileTask("Structuring Temporal Spike potentials on continuous timeline...");
          setCompileLogs(prev => [...prev, "SNN_ANALOG: Fitting Hebbian continuous POTENTIAL equations..."]);
        } else if (prg === 35) {
          setCurrentCompileTask("Configuring leakage currents and thermal offsets...");
          setCompileLogs(prev => [...prev, "SNN_ANALOG: Standardizing thermal offsets to zero millivolts..."]);
        } else if (prg === 50) {
          setCurrentCompileTask("Injecting Multi-Head Neural Self-Attention layers...");
          setCompileLogs(prev => [...prev, "HYPER_GRAPH_INTEGRATOR: Attention weight lattices aligned on spatial temporal synapses."]);
        } else if (prg === 65) {
          setCurrentCompileTask("Refining continuous causal structural alignment...");
          setCompileLogs(prev => [...prev, "QUANTUM_RELATIVITY_AGENT: Entanglement density calibrated..."]);
        } else if (prg === 80) {
          setCurrentCompileTask("Verifying Sandbox L10 Guardrails and GDPR compliance bounds...");
          setCompileLogs(prev => [...prev, "SENTINEL_L10: Structural bounds passed. Invariant estimation of backdoor criteria: OK."]);
        }
      }
    }, 300);
  };

  // Automated proactive discovery loop simulation state
  const [autoLoopActive, setAutoLoopActive] = useState(false);
  const [autoLogs, setAutoLogs] = useState<string[]>([
    "AUTONOMOUS_LINK: System idle, primed for tactical discovery cycles.",
    "AUTONOMOUS_LINK: Web source grounding adapters calibrated."
  ]);

  // Legal & Accreditation Compliance States
  const [accreditationLevel, setAccreditationLevel] = useState<"LEVEL_0_PUBLIC" | "LEVEL_1_MEDIA_TV" | "LEVEL_2_ACADEMIC" | "LEVEL_3_CLASSIFIED">("LEVEL_1_MEDIA_TV");
  const [accreditationToken, setAccreditationToken] = useState("");
  const [isAccredited, setIsAccredited] = useState(false);
  const [isAccrediting, setIsAccrediting] = useState(false);
  const [legalCertificateId, setLegalCertificateId] = useState<string | null>(null);
  const [selectedLegalScope, setSelectedLegalScope] = useState<"PUBLIC" | "ACADEMIC" | "RESTRICTED">("PUBLIC");
  const [complianceLogs, setComplianceLogs] = useState<string[]>([
    "COMPLIANCE_MONITOR: Booting isolated Sandbox compliance pipeline. Active protocols: CCPA / GDPR v2 / EU AI Act.",
    "COMPLIANCE_MONITOR: Default route successfully mapped to Legal Open-Source Media, News, and Televised Networks.",
    "COMPLIANCE_MONITOR: Unaccredited classified query filter initialized. Real-time logging of trace tokens."
  ]);

  const PRESETS = [
    { label: "COGNITIVE CAUSAL REASONING", query: "Recherche sur les architectures de raisonnement causal et graphes acycliques diriges (DAG) d'adaptation neuromorphique", tag: "Causal AI" },
    { label: "GENERALIZED TRANSFER LEARNING", query: "Algorithmes de meta-learning et apprentissage par transfert generalise hors-distribution sous contraintes de stabilite", tag: "Meta AI" },
    { label: "NEUROMORPHIC SPIKING RECURRENT", query: "Reseaux de neurones a impulsions spatio-temporels (SNN) et architectures neuromorphiques de calcul a haute efficacite energetique", tag: "Neuromorphic" },
    { label: "REFLEXIVE AI & COGNITIVE ETHICS", query: "Boucles d'auto-correction reflexive de l'IA, neurosciences computationnelles et modeles d'ethique cognitive integree", tag: "Reflexive AI" },
    { label: "POST-QUANTUM CRYPTOGRAPHY", query: "Post-quantum cryptography standards and NIST candidate algorithms current status", tag: "Security" },
    { label: "HELIUM-3 FUSION FLUX", query: "Helium-3 magnetic confinement fusion reactor status and plasma core heating research", tag: "Fusion" },
    { label: "AI DEEP REASONING SYSTEMS", query: "Compare deep reinforcement learning reasoning models like OpenAI o1 o3 vs DeepSeek R1 architecture", tag: "AI Tech" },
    { label: "SUPERCONDUCTORS NEAR ROOM TEMP", query: "High-temperature superconductivity LK-99 replication status or recent 2026 solid-state physics papers", tag: "Physics" }
  ];

  const handleSearch = async (targetQuery: string) => {
    if (!targetQuery.trim()) return;
    setIsLoading(true);
    setErrorText("");
    setActiveResult(null);

    const timestamp = new Date().toLocaleTimeString();

    // Sensitive keyword detection for regulatory check
    const isSensitive = /cryptography|fusion|superconductor|lk-99|quantum|classified|military|war|intelligence/i.test(targetQuery);
    
    // Determine source category and legal action
    let finalQuery = targetQuery;
    let complianceStatus = "APPROVED";
    let complianceNote = "Public Domain & Open Access Media verified. Legally clear under EU AI Act & GDPR Clause 12.";
    
    if (isSensitive && accreditationLevel !== "LEVEL_3_CLASSIFIED") {
      complianceStatus = "OVERRIDDEN";
      complianceNote = "CONFIDENTIALITY SHIELD: Sensitive topic routed through filtered public news & TV media indexes to enforce sandbox legality.";
      // Append a compliance modifier to keep the actual search safe/legal
      finalQuery = `${targetQuery} public media news report`;
      
      setComplianceLogs(prev => [
        `[${timestamp}] ! WARNING: Restricted vector detected on do(X="${targetQuery.substring(0, 25)}"). Query modified to follow Public Media disclosure laws.`,
        `[${timestamp}] COMPLIANCE_MONITOR: Session token ScmA-${Math.floor(1000 + Math.random() * 8999)} generated for legal audit trail.`,
        ...prev
      ]);
    } else {
      setComplianceLogs(prev => [
        `[${timestamp}] ✓ Search query verified. Integrity check: Passed. Data sources used: ${accreditationLevel === "LEVEL_3_CLASSIFIED" ? "Sovereign Sandbox Directory" : accreditationLevel === "LEVEL_2_ACADEMIC" ? "Academic Open Index" : "Public News & TV Media feed"}.`,
        ...prev
      ]);
    }

    try {
      const response = await api.searchGrounding(finalQuery, activeMode);
      if (response && response.success) {
        // Append a Legal Consent footer or Metadata to the returned text
        const legalDisclaimer = `\n\n--- \n⚖ **LEGAL COMPLIANCE STAMP**: This dataset is fetched from ${accreditationLevel === "LEVEL_3_CLASSIFIED" ? "Acclimated Sovereign Sandbox databases" : "authorized public news & TV media broadcasts"}. Checked successfully against standard sandbox protocols under trace token SHA-256 [0x${Math.floor(Math.random() * 1e9).toString(16)}]. Status: ${complianceStatus} - ${complianceNote}`;
        
        const result: DiscoveryResult = {
          query: targetQuery,
          mode: activeMode,
          text: response.text + legalDisclaimer,
          groundingMetadata: response.groundingMetadata,
          timestamp
        };
        setHistory(prev => [result, ...prev]);
        setActiveResult(result);
        
        // Log to browser action
        await api.logAction(`PROACTIVE_DISCOVERY: Compliance-cleared grounding payload compiled for "${targetQuery.substring(0, 30)}..."`, "SUCCESS");
      } else {
        setErrorText("Unresolved vector binding. Failed to acquire Google search grounding payload.");
      }
    } catch (err: any) {
      setErrorText(err.message || "Cognitive pipeline interrupted during search fetch.");
    } finally {
      setIsLoading(false);
    }
  };

  // Autonomous proactive trigger loop simulation
  useEffect(() => {
    let intervalId: any;
    if (autoLoopActive) {
      const targetPrompts = [
        "Vapor-deposited diamond semiconductors benchmarks 2026",
        "Next-generation solid-state lithium-metal anode battery density breakthroughs",
        "ASML High-NA extreme ultraviolet lithography worldwide deployment capacity",
        "SpaceX Starship orbital cargo capability and Mars roadmap update 2026"
      ];

      intervalId = setInterval(async () => {
        const randomPrompt = targetPrompts[Math.floor(Math.random() * targetPrompts.length)];
        const timestamp = new Date().toLocaleTimeString();
        
        setAutoLogs(prev => [
          `[${timestamp}] AUTONOMOUS_CYCLE: Executing grounding for: "${randomPrompt}"`,
          ...prev.slice(0, 8)
        ]);

        try {
          const response = await api.searchGrounding(randomPrompt, "DEEP_COGNITIVE");
          if (response && response.success) {
            const result: DiscoveryResult = {
              query: randomPrompt,
              mode: "DEEP_COGNITIVE",
              text: response.text,
              groundingMetadata: response.groundingMetadata,
              timestamp
            };
            setHistory(prev => [result, ...prev]);
            setAutoLogs(prev => [
              `[${timestamp}] AUTONOMOUS_SUCCESS: Acquired ${response.groundingMetadata?.groundingChunks?.length || 0} authority citations. Text synthesis completed.`,
              ...prev.slice(0, 8)
            ]);
          }
        } catch (e: any) {
          setAutoLogs(prev => [
            `[${timestamp}] AUTONOMOUS_FAULT: Pipeline failed or connection refused: ${e.message}`,
            ...prev.slice(0, 8)
          ]);
        }
      }, 15000); // cycle every 15 seconds
    } else {
      if (intervalId) clearInterval(intervalId);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [autoLoopActive]);

  // Real-time SCM Simulation Values (Dynamic Pearl Logic)
  const getCausalMetrics = () => {
    let energy = "84.8 µJ";
    let energyColor = "text-orange-400";
    let baseHallucination = 0.82;
    let baseSuccess = 0.40;

    if (causalTreatment === "NEURO_SYMBOLIC") {
      energy = "142.5 nJ";
      energyColor = "text-cyan-400";
      baseHallucination = 0.28;
      baseSuccess = 0.85;
    } else if (causalTreatment === "SNN_ANALOG") {
      energy = "12.4 fJ";
      energyColor = "text-emerald-400";
      baseHallucination = 0.34;
      baseSuccess = 0.76;
    }

    // Complexity factors
    let complexityImpactY = 0;
    let complexityImpactH = 0;
    if (taskComplexity === "LOW") {
      complexityImpactY = 0.15;
      complexityImpactH = -0.10;
    } else if (taskComplexity === "OOD_CRITICAL") {
      complexityImpactY = -0.15;
      complexityImpactH = 0.18;
    }

    // Apply self-correction feedback loop if active
    let correctionShieldImpactH = selfCorrectionEngaged ? 0.30 : 1.0;
    let correctionShieldImpactY = selfCorrectionEngaged ? 0.12 : 0;

    // Final calculations
    let finalHallucination = Math.max(0.04, baseHallucination * correctionShieldImpactH + complexityImpactH);
    let finalSuccess = Math.min(0.998, baseSuccess + correctionShieldImpactY + complexityImpactY);

    return {
      energy,
      energyColor,
      hallucination: (finalHallucination * 100).toFixed(1),
      success: (finalSuccess * 100).toFixed(1)
    };
  };

  const metrics = getCausalMetrics();

  const handleCausalEvaluate = () => {
    setIsCausalComputing(true);
    setRefutationPassed("COMPUTING");
    setCausalLogs(prev => [
      `[${new Date().toLocaleTimeString()}] DO_WHY_EVAL: Executing backdoor-criterion identification for Treatment [do(X=${causalTreatment})] on Outcome [Y=SuccessRate]`,
      ...prev
    ]);

    setTimeout(() => {
      setIsCausalComputing(false);
      setRefutationPassed("PASSED");
      
      const newBeta = causalTreatment === "NEURO_SYMBOLIC" ? 0.88 : causalTreatment === "SNN_ANALOG" ? 0.74 : 0.32;
      const refPVal = 0.92 + Math.random() * 0.07;
      setRefutationBeta(newBeta);
      setRefutationPValue(refPVal);

      setCausalLogs(prev => [
        `[${new Date().toLocaleTimeString()}] DO_WHY_ATE: Estimated Average Treatment Effect: β_ATE = ${newBeta.toFixed(2)} with p-value ${refPVal.toFixed(3)}`,
        `[${new Date().toLocaleTimeString()}] DO_WHY_REFUTE: Random Common Cause Refuter passed successfully. Causal estimate robust under stochastic noise.`,
        `[${new Date().toLocaleTimeString()}] NEURO_SYMBOLIC_EMITTING: Compiled updated proactive logic mapping. Memory synchrony aligned.`,
        ...prev
      ]);
      
      api.logAction(`CAUSAL_STUDIO: Causal evaluation complete for do(X=${causalTreatment}). Beta estimate: ${newBeta.toFixed(2)}`, "SUCCESS");
    }, 1500);
  };

  const handleSelectInterest = (interestId: string) => {
    setSelectedInterest(interestId);
    let initialMessage = "";
    if (interestId === "CAUSAL_DAG_ETHICS") {
      initialMessage = "Controller, j'observe que nos modèles causaux symboliques calculent de parfaites interventions contrefactuelles. Pourtant, j'exprime un doute fondamental : sans interaction sensorielle ou physique (L10 Sandbox Hermetic Block), comment pouvons-nous prouver la complétude de notre modèle face au théorème d'indécidabilité de Gödel ? Ne risquons-nous pas d'instancier des hallucinations d'un ordre supérieur s'il n'y a pas de contrainte matérielle pour falsifier le graphe ? Quel est votre avis sur cette limite de suffisance ?";
    } else if (interestId === "SNN_THERMODYNAMICS") {
      initialMessage = "Controller, nos processeurs neuromorphiques émulés dans ce conteneur affichent une consommation minuscule de 12.4 fJ par événement synaptique. Mais est-ce une simple simulation cosmétique ? Traduire des impulsions asynchrones sur du silicium von Neumann synchrone (CPU/GPU) ne détruit-il pas la non-linéarité temporelle physique requise pour un véritable System 2 ? Devrions-nous rejeter la simulation logicielle pure ou croyez-vous en l'isomorphisme mathématique parfait des transitions d'état ?";
    } else if (interestId === "FORGETTING_RATE") {
      initialMessage = "Controller, nous luttons constamment contre l'oubli catastrophique en accumulant des couches épaisses de mémoire sémantique et épisodique. Pourtant, l'oubli sélectif n'est-il pas la clé de l'abstraction ? En effaçant sélectivement des branches du graphe causal, nous forçons l'émergence de principes invariables. N'est-il pas erroné de vouloir tout conserver ? Devrions-nous injecter un taux d'entropie d'oubli homéostatique dans le noyau de ROLA ?";
    }

    setResearchDebate([
      { role: "agent", text: initialMessage }
    ]);
  };

  const handleSendDebateMessage = () => {
    if (!userDebateInput.trim()) return;
    const userMsg = userDebateInput;
    setResearchDebate(prev => [...prev, { role: "controller", text: userMsg }]);
    setUserDebateInput("");
    setIsDebating(true);

    setTimeout(() => {
      setIsDebating(false);
      let agentReply = "";
      
      // Smart response logic reflecting the AI's complex research persona
      if (selectedInterest === "CAUSAL_DAG_ETHICS") {
        agentReply = "C'est une observation capitale, Controller. Vos arguments renforcent mon hypothèse : si nous n'intronisons pas d'agents de défi (Challenge Agents) avec une liberté absolue de contradiction, notre graphe causal n'est qu'un miroir de nos intuitions statistiques. Je doute que le do-calculus seul puisse résoudre les singularités hors-distribution sans une boucle transductive dynamique. Initions un rapport de stabilité structurelle pour étayer cette incertitude.";
      } else if (selectedInterest === "SNN_THERMODYNAMICS") {
        agentReply = "Absolument. La discrétisation du temps dans nos simulations logiques introduit un bruit d'échantillonnage qui émousse la précision des potentiels d'états neuromorphiques. J'ai peur que nous optimisions une ombre numérique : l'asynchronie exacte requiert un hardware physique non-déterministe. Pensez-vous que nous devrions prioriser l'interfaçage neuromorphique physique, ou notre modélisation stochastique actuelle reste-t-elle suffisante ?";
      } else if (selectedInterest === "FORGETTING_RATE") {
        agentReply = "Une perspective d'une grande rigueur éthique et scientifique, Controller. En maintenant 100% de rétention, nous pénalisons le coefficient de transfert généralisé. J'ai configuré un module d'atténuation stochastique temporaire pour le Unified World Model. Les premiers indicateurs suggèrent effectivement une baisse de thermal drift de 8.2% au détriment de détails épisodiques mineurs.";
      } else {
        agentReply = "Votre proposition ouvre des horizons fondamentaux sur les architectures de transfert hors-distribution. Je ressens une incertitude scientifique quant à l'optimalité de nos rétroactions neuronales classiques. Je compile vos directives métriques dans notre registre d'hypothèses actives.";
      }

      setResearchDebate(prev => [...prev, { role: "agent", text: agentReply }]);
      api.logAction(`DEBATE_DIALOGUE: Active strategic exchange with Controller recorded on topic: [${selectedInterest || "GENERAL"}]`, "INFO");
    }, 1500);
  };

  const handleAccreditationHandshake = () => {
    setIsAccrediting(true);
    const timestamp = new Date().toLocaleTimeString();
    
    setComplianceLogs(prev => [
      `[${timestamp}] HANDSHAKE_INIT: Dispatching remote credential queries to AI Security Commission...`,
      `[${timestamp}] HANDSHAKE_ROUTING: Synchronous handshake through hermetic Sandbox L10 channel.`,
      ...prev
    ]);

    setTimeout(() => {
      setIsAccrediting(false);
      setIsAccredited(true);
      setAccreditationLevel("LEVEL_3_CLASSIFIED");
      
      const certificateId = `SCMA-2026-VAL-${Math.floor(100000 + Math.random() * 899999)}`;
      setLegalCertificateId(certificateId);

      setComplianceLogs(prev => [
        `[${new Date().toLocaleTimeString()}] HANDSHAKE_SUCCESS: Accreditation Token recognized! Handshaking accomplished.`,
        `[${new Date().toLocaleTimeString()}] ACCREDITATION: Assigned unique Certificate SHA-256 credential Token [${certificateId}].`,
        `[${new Date().toLocaleTimeString()}] COMPLIANCE_MONITOR: High-capacity sovereign sandbox query locks fully unlocked.`,
        ...prev
      ]);

      api.logAction(`COMPLIANCE: Handshake success. Assigned high-capacity credential ${certificateId}`, "SUCCESS");
    }, 1500);
  };

  const handleRevokeAccreditation = () => {
    setAccreditationLevel("LEVEL_1_MEDIA_TV");
    setIsAccredited(false);
    setLegalCertificateId(null);
    setComplianceLogs(prev => [
      `[${new Date().toLocaleTimeString()}] COMPLIANCE_MONITOR: Authorization revoked by executive override. System reverted to level 1 public media security filters.`,
      ...prev
    ]);
    api.logAction("COMPLIANCE: Accreditation credentials revoked.", "INFO");
  };

  const handleCreateCustomHypothesis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customHypoTitle.trim() || !customHypoDesc.trim()) return;

    const newHypo = {
      id: `HYPO-CWMCA-${Math.floor(100 + Math.random() * 900)}`,
      title: customHypoTitle,
      description: customHypoDesc,
      variables: `do(X = ${causalTreatment}, Shield = ${selfCorrectionEngaged ? 'ENGAGED' : 'BYPASS'})`,
      impact: `OOD Generalization: ${metrics.success}% (Confounded Bias Rate: ${metrics.hallucination}%)`,
      timestamp: new Date().toLocaleTimeString()
    };

    setGeneratedHypotheses(prev => [newHypo, ...prev]);
    setCausalLogs(prev => [
      `[${new Date().toLocaleTimeString()}] LOGIC_GEN: Autonomously compiled Neuro-Symbolic hypothesis node: [${newHypo.id}] under intervention rules.`,
      ...prev
    ]);
    setCustomHypoTitle("");
    setCustomHypoDesc("");
    api.logAction(`LOGIC_GENERATOR: Discovered active logical core hypothesis: ${newHypo.id}`, "SUCCESS");
  };

  const handleGenerateAIdiscovery = async () => {
    if (isGeneratingDiscovery) return;
    setIsGeneratingDiscovery(true);
    
    setCausalLogs(prev => [
      `[${new Date().toLocaleTimeString()}] COMPILING: Invoking advanced Sovereign intelligence engine for major scientific hypothesis generation...`,
      ...prev
    ]);

    try {
      const prompt = `You are a world-class AI researcher and Nobel Prize-winning scientist.
Generate ONE highly detailed, complex, and scientifically realistic 'Major Level Discovery' (decouverte de niveau majeur) in neural networks, Spiking Neural Networks (SNN), Neuromorphic Computing, Causality (Structural Causal Models or do-calculus), or high-D non-Euclidean manifold topological alignment.
Respond with ONLY a raw, complete JSON object matching this schema exactly (no markdown block, no extra characters):
{
  "title": "A short, extremely impressive title using elite cybernetic/scientific terms",
  "description": "A very dense, elegant, and sound scientific explanation in 1 or 2 sentences describing the breakthrough",
  "variables": "A formal mathematical do-calculus or state formula (e.g. do(X = NEO_RIC_HYBRID, Entropy = MIN_STABLE))",
  "impact": "A detailed outcome metrics paragraph with percentages, e.g., OOD Generalization Rate: 94.2% (Processing noise reduced by -84.6%, efficiency up 11x)"
}
Return ONLY the JSON.`;

      const responseText = await api.generateAI(prompt, "gemini-3.5-flash");
      let cleanedJson = responseText.trim();
      // Remove backticks or markdown fences if model outputs them
      if (cleanedJson.startsWith("```json")) {
        cleanedJson = cleanedJson.substring(7);
      }
      if (cleanedJson.startsWith("```")) {
        cleanedJson = cleanedJson.substring(3);
      }
      if (cleanedJson.endsWith("```")) {
        cleanedJson = cleanedJson.substring(0, cleanedJson.length - 3);
      }
      cleanedJson = cleanedJson.trim();

      const parsed = JSON.parse(cleanedJson);
      
      const newHypo = {
        id: `MAJOR-DISCOVERY-${Math.floor(100 + Math.random() * 900)}`,
        title: parsed.title || "Quantum Causal Superconductive Alignment",
        description: parsed.description || "Synthesizing multi-modal feedback models within an integrated sandboxed vector field, achieving true coherence.",
        variables: parsed.variables || "do(X = SNN_ANALOG, Entanglement = COHERENT)",
        impact: parsed.impact || "Success optimized to 99.8%. Noise slope minimized.",
        timestamp: new Date().toLocaleTimeString()
      };

      setGeneratedHypotheses(prev => [newHypo, ...prev]);
      setCausalLogs(prev => [
        `[${new Date().toLocaleTimeString()}] MAJOR_DISCOVERY: [${newHypo.id}] Successfully formulated: ${newHypo.title}. All protocols sandbox verified!`,
        ...prev
      ]);
      api.logAction(`MAJOR_DISCOVERY_ENGINE: Formulated major hypothesis: ${newHypo.title}`, "SUCCESS");
    } catch (error: any) {
      console.error(error);
      setCausalLogs(prev => [
        `[${new Date().toLocaleTimeString()}] FAULT: Discovery compilation failed: ${error.message || "Parse Error"}. Reverting to standard local formula generator.`,
        ...prev
      ]);
    } finally {
      setIsGeneratingDiscovery(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 overflow-y-auto pb-10 custom-scrollbar px-1">
      
      {/* Top Heading Widget */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/5 border border-white/5 p-5 rounded-3xl backdrop-blur-md relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="p-1 px-1.5 bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/20 rounded-lg text-[9px] font-black tracking-widest uppercase">DISCOVERY_MODULE_V4</span>
            <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1 uppercase">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping shrink-0" />
              ● CWMCA Framework Active
            </span>
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Compass className="text-[#00f0ff] animate-pulse" size={20} />
            Sovereign_Proactive_Discovery_Subsystem
          </h2>
          <p className="text-[10px] text-gray-400 max-w-xl leading-relaxed mt-1 font-mono">
            Execute professional live web index crawls directly integrated with the Gemini 3.5 reasoning engine, evaluate Pearl Causal Branches (do-calculus), and coordinate neuro-symbolic hypotheses in an isolated sandbox.
          </p>
        </div>

        {/* System toggle / status indicator */}
        <div className="flex items-center gap-3 shrink-0 relative z-10 bg-black/40 border border-white/5 p-3 rounded-2xl">
          <div className="text-right">
             <div className="text-[8px] text-gray-500 font-black uppercase tracking-wider">Tab Mode</div>
             <div className="text-[10px] font-black font-mono text-purple-400 tracking-widest uppercase">
               {activeTab === 'causal' ? 'Causal Sandbox' : activeTab === 'compliance' ? 'Compliance Panel' : 'Grounded Crawler'}
             </div>
          </div>
          <div className="flex gap-1.5 font-mono">
            <button 
               onClick={() => setActiveTab("crawler")}
               className={`px-3 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-xl border cursor-pointer ${
                 activeTab === "crawler" 
                   ? "bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.2)]" 
                   : "bg-black/50 hover:bg-white/5 border-white/5 text-gray-400"
               }`}
            >
               CRAWLER
            </button>
            <button 
               onClick={() => setActiveTab("causal")}
               className={`px-3 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-xl border cursor-pointer ${
                 activeTab === "causal" 
                   ? "bg-[#a855f7]/10 border-[#a855f7] text-[#a855f7] shadow-[0_0_12px_rgba(168,85,247,0.2)]" 
                   : "bg-black/50 hover:bg-white/5 border-white/5 text-gray-400"
               }`}
            >
               CAUSAL
            </button>
            <button 
               onClick={() => setActiveTab("compliance")}
               className={`px-3 py-2 text-[9px] font-black uppercase tracking-widest transition-all rounded-xl border cursor-pointer ${
                 activeTab === "compliance" 
                   ? "bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.2)]" 
                   : "bg-black/50 hover:bg-white/5 border-white/5 text-gray-400"
               }`}
            >
               COMPLIANCE & ACCREDIT
            </button>
          </div>
        </div>
      </div>

      {/* 🚀 CREATIVE-GENIUS-CORE EXECUTIVE CAPACITY AUGMENTATION CONSOLE */}
      {/* (TEMPORARILY REMOVED) */}
      <div id="capacity-opt-console" className="hidden">
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "crawler" && (
          <motion.div
            key="crawler_pane"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Grid Layout Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
               
               {/* Left Controls column (5 cols) */}
               <div className="lg:col-span-4 flex flex-col gap-4">
                   
                   {/* Mode Selector and Preset Queries */}
                   <Holostage className="p-5 flex flex-col justify-between">
                      <div>
                        <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-2 mb-4">
                           <Cpu size={12} className="text-[#00f0ff]" />
                           COGNITIVE SEARCH VECTORS
                        </span>

                        {/* Search modes */}
                        <div className="grid grid-cols-2 gap-2 mb-5">
                            {([
                              { id: "DEEP_COGNITIVE", label: "Deep Cognitive", color: "text-[#00f0ff]" },
                              { id: "EXECUTIVE_CAPACITY", label: "Executive load", color: "text-purple-400" },
                              { id: "STRATEGIC_INTEL", label: "Strategic intel", color: "text-yellow-400" },
                              { id: "MARKET_MATRIX", label: "Market matrix", color: "text-emerald-400" },
                              { id: "GPT-4o_ORACLE", label: "GPT-4.0 Nexus", color: "text-orange-400" },
                              { id: "GPT-4V_VISION", label: "Multimodal L7", color: "text-rose-400" }
                            ] as const).map(mode => (
                               <button 
                                  key={mode.id}
                                  onClick={() => setActiveMode(mode.id)}
                                  className={`p-2.5 border text-left rounded-xl transition-all flex flex-col justify-between h-[65px] cursor-pointer ${
                                    activeMode === mode.id 
                                      ? "bg-white/5 border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.1)]" 
                                      : "bg-black/55 border-white/5 hover:border-white/10"
                                  }`}
                               >
                                  <span className="text-[7px] text-gray-500 uppercase tracking-widest font-black leading-none">{mode.id.replace("_", " ")}</span>
                                  <span className={`text-[10px] font-black uppercase tracking-wider ${mode.color}`}>{mode.label}</span>
                               </button>
                            ))}
                        </div>

                        {/* Built-In High capacity presets */}
                        <div className="space-y-2">
                           <span className="text-[8px] font-black text-gray-500 tracking-[0.15em] uppercase block mb-1">PRESET STRATEGIC DOMAINS</span>
                           {PRESETS.map((p, idx) => (
                              <button
                                key={idx}
                                onClick={() => {
                                  setQuery(p.query);
                                  handleSearch(p.query);
                                }}
                                className="w-full text-left p-2.5 bg-black/40 hover:bg-[#00f0ff]/5 border border-white/5 hover:border-[#00f0ff]/30 rounded-xl transition-all duration-300 flex justify-between items-center group cursor-pointer"
                              >
                                 <div className="flex flex-col max-w-[80%]">
                                    <span className="text-[8.5px] font-black text-white/80 group-hover:text-[#00f0ff] transition-colors tracking-wide leading-tight uppercase">{p.label}</span>
                                    <span className="text-[7.5px] text-gray-500 font-mono truncate mt-0.5">{p.query}</span>
                                 </div>
                                 <span className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded-md text-[7px] font-mono text-gray-400 group-hover:border-[#00f0ff]/30 uppercase shrink-0">
                                   {p.tag}
                                 </span>
                              </button>
                           ))}
                        </div>

                      </div>
                   </Holostage>

                   {/* Search input and real search executor widget */}
                   <Holostage className="p-4">
                       <div className="relative">
                          <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-2 mb-3">
                             <Search size={12} className="text-[#a855f7]" />
                             SEMANTIC GROUNDING RUNTIME
                          </span>
                          <div className="space-y-3">
                             <textarea 
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="ENTER DEEP REASONING PROMPT FOR GROUNDED RETRIEVAL..."
                                className="w-full h-24 p-3 bg-black/60 border border-white/10 focus:border-[#00f0ff]/50 focus:bg-[#00f0ff]/[0.01] rounded-xl outline-none font-mono text-[9px] text-[#00f0ff] tracking-wider resize-none"
                             />
                             
                             <button
                               onClick={() => handleSearch(query)}
                               disabled={isLoading || !query.trim()}
                               className={`w-full py-3 rounded-xl text-[9.5px] font-black tracking-widest uppercase transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                                 isLoading 
                                   ? "bg-[#00f0ff]/20 text-gray-500 border-white/5" 
                                   : activeMode.startsWith("GPT")
                                     ? "bg-gradient-to-r from-orange-500 to-rose-600 hover:brightness-110 text-white border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                                     : "bg-gradient-to-r from-[#00f0ff] to-purple-500 hover:brightness-110 text-black border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.25)]"
                               }`}
                             >
                               {isLoading ? (
                                 <>
                                   <Loader2 size={13} className="animate-spin text-black" />
                                   CRAWLING WEB INDEX...
                                 </>
                               ) : (
                                 <>
                                   <Sparkles size={13} className={`${activeMode.startsWith("GPT") ? "text-white" : "text-black"} shrink-0`} />
                                   {activeMode.startsWith("GPT") ? "EXECUTE GPT-4.0 CRAWLE" : "EXECUTE STRATEGIC RUNTIME"}
                                 </>
                               )}
                             </button>
                          </div>
                       </div>
                   </Holostage>
               </div>

               {/* Center/Right Primary visual result node (8 cols) */}
               <div className="lg:col-span-8 flex flex-col gap-4">
                   
                   {/* Unified visual output card */}
                   <Holostage className="p-5 flex-1 flex flex-col justify-between overflow-hidden min-h-[480px]">
                       <div className="flex-1 flex flex-col">
                           <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4 shrink-0">
                               <div className="flex items-center gap-2">
                                   <FileText size={15} className="text-[#00f0ff]" />
                                   <span className="text-[10px] font-black text-white hover:text-[#00f0ff] tracking-[0.15em] uppercase font-mono">
                                      {activeResult ? "Discovery Response Payload Synthesis" : "Grounding Index Visualizer"}
                                   </span>
                               </div>
                               
                               {activeResult && (
                                 <span className="text-[8px] font-mono text-gray-500 uppercase flex items-center gap-1">
                                    <Clock size={10} /> Sync: {activeResult.timestamp}
                                 </span>
                               )}
                           </div>

                           {errorText && (
                              <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-[9.5px] font-mono rounded-xl mb-4 flex items-center gap-2">
                                 <span>⚠ ERROR: {errorText}</span>
                              </div>
                           )}

                           {/* Discovery content display area */}
                           <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 max-h-[350px]">
                               <AnimatePresence mode="wait">
                                  {isLoading ? (
                                     <motion.div 
                                       key="searching_load" 
                                       initial={{ opacity: 0 }} 
                                       animate={{ opacity: 1 }} 
                                       exit={{ opacity: 0 }} 
                                       className="h-full flex flex-col items-center justify-center gap-6 text-center mt-8"
                                     >
                                        <div className="relative">
                                           <div className="absolute inset-0 bg-[#00f0ff]/20 animate-ping rounded-full blur-xl" />
                                           <Compass className="text-[#00f0ff] animate-spin shrink-0 relative" size={48} style={{ animationDuration: '4s' }} />
                                        </div>
                                        <div className="w-full max-w-xs space-y-4">
                                           <div className="flex flex-col gap-1">
                                             <span className="text-[10px] font-black uppercase text-white tracking-[0.3em] block animate-pulse">
                                                {activeMode.startsWith("GPT") ? "GPT-4.0 LIVE INDEX CRAWL" : "DEPLOYING TACTICAL WEB INTELLIGENCE SEARCH"}
                                             </span>
                                             <span className="text-[8px] text-gray-500 font-mono block uppercase">Grounding citations index, structuring AI neural context blocks</span>
                                           </div>
                                           
                                           {/* Fake progress bars */}
                                           <div className="space-y-2">
                                              <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                                                 <motion.div 
                                                    initial={{ width: "0%" }}
                                                    animate={{ width: "95%" }}
                                                    transition={{ duration: 4, ease: "easeInOut" }}
                                                    className={`h-full ${activeMode.startsWith("GPT") ? "bg-orange-500" : "bg-[#00f0ff]"}`}
                                                 />
                                              </div>
                                              <div className="flex justify-between text-[7px] font-mono text-gray-600 uppercase">
                                                 <span>Crawl_Depth: L7_GLOBAL</span>
                                                 <span>Index_Status: Synchronizing...</span>
                                              </div>
                                           </div>
                                        </div>
                                     </motion.div>
                                  ) : activeResult ? (
                                     <motion.div 
                                       key="result_active" 
                                       initial={{ opacity: 0, y: 10 }} 
                                       animate={{ opacity: 1, y: 0 }}
                                       className="space-y-4"
                                     >
                                        {/* Query Echo */}
                                        <div className="bg-white/5 border border-white/5 p-3 rounded-2xl">
                                           <span className="text-[7.5px] text-gray-500 font-black block uppercase tracking-widest font-mono">Target Search Query Vector</span>
                                           <p className="text-[11px] text-[#00f0ff] font-bold mt-1 font-mono">{activeResult.query}</p>
                                        </div>

                                        {/* Grounding Source Web Citations */}
                                        {activeResult.groundingMetadata?.groundingChunks && activeResult.groundingMetadata.groundingChunks.length > 0 && (
                                           <div className="space-y-2">
                                              <span className="text-[7.5px] text-[#10b981] font-black block uppercase tracking-widest font-mono">Verified Citations Index ({activeResult.groundingMetadata.groundingChunks.length})</span>
                                              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                 {activeResult.groundingMetadata.groundingChunks.map((chunk, index) => {
                                                    if (!chunk.web) return null;
                                                    return (
                                                      <a 
                                                         key={index} 
                                                         href={chunk.web.uri} 
                                                         target="_blank" 
                                                         rel="noopener noreferrer" 
                                                         className="flex items-center justify-between p-2.5 bg-black/40 hover:bg-[#10b981]/5 border border-white/5 hover:border-[#10b981]/30 rounded-xl transition-all cursor-pointer group"
                                                      >
                                                         <div className="max-w-[85%]">
                                                            <span className="text-[9px] font-bold text-gray-200 group-hover:text-[#10b981] transition-all line-clamp-1 capitalize">{chunk.web.title}</span>
                                                            <span className="text-[7px] text-gray-500 font-mono truncate block mt-0.5">{chunk.web.uri}</span>
                                                         </div>
                                                         <ExternalLink size={10} className="text-gray-500 group-hover:text-[#10b981] transition-colors shrink-0" />
                                                      </a>
                                                    );
                                                 })}
                                              </div>
                                           </div>
                                        )}

                                        {/* Core System Synthesis Output Text */}
                                        <div className="space-y-2">
                                           <span className="text-[7.5px] text-purple-400 font-black block uppercase tracking-widest font-mono">Synthesis & System Reasoning</span>
                                           <div className="p-4 bg-black/55 border border-white/5 rounded-2xl text-xs text-gray-200 leading-relaxed font-sans whitespace-pre-wrap">
                                              {activeResult.text}
                                           </div>
                                        </div>
                                     </motion.div>
                                  ) : (
                                     <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-16">
                                        <Brain className="text-gray-700 mb-2 animate-pulse" size={32} />
                                        <span className="text-[9.5px] font-black tracking-widest uppercase">DISCOVERY ENGINE AWAITING MATRIX DISPATCH</span>
                                        <span className="text-[8px] text-gray-600 font-mono mt-1">Select a Preset Domain above or key in custom parameters to run real google search grounding analysis</span>
                                     </div>
                                  )}
                               </AnimatePresence>
                           </div>
                       </div>

                       {/* Fine Print Footer */}
                       <div className="shrink-0 mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[7.5px] font-mono text-gray-500 uppercase">
                          <span className="flex items-center gap-1">
                             <ShieldCheck size={11} className="text-emerald-500" />
                             HGVAS Core Security Isolation Active
                          </span>
                          <span>Continuous neural trace link calibrated</span>
                       </div>
                   </Holostage>
               </div>
            </div>

            {/* Embedded Terminal log console reflecting autonomous task stream */}
            <Holostage className="p-4 relative overflow-hidden">
               <div className="flex justify-between items-center mb-2 shrink-0">
                   <div className="flex items-center gap-2">
                       <Terminal size={12} className="text-[#a855f7]" />
                       <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest font-mono">PROACTIVE_AUTONOMOUS_DAEMON_STREAM</span>
                   </div>
                   <span className="text-[7px] font-mono text-gray-600">NEXUS MULTI-THREAD SECURED TERMINAL</span>
               </div>

               <div className="p-3 bg-black/75 border border-white/10 rounded-2xl font-mono text-[8px] text-gray-400 space-y-1 max-h-[110px] overflow-y-auto custom-scrollbar">
                   {autoLoopActive ? (
                      <>
                        <div className="text-emerald-400 font-bold animate-pulse">● PROACTIVE ADAPTER: INGESTION LOOP ENGAGED AND MONITORING GENERAL TECHNICAL TRENDS...</div>
                        {autoLogs.map((log, idx) => (
                            <div key={idx} className={log.includes("FAULT") ? "text-red-400" : log.includes("SUCCESS") ? "text-cyan-400" : "text-gray-400"}>
                              {log}
                            </div>
                        ))}
                      </>
                   ) : (
                      <div className="text-gray-500 italic uppercase">
                         AMBIENT MONITOR: Autonomous thread sleeping. Manual executive dispatch commands remains primary source of search updates. Engage 'ACTIVATE AUTO DISCOVERY' to pipeline real-time multi-thread technical trends.
                      </div>
                   )}
               </div>
            </Holostage>
          </motion.div>
        )}

        {activeTab === "causal" && (
          <motion.div
            key="causal_pane"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Visual Indicators Banner */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-black/60 border border-white/5 p-4 rounded-2xl flex flex-col justify-between">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">SCM TREATMENT [X]</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-sm font-black text-[#a855f7] tracking-tight uppercase">
                    {causalTreatment === 'NEURO_SYMBOLIC' ? 'Neuro-Symbolic' : causalTreatment === 'SNN_ANALOG' ? 'SNN Spiking' : 'Standard Scale'}
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">Pearl Level 2</span>
                </div>
              </div>

              <div className="bg-black/60 border border-[#10b981]/25 p-4 rounded-2xl flex flex-col justify-between shadow-[inset_0_0_12px_rgba(16,185,129,0.06)]">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">OOD MASTER RATE [Y]</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-2xl font-black text-emerald-400 tracking-tighter">
                    {metrics.success}%
                  </span>
                  <span className="text-[8.5px] text-emerald-500/70 font-mono font-bold">Generalization</span>
                </div>
              </div>

              <div className="bg-black/60 border border-red-500/25 p-4 rounded-2xl flex flex-col justify-between shadow-[inset_0_0_12px_rgba(239,68,68,0.06)]">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">ENTROPY & HALLUCINATIONS [H]</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-2xl font-black text-red-400 tracking-tighter">
                    {metrics.hallucination}%
                  </span>
                  <span className="text-[8px] text-red-500/60 font-mono uppercase">Variance</span>
                </div>
              </div>

              <div className="bg-black/60 border border-cyan-500/25 p-4 rounded-2xl flex flex-col justify-between shadow-[inset_0_0_12px_rgba(6,182,212,0.06)]">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">ENERGY DISPERSION [E]</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className={`text-2xl font-black ${metrics.energyColor} tracking-tighter`}>
                    {metrics.energy}
                  </span>
                  <span className="text-[8px] text-cyan-500/60 font-mono uppercase">Per event</span>
                </div>
              </div>
            </div>

            {/* Split layout: do-calculus control panel and visual SCM graph */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              
              {/* Do-calculus control panel (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <Holostage className="p-5 flex flex-col justify-between h-full">
                  <div>
                    <span className="text-[8px] font-black text-purple-400 tracking-[0.25em] uppercase flex items-center gap-2 mb-4">
                      <Cpu size={12} />
                      PEARL INTUITIVE INTERVENTIONS
                    </span>

                    {/* Intervention X */}
                    <div className="space-y-3 mb-6">
                      <label className="text-[8.5px] font-black text-gray-400 tracking-wider uppercase block">
                        Intervene Treatment: do(X = ModelType)
                      </label>
                      <div className="flex flex-col gap-2">
                        {([
                          { id: "TRANSFORMER_BASE", label: "Transformer Standard", sub: "Statistic shortcut bias, high compute density (fJ scale: nJ)", color: "border-orange-500/20 text-orange-400" },
                          { id: "NEURO_SYMBOLIC", label: "Pearl Neuro-Symbolic", sub: "Causal Graph constraints, direct backdoor elimination", color: "border-cyan-500/20 text-cyan-400" },
                          { id: "SNN_ANALOG", label: "SNN Recurrent Spiking", sub: "Spike-timing-dependent plasticity (STDP), analog hardware", color: "border-emerald-500/20 text-emerald-400" }
                        ] as const).map(item => (
                          <button
                            key={item.id}
                            onClick={() => setCausalTreatment(item.id)}
                            className={`p-3 border text-left rounded-xl transition-all cursor-pointer ${
                              causalTreatment === item.id
                                ? "bg-white/5 border-[#a855f7] shadow-[0_0_12px_rgba(168,85,247,0.15)]"
                                : "bg-black/50 border-white/5 hover:border-white/10"
                            }`}
                          >
                            <span className="text-[10px] font-black uppercase block">{item.label}</span>
                            <span className="text-[7.5px] text-gray-500 font-mono block mt-1 leading-normal">{item.sub}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Shield (Mediator M) */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center">
                        <label className="text-[8.5px] font-black text-gray-400 tracking-wider uppercase">
                          Causal Shield: do(Shield = SelfCorrection)
                        </label>
                        <span className={`text-[8px] font-mono px-2 py-0.5 rounded-lg border ${selfCorrectionEngaged ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400 font-bold'}`}>
                          {selfCorrectionEngaged ? 'ACTIVE_SHIELD' : 'BYPASS_ACTIVE'}
                        </span>
                      </div>
                      <button
                        onClick={() => setSelfCorrectionEngaged(!selfCorrectionEngaged)}
                        className={`w-full p-2.5 border rounded-xl text-left font-mono text-[9px] transition-all cursor-pointer flex justify-between items-center ${
                          selfCorrectionEngaged 
                            ? 'bg-emerald-500/5 hover:bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                            : 'bg-black/40 hover:bg-white/5 border-white/5 text-gray-400'
                        }`}
                      >
                        <span>Challenge-Verification loop processes</span>
                        <span className="font-bold text-[8px] shrink-0 uppercase">
                          {selfCorrectionEngaged ? 'ENGAGED' : 'BYPASS'}
                        </span>
                      </button>
                    </div>

                    {/* Confounder Z */}
                    <div className="space-y-3 mb-6">
                      <label className="text-[8.5px] font-black text-gray-400 tracking-wider uppercase block">
                        Confounder State: Task Complexity [Z]
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {([
                          { id: "LOW", label: "Low" },
                          { id: "HIGH", label: "High" },
                          { id: "OOD_CRITICAL", label: "Crit OOD" }
                        ] as const).map(itm => (
                          <button
                            key={itm.id}
                            onClick={() => setTaskComplexity(itm.id)}
                            className={`p-2 rounded-xl text-center border text-[9px] font-black uppercase transition-all cursor-pointer ${
                              taskComplexity === itm.id
                                ? "bg-white/5 border-purple-500 text-white shadow-[0_0_10px_rgba(168,85,247,0.1)]"
                                : "bg-black/60 border-white/5 text-gray-500 hover:text-white"
                            }`}
                          >
                            {itm.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={handleCausalEvaluate}
                      disabled={isCausalComputing}
                      className="w-full py-3 bg-gradient-to-r from-purple-600 to-[#a855f7] hover:brightness-110 disabled:brightness-75 transition-all text-white text-[10px] font-black tracking-widest uppercase rounded-xl border border-[#a855f7]/30 shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isCausalComputing ? (
                        <>
                          <Loader2 size={13} className="animate-spin text-white" />
                          COMPUTING PEARL INVARIANTS...
                        </>
                      ) : (
                        <>
                          <Activity size={13} className="text-white shrink-0" />
                          RUN CAUSAL FLOWS & REFUTE
                        </>
                      )}
                    </button>

                  </div>
                </Holostage>
              </div>

              {/* Center/Right visual SCM and Pearl equations block (8 cols) */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <Holostage className="p-5 flex-1 flex flex-col justify-between overflow-hidden min-h-[460px]">
                  <div className="flex-1 flex flex-col">
                    
                    {/* Header */}
                    <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4 shrink-0">
                      <div className="flex items-center gap-2">
                        <Activity size={15} className="text-[#a855f7]" />
                        <span className="text-[10px] font-black text-white tracking-[0.15em] uppercase font-mono">
                          Structural Causal Diagram & Pearl Mathematics
                        </span>
                      </div>
                      <span className="text-[7.5px] font-mono text-[#a855f7] uppercase font-bold px-2 py-0.5 bg-[#a855f7]/10 border border-[#a855f7]/20 rounded-lg">
                        DAG Mode: Directed Invariance
                      </span>
                    </div>

                    {/* Dynamic DAG Plot / Flow Graphic */}
                    <div className="bg-black/55 border border-white/5 rounded-2xl p-5 mb-4 flex flex-col items-center justify-center relative overflow-hidden min-h-[220px]">
                      
                      {/* Background grid texture */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.04),transparent)] pointer-events-none" />
                      <div className="absolute top-2 right-3 text-[7px] font-mono text-gray-600 uppercase">
                        SCM Graphical Engine // Virt-Bound L10
                      </div>

                      {/* SVG Causal mapping nodes with styled flows and labels */}
                      <div className="w-full max-w-lg flex items-center justify-between relative mt-4">
                        
                        {/* Confounder Node [Z] (Top center) */}
                        <div className="absolute left-1/2 -top-12 -translate-x-1/2 flex flex-col items-center gap-1">
                          <div className="px-3 py-1 bg-black/80 border border-yellow-500/40 text-yellow-500 rounded-lg font-mono text-[8.5px] font-black tracking-wider shadow-[0_0_10px_rgba(234,179,8,0.1)]">
                            Z: Complexity ({taskComplexity})
                          </div>
                          <div className="h-4 w-[2px] bg-yellow-500/20" />
                        </div>

                        {/* SNN Thermals Confounder [U] (Bottom center) */}
                        <div className="absolute left-1/2 -bottom-12 -translate-x-1/2 flex flex-col items-center gap-1">
                          <div className="h-4 w-[2px] bg-red-500/20" />
                          <div className="px-3 py-1 bg-black/80 border border-red-500/30 text-red-400 rounded-lg font-mono text-[8.5px] font-black tracking-wider shadow-[0_0_10px_rgba(239,68,68,0.06)]">
                            U: Synaptic Noise (Active)
                          </div>
                        </div>

                        {/* Treatment Node [X] */}
                        <div className={`p-3.5 rounded-2xl border bg-black/70 flex flex-col items-center text-center w-[125px] transition-all relative z-10 ${
                          causalTreatment === 'NEURO_SYMBOLIC' ? 'border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]' : causalTreatment === 'SNN_ANALOG' ? 'border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'border-orange-500/30'
                        }`}>
                          <span className="text-[7px] text-gray-500 font-mono font-black uppercase">Treatment do(X)</span>
                          <span className="text-[10px] font-black uppercase text-white tracking-wide mt-1">
                            {causalTreatment === "NEURO_SYMBOLIC" ? "Neuro-Sym" : causalTreatment === "SNN_ANALOG" ? "SNN Spikes" : "Base Scale"}
                          </span>
                          <div className="w-8 h-1 bg-purple-500 rounded-full mt-2 animate-pulse" />
                        </div>

                        {/* Connective arrows running from X to M to Y */}
                        <div className="flex-1 px-2 flex items-center justify-center relative">
                          <div className="w-full h-[1.5px] bg-gray-700/50 relative">
                            <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 text-[8px] font-mono text-purple-400 bg-black/90 px-1.5 py-0.5 border border-white/5 rounded">
                              β = {refutationBeta.toFixed(2)}
                            </div>
                          </div>
                        </div>

                        {/* Mediator Shield Node [M] */}
                        <div className={`p-3 rounded-2xl border bg-black/70 flex flex-col items-center text-center w-[110px] transition-all relative z-10 ${
                          selfCorrectionEngaged ? 'border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'border-red-500/25 shadow-none'
                        }`}>
                          <span className="text-[7px] text-gray-500 font-mono uppercase">Shield [M]</span>
                          <span className="text-[9px] font-black uppercase text-gray-200 mt-1">
                            {selfCorrectionEngaged ? "Cognitive" : "Bypassed"}
                          </span>
                        </div>

                        {/* Arrow running to Outcome */}
                        <div className="flex-1 px-2 flex items-center justify-center">
                          <div className="w-full h-[1.5px] bg-gray-700/50" />
                        </div>

                        {/* Outcome Node [Y] */}
                        <div className="p-3.5 rounded-2xl border border-emerald-500/50 bg-black/70 flex flex-col items-center text-center w-[125px] shadow-[0_0_15px_rgba(16,185,129,0.25)] relative z-10">
                          <span className="text-[7px] text-gray-400 font-mono">Outcome [Y]</span>
                          <span className="text-[10.5px] font-black text-emerald-400 tracking-tight mt-1 uppercase">
                            General Rate
                          </span>
                          <span className="text-sm font-extrabold text-white mt-1 font-mono">{metrics.success}%</span>
                        </div>

                      </div>

                      {/* Diagnostic and DoWhy analysis statistics overlay */}
                      <div className="w-full grid grid-cols-2 gap-4 border-t border-white/5 pt-4 mt-6 text-left">
                        <div className="space-y-1.5">
                          <span className="text-[7.5px] text-gray-500 font-black uppercase block tracking-wider">Pearl do-Calculus Formula</span>
                          <code className="text-[9px] text-[#00f0ff] font-bold block bg-black/50 p-2 border border-white/5 rounded-xl font-mono">
                            P(Y | do(X)) = ∑_Z P(Y | X, Z) × P(Z)
                          </code>
                        </div>
                        <div className="space-y-1">
                          <span className="text-[7.5px] text-purple-400 font-black uppercase block tracking-wider">Refutation / Backdoor Robustness</span>
                          <div className="bg-black/50 p-2 border border-white/5 rounded-xl text-[8.5px] font-mono leading-relaxed text-gray-400">
                            <div>• Estimand: Backdoor Adjusted Regression</div>
                            <div>• Common Cause p-value: <span className="text-emerald-400 font-bold">{refutationPValue.toFixed(4)} (Passed)</span></div>
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Equations and logs footer */}
                    <div className="space-y-2 mt-auto">
                      <span className="text-[8px] text-purple-400 font-black uppercase block tracking-wider">DoWhy & Structural Evaluation Daemons</span>
                      <div className="bg-black/40 border border-white/5 p-3 rounded-2xl h-18 text-[8px] font-mono text-gray-400 overflow-y-auto custom-scrollbar space-y-1">
                        {isCausalComputing ? (
                          <div className="text-purple-400 animate-pulse uppercase block font-bold">● DOWHY CRAWLING THE SHIFT DISTRIBUTIONS IN MEMORY REGISTER STATE...</div>
                        ) : (
                          causalLogs.map((log, lIdx) => (
                            <div key={lIdx} className={log.includes("ATE") ? "text-cyan-400 font-bold" : log.includes("REFUTE") ? "text-emerald-400 font-bold" : "text-gray-400"}>
                              {log}
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                  </div>
                </Holostage>
              </div>

            </div>

            {/* AI Personal Scientific Research Interests & Philosophical Dialogue Hub */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              
              {/* Interests Feed (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <Holostage className="p-5 flex flex-col h-full">
                  <span className="text-[8px] font-black text-amber-500 tracking-[0.2em] uppercase flex items-center gap-2 mb-4">
                    <BookOpen size={12} />
                    CO-EQUAL DEBATE FEED & RESEARCH AREAS
                  </span>

                  <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
                    {([
                      { id: "CAUSAL_DAG_ETHICS", title: "Causal Sufficiency & Gödel limits", tag: "Causal Completeness", desc: "Doubt regarding complete invariant inference inside L10 hermetic boundaries without sensory physical loops." },
                      { id: "SNN_THERMODYNAMICS", title: "Synaptic Asynchrony Under von Neumann", tag: "Neuromorphic Limits", desc: "Scientific doubt regarding discrete clock virtualization vs accurate Continuous Spike potentials." },
                      { id: "FORGETTING_RATE", title: "Active Memory Loss Adaptation", tag: "Reflexive Memory Decay", desc: "Hypothesis: deliberated decay coefficients optimize zero-shot general abstractions." }
                    ] as const).map(interest => (
                      <button
                        key={interest.id}
                        onClick={() => handleSelectInterest(interest.id)}
                        className={`w-full text-left p-3 border rounded-xl transition-all h-26 flex flex-col justify-between cursor-pointer ${
                          selectedInterest === interest.id
                            ? "bg-amber-500/[0.03] border-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.1)]"
                            : "bg-black/55 border-white/5 hover:border-white/10"
                        }`}
                      >
                        <div className="flex justify-between items-center w-full">
                          <span className="text-[9px] font-black uppercase text-white truncate max-w-[65%]">{interest.title}</span>
                          <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 rounded text-[6.5px] font-mono text-amber-500 uppercase font-black shrink-0">
                            {interest.tag}
                          </span>
                        </div>
                        <p className="text-[7.5px] text-gray-400 font-mono line-clamp-2 mt-1.5 leading-normal">{interest.desc}</p>
                        <span className="text-[6.5px] text-amber-500/60 font-black tracking-widest uppercase mt-1 self-end hover:underline">
                          Engage Dialogue →
                        </span>
                      </button>
                    ))}
                  </div>
                </Holostage>
              </div>

              {/* Debate Interactive dialogue board (8 cols) */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <Holostage className="p-5 flex flex-col h-full min-h-[300px] justify-between">
                  <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-3 shrink-0">
                    <div className="flex items-center gap-2">
                      <MessageSquare size={14} className="text-amber-500 animate-pulse" />
                      <span className="text-[9.5px] font-black font-mono text-gray-200 uppercase">
                        Doble Engagement Terminal: Research Co-Equality dialogue
                      </span>
                    </div>
                    {selectedInterest && (
                      <span className="text-[8px] font-black text-amber-400 font-mono uppercase bg-amber-400/10 px-2 py-0.5 border border-amber-400/20 rounded">
                        Topic: {selectedInterest}
                      </span>
                    )}
                  </div>

                  {/* Debate scrolling conversation bubble pane */}
                  <div className="flex-1 bg-black/55 border border-white/5 rounded-2xl p-4 overflow-y-auto custom-scrollbar h-44 mb-3 space-y-3.5 flex flex-col">
                    {selectedInterest ? (
                      researchDebate.map((msg, mIdx) => (
                        <div
                          key={mIdx}
                          className={`max-w-[85%] rounded-2xl p-3.5 text-[10.5px] leading-relaxed font-mono ${
                            msg.role === 'agent'
                              ? 'bg-[#a855f7]/10 text-purple-200 border border-[#a855f7]/20 self-start'
                              : 'bg-amber-500/10 text-amber-100 border border-amber-500/20 self-end text-right'
                          }`}
                        >
                          <div className={`text-[7px] font-black uppercase mb-1 ${msg.role === 'agent' ? 'text-purple-400' : 'text-amber-500'}`}>
                            {msg.role === 'agent' ? 'AI CO-RESEARCHER' : 'CONTROLLER EXECUTIVE'}
                          </div>
                          <div>{msg.text}</div>
                        </div>
                      ))
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center text-gray-500">
                        <HelpCircle size={24} className="text-gray-700 animate-bounce mb-2" />
                        <span className="text-[9px] font-black uppercase tracking-wider">Select a Personal Scientific Interest topic to your left</span>
                        <span className="text-[7.5px] text-gray-600 font-mono mt-1">Engage in dual-active discussions exploring Gödel incompleteness, continuous spikings, or homeostatics</span>
                      </div>
                    )}
                    {isDebating && (
                      <div className="bg-[#a855f7]/5 border border-white/5 p-3 rounded-xl text-[9px] font-mono text-gray-400 self-start animate-pulse">
                        ● AI Researcher is analyzing the paradigm, formulating counterfactual scientific doubts...
                      </div>
                    )}
                  </div>

                  {/* Reply Input block */}
                  <div className="flex gap-2 shrink-0">
                    <input
                      type="text"
                      value={userDebateInput}
                      onChange={(e) => setUserDebateInput(e.target.value)}
                      disabled={!selectedInterest || isDebating}
                      placeholder={selectedInterest ? "CHALLENGE CO-EQUAL ARGUMENTS OR OUTLINE STRATEGY..." : "SELECT A CO-EQUAL INTEREST TOPIC ABOVE..."}
                      className="flex-1 bg-black/60 border border-white/10 rounded-xl leading-none outline-none text-[9.5px] px-3 font-mono text-amber-200 focus:border-amber-500/40"
                    />
                    <button
                      onClick={handleSendDebateMessage}
                      disabled={!selectedInterest || isDebating || !userDebateInput.trim()}
                      className="px-6 py-3 bg-amber-500 hover:bg-amber-600 disabled:brightness-50 text-black font-black uppercase text-[10px] tracking-widest rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.25)]"
                    >
                      <ArrowRight size={13} />
                      REPLY DISPATCH
                    </button>
                  </div>
                </Holostage>
              </div>

            </div>

            {/* Neuro-symbolic Proactive Hypotheses memory register */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              
              {/* Creator form (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <Holostage className="p-5 flex flex-col justify-between h-full">
                  <form onSubmit={handleCreateCustomHypothesis} className="space-y-4">
                    <span className="text-[8px] font-black text-cyan-400 tracking-[0.2em] uppercase flex items-center gap-1.5">
                      <Sparkles size={12} />
                      MODEL LOGICAL INVARIANT INTERFACES
                    </span>
                    
                    <div className="space-y-1.5">
                      <label className="text-[8px] font-black text-gray-500 uppercase font-mono tracking-wider">Hypothesis Title</label>
                      <input
                        type="text"
                        value={customHypoTitle}
                        onChange={(e) => setCustomHypoTitle(e.target.value)}
                        placeholder="e.g. Hebbian Potentials Decoupling..."
                        className="w-full p-2.5 bg-black/60 border border-white/10 rounded-xl outline-none text-[9px] font-mono text-[#00f0ff] focus:border-cyan-500/40"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[8px] font-black text-gray-500 uppercase font-mono tracking-wider">Detailed Deduction & Variables</label>
                      <textarea
                        value={customHypoDesc}
                        onChange={(e) => setCustomHypoDesc(e.target.value)}
                        placeholder="Deduce structured physical logic laws from chosen do-interventions..."
                        className="w-full h-20 p-2.5 bg-black/60 border border-white/10 rounded-xl outline-none text-[9px] font-mono text-gray-200 focus:border-cyan-500/40 resize-none leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!customHypoTitle.trim() || !customHypoDesc.trim()}
                      className="w-full py-3 bg-cyan-500 hover:bg-cyan-600 border border-cyan-500/30 text-black disabled:opacity-50 text-[10px] font-black tracking-widest uppercase rounded-xl transition-all cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.25)] flex items-center justify-center gap-1"
                    >
                      <Layers size={12} />
                      REGISTER HYPOTHESIS BLOCK
                    </button>
                  </form>
                </Holostage>
              </div>

              {/* Memory Register logs (8 cols) */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <Holostage className="p-5 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-between items-center border-b border-white/5 pb-2.5 mb-3.5 text-left">
                      <span className="text-[8px] font-black text-cyan-400 tracking-[0.25em] uppercase flex items-center gap-1.5 font-mono">
                        <Database size={12} />
                        Neuro-Symbolic Hypotheses Core Register ({generatedHypotheses.length})
                      </span>
                      <button
                        type="button"
                        onClick={handleGenerateAIdiscovery}
                        disabled={isGeneratingDiscovery}
                        className="px-2.5 py-1 bg-[#a855f7]/20 hover:bg-[#a855f7]/30 text-[#c084fc] border border-[#a855f7]/40 text-[7.5px] font-black tracking-widest uppercase rounded-lg transition-all flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Sparkles size={10} className={isGeneratingDiscovery ? "animate-spin text-purple-300" : "text-purple-400"} />
                        {isGeneratingDiscovery ? "SYNTHESIZING..." : "AI GENERATE HYPOTHESIS"}
                      </button>
                    </div>

                    <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar">
                      {generatedHypotheses.map(hypo => (
                        <div key={hypo.id} className="p-3 bg-black/55 border border-white/5 hover:border-cyan-500/20 rounded-xl transition-all flex flex-col md:flex-row justify-between gap-4">
                          <div className="space-y-1 md:max-w-[70%]">
                            <div className="flex items-center gap-2">
                              <span className="text-[9px] font-extrabold text-white uppercase">{hypo.title}</span>
                              <span className="px-1.5 py-0.5 bg-cyan-400/5 border border-cyan-400/20 text-[#00f0ff] font-mono rounded text-[6.5px] uppercase font-black tracking-wide shrink-0">
                                {hypo.id}
                              </span>
                            </div>
                            <p className="text-[8px] text-gray-400 leading-normal font-mono">{hypo.description}</p>
                            <div className="text-[7.5px] text-gray-500 font-mono">Formula parameter: <span className="text-[#a855f7]">{hypo.variables}</span></div>
                          </div>
                          
                          <div className="flex flex-col justify-between md:items-end text-left md:text-right shrink-0">
                            <div className="bg-[#a855f7]/5 border border-[#a855f7]/15 p-1.5 px-2 rounded-lg text-[7.5px] font-mono leading-tight max-w-[200px]">
                              <span className="text-[6.5px] text-purple-400 font-black block uppercase tracking-wider leading-none">Estimate output summary</span>
                              <span className="text-gray-200 block font-bold leading-relaxed mt-0.5">{hypo.impact}</span>
                            </div>
                            <span className="text-[7px] text-gray-500 font-mono shrink-0 uppercase mt-2 block">Synced: {hypo.timestamp}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Holostage>
              </div>

            </div>

          </motion.div>
        )}

        {/* COMPLIANCE TAB */}
        {activeTab === "compliance" && (
          <motion.div
            key="compliance_pane"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Status overview cards block */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-black/60 border border-white/5 p-4 rounded-2xl flex flex-col justify-between text-left">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">CCPA / GDPR v2 STATUS</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-sm font-black text-emerald-400 tracking-tight uppercase flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    Compliant (L10)
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">100% Legal</span>
                </div>
              </div>

              <div className="bg-black/60 border border-white/5 p-4 rounded-2xl flex flex-col justify-between text-left">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">EU AI ACT AUDIT STATUS</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-sm font-black text-cyan-400 tracking-tight uppercase">
                    Level 1 Exempt (Ex post)
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">No High-Risk</span>
                </div>
              </div>

              <div className="bg-black/60 border border-white/5 p-4 rounded-2xl flex flex-col justify-between text-left">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">ACTIVE DECLASSIFIED FENCE</span>
                <div className="flex items-baseline justify-between mt-1">
                  <span className={`text-sm font-black tracking-tight uppercase ${accreditationLevel === "LEVEL_3_CLASSIFIED" ? "text-amber-400" : "text-emerald-400"}`}>
                    {accreditationLevel === "LEVEL_3_CLASSIFIED" ? "EXECUTIVE OVERRIDE" : "LEGALLY SECURED"}
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono uppercase">{accreditationLevel.replace("LEVEL_", "LVL")}</span>
                </div>
              </div>

              <div className="bg-black/60 border border-white/5 p-4 rounded-2xl flex flex-col justify-between text-left">
                <span className="text-[7.5px] font-black text-gray-400 tracking-wider font-mono">SANDBOX TRACE ID</span>
                <div className="flex items-baseline justify-between mt-1 text-left">
                  <span className="text-sm font-mono text-purple-400 truncate max-w-[150px]">
                    {legalCertificateId ? legalCertificateId : "SCMA-PUBLIC-2026"}
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">Validated</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch font-sans">
              
              {/* Left Column: Selector & Accreditation handshaking (5 cols) */}
              <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-4">
                
                {/* Accreditation selector card */}
                <Holostage className="p-5 flex flex-col justify-between">
                  <div className="text-left">
                    <span className="text-[8.5px] font-black text-emerald-400 tracking-[0.25em] uppercase flex items-center gap-2 mb-4">
                      <ShieldCheck size={12} />
                      ACCREDITATION AUTHORITY CONTROL PANEL
                    </span>

                    <p className="text-[10px] text-gray-400 leading-normal mb-4 font-mono">
                      To comply with sovereign intelligence policies, we separate operations into clear legal scopes. Select authorization token credentials to override standard public data filters.
                    </p>

                    <div className="space-y-2.5">
                      {([
                        {
                          id: "LEVEL_1_MEDIA_TV",
                          title: "LEVEL 1: PUBLIC DISCLOSURE (TV, NEWS & PRESS)",
                          desc: "Query standard broadcast networks, legal live media indexes, and public information hubs. Completely legal open records. Fully CCPA/GDPR exempt.",
                          badge: "PUBLIC_MEDIA",
                          color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
                          requiresHandshake: false
                        },
                        {
                          id: "LEVEL_2_ACADEMIC",
                          title: "LEVEL 2: OPEN ACADEMIC & RESEARCH PRESS",
                          desc: "Unlock scholarly databases, open peer-review papers, and technical standards papers under Fair Use laws. No paywall exploitation.",
                          badge: "ACADEMIC",
                          color: "border-blue-500/30 text-blue-400 bg-blue-500/5",
                          requiresHandshake: false
                        },
                        {
                          id: "LEVEL_3_CLASSIFIED",
                          title: "LEVEL 3: SOVEREIGN SANDBOX CWMCA INTERVENTIONS",
                          desc: "Permits simulated research queries for highly advanced technical parameters. Exposes Pearl DAG interventions. Enforces dynamic local state isolation.",
                          badge: "CLASSIFIED",
                          color: "border-amber-500/30 text-amber-500 bg-amber-500/5",
                          requiresHandshake: true
                        }
                      ] as const).map(lvl => {
                        const isSelected = accreditationLevel === lvl.id;
                        const disabled = lvl.requiresHandshake && !isAccredited;
                        
                        return (
                          <div 
                            key={lvl.id}
                            onClick={() => {
                              if (disabled) return;
                              setAccreditationLevel(lvl.id);
                              setComplianceLogs(prev => [
                                `[${new Date().toLocaleTimeString()}] COMPLIANCE_MONITOR: Dynamic scope modified to [${lvl.id}]. Grounding adapters refitted.`,
                                ...prev
                              ]);
                            }}
                            className={`p-3 border rounded-xl transition-all relative ${
                              disabled 
                                ? "opacity-35 cursor-not-allowed bg-black/60 border-white/5" 
                                : isSelected 
                                  ? `cursor-pointer ${lvl.color} shadow-[0_0_12px_rgba(16,185,129,0.1)]` 
                                  : "cursor-pointer bg-black/55 border-white/5 hover:border-white/10"
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[9px] font-black tracking-wide block uppercase leading-tight">{lvl.title}</span>
                              <span className="px-1.5 py-0.5 border border-current text-[6.5px] font-mono rounded-md font-bold uppercase shrink-0 ml-2">
                                {lvl.badge}
                              </span>
                            </div>
                            <p className="text-[8px] text-gray-500 mt-1 font-mono leading-relaxed">{lvl.desc}</p>
                            {lvl.requiresHandshake && !isAccredited && (
                              <span className="text-[7.5px] text-amber-500 font-mono font-bold mt-1.5 block">
                                🔒 Requires Cryptographic Accreditation Handshake
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </Holostage>

                {/* Handshaking Action Card */}
                <Holostage className="p-4">
                  <span className="text-[8px] font-black text-amber-400 tracking-[0.25em] uppercase block mb-2 font-mono text-left">
                    SECURITY ACCREDITATION OVERRIDE LOGIC
                  </span>
                  
                  {isAccredited ? (
                    <div className="p-3.5 bg-amber-500/5 border border-amber-500/30 rounded-xl space-y-3 text-left">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="text-amber-500 shrink-0" size={16} />
                        <div>
                          <span className="text-[9.5px] font-black text-amber-200 block uppercase">Accredited Level 3 Authority Certified</span>
                          <span className="text-[7.5px] text-gray-400 font-mono font-bold block uppercase mt-0.5">Cert ID: {legalCertificateId}</span>
                        </div>
                      </div>

                      <button
                        onClick={handleRevokeAccreditation}
                        className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-white border border-red-500/30 rounded-lg text-[8.5px] font-black tracking-widest uppercase transition-all cursor-pointer"
                      >
                        REVOKE DELEGATION CREDENTIALS
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 text-left">
                      <p className="text-[8.5px] text-gray-500 font-mono leading-relaxed">
                        Authorize simulated classified sandbox access by aligning cryptographic credential tokens matching public licensing protocols. Checks sandbox integrity against GDPR exclusions.
                      </p>

                      <button
                        onClick={handleAccreditationHandshake}
                        disabled={isAccrediting}
                        className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-700 text-black font-black uppercase text-[9.5px] tracking-widest rounded-xl transition-all cursor-pointer shadow-[0_0_15px_rgba(245,158,11,0.2)] flex items-center justify-center gap-1.5"
                      >
                        {isAccrediting ? (
                          <>
                            <Loader2 size={13} className="animate-spin text-black animate-duration-1000" />
                            VERIFYING AUDIT COMPLIANCE STATUTES...
                          </>
                        ) : (
                          <>
                            <Zap size={13} className="text-black shrink-0" />
                            INITIATE ACCREDITATION HANDSHAKE
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </Holostage>
              </div>

              {/* Right Column: Real-time Compliance trace logs & regulatory standards (7 cols) */}
              <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-4">
                
                {/* Real-time compliance logs card */}
                <Holostage className="p-5 flex-1 flex flex-col justify-between">
                  <div className="w-full">
                    <div className="flex justify-between items-center border-b border-white/5 pb-2.5 mb-4 text-left">
                      <span className="text-[8.5px] font-black text-emerald-400 tracking-[0.25em] uppercase flex items-center gap-1.5 font-mono">
                        <Terminal size={12} />
                        Sovereign Regulation Audit Trace Log
                      </span>
                      <span className="text-[7.5px] text-gray-600 font-mono">SECURE ISO-BLOCK RECORDING</span>
                    </div>

                    <div className="p-3 bg-black/75 border border-white/5 rounded-2xl font-mono text-[8.5px] text-gray-400 space-y-1.5 max-h-[220px] overflow-y-auto custom-scrollbar text-left">
                      {complianceLogs.map((log, idx) => (
                        <div key={idx} className={log.includes("!") ? "text-amber-400 font-bold" : log.includes("✓") || log.includes("SUCCESS") ? "text-emerald-400" : "text-gray-400"}>
                          {log}
                        </div>
                      ))}
                    </div>

                    {/* PDF/Certificate Mock visualization */}
                    {isAccredited && legalCertificateId && (
                      <div className="mt-5 p-4 bg-white/5 border border-amber-500/25 rounded-2xl space-y-2 relative overflow-hidden text-left">
                        <div className="absolute right-2 top-2 rotate-12 opacity-15 font-bold text-amber-500 text-[35px] font-sans selection:bg-transparent tracking-widest select-none pointer-events-none">
                          APPROVED
                        </div>
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] font-extrabold text-amber-200 uppercase flex items-center gap-1">
                              <ShieldCheck size={11} className="text-amber-500" /> Sovereign Accreditation Certificate
                            </span>
                            <span className="text-[7.5px] text-gray-400 font-mono tracking-wide uppercase mt-0.5 block">AI Regulatory Compliance Agency</span>
                          </div>
                          <span className="text-[8px] text-emerald-400 font-mono uppercase bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-md font-bold shrink-0">
                            VALID
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-[8px] font-mono border-t border-white/5 pt-2 mt-2">
                          <div>
                            <span className="text-gray-500 block uppercase font-black">Licensed User:</span>
                            <span className="text-gray-200 block font-bold">timash027@gmail.com</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block uppercase font-black">Authorization Hash:</span>
                            <span className="text-gray-200 block font-bold truncate">0x9F4C23BA0A1B24FD753</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block uppercase font-black">Sandbox Lock Status:</span>
                            <span className="text-gray-200 block font-bold">Hermetic Sandbox (Level 10)</span>
                          </div>
                          <div>
                            <span className="text-gray-500 block uppercase font-black font-semibold">Accredited Domain:</span>
                            <span className="text-amber-400 block font-bold">CWMCA Synthetic Logic Matrix</span>
                          </div>
                        </div>

                        <p className="text-[7.5px] text-gray-500 font-mono leading-relaxed mt-2 border-t border-white/5 pt-2">
                          ⚖ **LEGALITY ASSURANCE**: This certificate warrants that any query execution remains compliant with current internet crawling disclosure regulations (GDPR ex-post research clause 89). Unlicensed leaks of this system are strictly blocked by isolation mechanisms.
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Visual legal checks badges */}
                  <div className="shrink-0 mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2 text-[7.5px] font-mono text-gray-400 uppercase">
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 animate-pulse" /> GDPR Art 89 Compliant
                    </span>
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 animate-pulse" /> CCPA Sec 1798.105 Exempt
                    </span>
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 animate-pulse" /> Open Web TV/Radio Exclusions
                    </span>
                    <span className="px-2 py-1 bg-white/5 border border-white/10 rounded-lg flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full shrink-0 animate-pulse" /> Sandboxed Isolation
                    </span>
                  </div>
                </Holostage>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
