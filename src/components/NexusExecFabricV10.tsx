import React, { useState, useEffect } from "react";
import { 
  Mission, 
  GeneralMissionExecutorImpl, 
  DAGNode, 
  DAGRuntime, 
  AgentType, 
  AgentRouter, 
  StrategyAgent, 
  OptimizationAgent, 
  SentinelAgent, 
  ForecastAgent, 
  ExecutionAgent, 
  KnowledgeGraph, 
  ImpactVerifier, 
  ProofAsset, 
  ProofCapital, 
  EvolutionEngine,
  SAPConnector,
  SalesforceConnector,
  SnowflakeConnector,
  PostgreSQLConnector,
  RESTAPIConnector,
  MQTTConnector,
  KubernetesConnector,
  ERPConnector
} from "../nexus-omega/execution-engine/nexusOmegaFabric";
import { 
  Activity, 
  Cpu, 
  Layers, 
  Database, 
  TrendingUp, 
  ShieldAlert, 
  Coins, 
  Zap, 
  CheckCircle, 
  Play, 
  RefreshCw, 
  Server, 
  Workflow, 
  ArrowRight,
  Sparkles,
  Award,
  BookOpen,
  LineChart,
  Terminal,
  Clock,
  Eye,
  GitBranch,
  Settings,
  Shield,
  HelpCircle,
  PlusCircle,
  DatabaseZap,
  Lock,
  Boxes,
  Compass,
  Code,
  Network
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

// Interactive Execution Logger Row Type
interface ConsoleLogItem {
  id: string;
  time: string;
  module: string;
  message: string;
  type: "info" | "success" | "warn" | "error";
}

// Universal Layer Definition Structure
interface SIOSLayer {
  number: number;
  id: string;
  name: string;
  shortDesc: string;
  techStack: string[];
  objective: string;
  status: "active" | "processing" | "idle";
  metricLabel: string;
  metricValue: string;
}

// NEXUS OMEGA SIOS Advanced Intelligence interfaces
interface Capability {
  id: string;
  name: string;
  version: string;
  confidence: number;
  domains: string[];
  usedCount: number;
  status: "active" | "updating" | "composed";
}

interface CapabilityRelation {
  source: string;
  target: string;
  type: "REQUIRES" | "ENABLES" | "IMPROVES" | "COMPOSES" | "EXTENDS";
}

interface MetaReasoningLog {
  id: string;
  timestamp: string;
  decisionId: string;
  outcomeSuccess: boolean;
  whyText: string;
  methodAdjusted: string;
  accuracyGain: string;
}

export default function NexusExecFabricV10() {
  // ----------------------------------------
  // Core System Instances for Simulations
  // ----------------------------------------
  const [missionExecutor] = useState(() => new GeneralMissionExecutorImpl());
  const [dagRuntime] = useState(() => new DAGRuntime());
  const [knowledgeGraph] = useState(() => new KnowledgeGraph());
  const [impactVerifier] = useState(() => new ImpactVerifier());
  const [proofCapital] = useState(() => new ProofCapital());
  const [evolutionEngine] = useState(() => new EvolutionEngine());

  // Connectors Mapping
  const connectors = {
    SAP: new SAPConnector(),
    Salesforce: new SalesforceConnector(),
    Snowflake: new SnowflakeConnector(),
    PostgreSQL: new PostgreSQLConnector(),
    REST: new RESTAPIConnector(),
    MQTT: new MQTTConnector(),
    Kubernetes: new KubernetesConnector(),
    ERP: new ERPConnector()
  };

  // ----------------------------------------
  // Simulated State for the 12 Couches (Layers)
  // ----------------------------------------
  const [activeLayerIndex, setActiveLayerIndex] = useState<number>(0);
  const [isCascadeSimulating, setIsCascadeSimulating] = useState(false);
  const [cascadeCurrentLayer, setCascadeCurrentLayer] = useState<number | null>(null);

  // Global telemetry variables
  const [totalSimulatedEvents, setTotalSimulatedEvents] = useState(148209);
  const [totalGraphNodes, setTotalGraphNodes] = useState(482);
  const [totalGraphRelations, setTotalGraphRelations] = useState(1287);
  const [activePoliciesCount, setActivePoliciesCount] = useState(18);
  const [totalCapitalAssets, setTotalCapitalAssets] = useState(24);
  const [enterpriseIQFactor, setEnterpriseIQFactor] = useState(94.2);
  const [lastEvolvedPolicy, setLastEvolvedPolicy] = useState("DYNAMIC_MEM_SCALING_V2");

  // -------------------------------------------------------------
  // L10-L12 Universal Capability Accumulation State Variables
  // -------------------------------------------------------------
  const [intelligenceDomain, setIntelligenceDomain] = useState<
    "economic" | "discovery" | "strategic" | "innovation" | "scientific" | "civilization" | "autonomous_research" | "reality_modeling" | "intel_amplification" | "singularity"
  >("economic");

  const [capabilitiesList, setCapabilitiesList] = useState<Capability[]>([
    { id: "cap_demand_forecast", name: "Demand Forecasting Stream", version: "v4.0.1", confidence: 94, domains: ["Supply Chain", "Forecasting"], usedCount: 148, status: "active" },
    { id: "cap_biotech_anomaly", name: "Pharma Compound Mutation Matcher", version: "v1.2.0", confidence: 88, domains: ["Discovery", "Therapeutics"], usedCount: 24, status: "active" },
    { id: "cap_weak_signal", name: "Geopolitical Sentiment Propagation", version: "v2.5.1", confidence: 96, domains: ["Strategic", "Risk Management"], usedCount: 92, status: "active" },
    { id: "cap_climate_twin", name: "Macro-Grid Carbon Multi-Model", version: "v3.1.2", confidence: 91, domains: ["Civilization", "Energy"], usedCount: 57, status: "active" },
    { id: "cap_hypothesis", name: "Semantic Paradox Resolver", version: "v1.0.4", confidence: 85, domains: ["Scientific", "Reasoning"], usedCount: 41, status: "active" },
    { id: "cap_negotiation", name: "De-escalated Resource Negotiation Node", version: "v2.1.0", confidence: 87, domains: ["Cooperation", "Tactical"], usedCount: 18, status: "active" }
  ]);

  const [capabilityRelations, setCapabilityRelations] = useState<CapabilityRelation[]>([
    { source: "Pharma Compound Mutation Matcher", target: "Semantic Paradox Resolver", type: "REQUIRES" },
    { source: "Geopolitical Sentiment Propagation", target: "Demand Forecasting Stream", type: "ENABLES" },
    { source: "Macro-Grid Carbon Multi-Model", target: "Demand Forecasting Stream", type: "COMPOSES" },
    { source: "Semantic Paradox Resolver", target: "Geopolitical Sentiment Propagation", type: "IMPROVES" }
  ]);

  const [metaReasoningLogs, setMetaReasoningLogs] = useState<MetaReasoningLog[]>([
    { id: "REF-1", timestamp: "08:00:15", decisionId: "DEC-881", outcomeSuccess: true, whyText: "The system leveraged 'Demand Forecasting Stream' to predict maritime bottlenecks with 95% accuracy.", methodAdjusted: "Reinforced weight of maritime weather signal nodes by 1.25x.", accuracyGain: "+2.1% confidence" },
    { id: "REF-2", timestamp: "08:12:44", decisionId: "DEC-210", outcomeSuccess: false, whyText: "High-latency spike in OPA authorization check delayed the action execution frame past the optimal threshold.", methodAdjusted: "Optimized RBAC local caching layer to restrict round-trip times.", accuracyGain: "-0.5ms jitter" }
  ]);

  const [selfDesignProposal, setSelfDesignProposal] = useState({
    bottleneck: "Kafka events to Neo4j database throughput restricted by entity resolution thread locks",
    proposition: "Enable parallel worker thread pooling via Ray cluster nodes to bypass synchronous write locks",
    applied: false,
    improvementScore: 8.5
  });

  const [customNewCapName, setCustomNewCapName] = useState("");
  const [customNewCapDomain, setCustomNewCapDomain] = useState("Discovery");
  const [customNewCapConfidence, setCustomNewCapConfidence] = useState(90);

  // Custom node state for reality graph
  const [customRealityNodeLabel, setCustomRealityNodeLabel] = useState("");
  const [customRealityNodeType, setCustomRealityNodeType] = useState<"Object" | "Concept" | "Process" | "Decision" | "Capability" | "Organisation" | "Agent" | "Hypothesis">("Hypothesis");
  const [customRealityRelation, setCustomRealityRelation] = useState<"CAUSES" | "ENABLES" | "CONSTRAINS" | "DEPENDS_ON" | "PREDICTS" | "CREATES">("CAUSES");

  // Console Logs
  const [consoleLogs, setConsoleLogs] = useState<ConsoleLogItem[]>([
    { id: "1", time: "07:54:10", module: "SIOS CORE", message: "NEXUS OMEGA™ SIOS L7 Control Plane loaded successfully.", type: "success" },
    { id: "2", time: "07:54:22", module: "DATA FABRIC", message: "Connected real-time CDC endpoints: SAP ERP events synced.", type: "info" },
    { id: "3", time: "07:54:35", module: "NEO4J DRIVER", message: "Loaded 7 persistent relationship profiles (SUPPLIES, OWNS, CAUSES, DEPENDS_ON, INFLUENCES, RISKS, OPTIMIZES).", type: "success" },
    { id: "4", time: "07:54:55", module: "POLICY MATRIX", message: "OPA policy evaluation benchmark: All ex-post bounds verified.", type: "success" }
  ]);

  const addLog = (module: string, message: string, type: "info" | "success" | "warn" | "error" = "info") => {
    const timeStr = new Date().toTimeString().split(' ')[0];
    setConsoleLogs(prev => [
      { id: Math.random().toString(), time: timeStr, module, message, type },
      ...prev.slice(0, 49) // Hold up to 50 logs of history
    ]);
  };

  // -------------------------------------------------------------
  // Layer 1 State: Data Fabric CDC pipeline simulation
  // -------------------------------------------------------------
  const [cdcEventSource, setCdcEventSource] = useState<string>("ERP");
  const [cdcEventPayload, setCdcEventPayload] = useState<string>("{\"order_id\":\"OR-9981\",\"supplier_id\":\"SUP-772\",\"status\":\"DELAYED\"}");
  const [cdcStats, setCdcStats] = useState({
    ERP: 45212,
    CRM: 32091,
    Databases: 18451,
    IoT: 52455,
    MarketData: 3108
  });

  const triggerCdcIngest = () => {
    if (!cdcEventPayload.trim()) return;
    setTotalSimulatedEvents(prev => prev + 1);
    
    // Increment the source metric
    setCdcStats(prev => ({
      ...prev,
      [cdcEventSource as keyof typeof prev]: (prev[cdcEventSource as keyof typeof prev] || 0) + 1
    }));

    addLog(
      "UNIVERSAL FABRIC", 
      `CDC Pipeline Ingested event from ${cdcEventSource}: ${cdcEventPayload}`, 
      "success"
    );
  };

  // -------------------------------------------------------------
  // Layer 2 State: Neo4j Graph living relations
  // -------------------------------------------------------------
  const [selectedRelation, setSelectedRelation] = useState<string>("CAUSES");
  const [sourceNode, setSourceNode] = useState<string>("Supplier Delay (L1_ERP)");
  const [targetNode, setTargetNode] = useState<string>("Inventory Shortage (L2_PROD)");
  const [relationConfidence, setRelationConfidence] = useState<number>(95);

  const [livingGraphRelations, setLivingGraphRelations] = useState([
    { source: "Supplier Delay (L1_ERP)", target: "Inventory Shortage (L2_PROD)", type: "CAUSES", confidence: 95, impact: -45 },
    { source: "Inventory Shortage (L2_PROD)", target: "Revenue Loss (L3_FIN)", type: "DEPENDS_ON", confidence: 88, impact: -120 },
    { source: "Consensus Ledger Inbound", target: "Sovereign Decider Node", type: "INFLUENCES", confidence: 99, impact: 85 },
    { source: "Kubernetes Daemon Scale", target: "GC Overhead Outlier", type: "OPTIMIZES", confidence: 91, impact: 60 },
    { source: "MQTT Stream Dropout", target: "Core Grid System Failure", type: "RISKS", confidence: 78, impact: -210 }
  ]);

  const mergeGraphRelation = () => {
    if (!sourceNode.trim() || !targetNode.trim()) return;
    const newRelation = {
      source: sourceNode,
      target: targetNode,
      type: selectedRelation,
      confidence: relationConfidence,
      impact: Math.floor(Math.random() * 200) - 100
    };
    
    setLivingGraphRelations(prev => [newRelation, ...prev]);
    setTotalGraphNodes(prev => prev + 2);
    setTotalGraphRelations(prev => prev + 1);

    addLog(
      "KNOWLEDGE FABRIC",
      `MERGE (a:Entity {name: "${sourceNode}"}) -[:${selectedRelation} {confidence: ${relationConfidence}%}]-> (b:Entity {name: "${targetNode}"})`,
      "success"
    );
  };

  // -------------------------------------------------------------
  // Layer 3 State: Causal Intelligence Engine
  // -------------------------------------------------------------
  const [causalCalculations, setCausalCalculations] = useState([
    { cause: "Supplier Delay", effect: "Inventory Shortage", outcome: "Revenue Loss", likelihood: 82, impactEstimate: "$2,400,000" },
    { cause: "MQTT Packet Latency", effect: "IoT Synchronizer Lag", outcome: "Turbine Grid Dropouts", likelihood: 64, impactEstimate: "$890,000" },
    { cause: "L7 GC Freeze (V100)", effect: "Thread Starvation", outcome: "Simulation Frame Jitter", likelihood: 78, impactEstimate: "$120,000" },
    { cause: "API Webhook Rate Limiting", effect: "ServiceNow Ticket Inbound Fail", outcome: "SLA Penalty Outlier", likelihood: 89, impactEstimate: "$1,150,000" }
  ]);

  // -------------------------------------------------------------
  // Layer 4 State: Mission Compiler presets & inputs
  // -------------------------------------------------------------
  const missionPresets = [
    { objective: "Réduire les coûts logistiques de 12 %", constraints: ["Strict GC pause < 4.5ms", "No manual grid overrides allowed"], metrics: ["Logistics cost reduction > 12.0%", "Verify zero system leakage"], goalId: "GOAL-LOG-12" },
    { objective: "Optimiser les cycles d'équilibrage de réseau micro-grid", constraints: ["MQTT latency < 12ms", "L7 Policy compliant"], metrics: ["Grid load coefficient aligned", "Accumulate Proof Asset"], goalId: "GOAL-GRID-8" },
    { objective: "Éliminer le jitter de calcul sur l'Hyperviseur principal", constraints: ["Throttling < 0.5%", "CCPA framework compliance"], metrics: ["Simulation latency reduced by 40%", "Sovereign consensus reached"], goalId: "GOAL-HE-4" }
  ];

  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [compiledMissionJson, setCompiledMissionJson] = useState<string>("");

  const compileMission = (index: number) => {
    setActivePresetIndex(index);
    const preset = missionPresets[index];
    const compiled = {
      objective: preset.goalId,
      translatedObjective: preset.objective,
      constraints: preset.constraints,
      successMetrics: preset.metrics,
      executionGraph: [
        { step: 1, node: "COLLECT", desc: "Aggregate universal data fabric queues", tech: "Kafka, Postgres CDC" },
        { step: 2, node: "ANALYZE", desc: "Construct Live Neo4j Graph relations", tech: "GraphRAG & Entity Resolution" },
        { step: 3, node: "FORECAST", desc: "Project scenario graphs on Digital Twin", tech: "Ray Cluster Simulation" },
        { step: 4, node: "SIMULATE", desc: "Verify ex-post system compliance rules", tech: "OPA Rego Verification" },
        { step: 5, node: "DECIDE", desc: "Multi-Agent mesh consensus evaluation", tech: "Sovereign/リスク Engine" },
        { step: 6, node: "EXECUTE", desc: "Dispatch actions across Enterprise Connectors", tech: "S/4HANA OData & Salesforce APIs" },
        { step: 7, node: "VERIFY", desc: "Impact Verification Engine audit check", tech: "Proof Capital Cryptographic Ledger" }
      ]
    };
    setCompiledMissionJson(JSON.stringify(compiled, null, 2));
    addLog("MISSION COMPILER", `Compiled human statement: "${preset.objective}" into L7 System Graph Execution DAG.`, "info");
  };

  useEffect(() => {
    compileMission(0);
  }, []);

  // -------------------------------------------------------------
  // Layer 5 State: Execution Graph Runtime DAG
  // -------------------------------------------------------------
  const [dagStepIndex, setDagStepIndex] = useState<number>(-1);
  const [isDagRunning, setIsDagRunning] = useState<boolean>(false);
  const [dagResults, setDagResults] = useState<string[]>([]);

  const dagSequence = [
    { name: "Collect", sub: "Reading universal streams & queues", icon: DatabaseZap },
    { name: "Analyze", sub: "Injecting events into living Graph Map", icon: Network },
    { name: "Forecast", sub: "Running 60-minute prediction modeling", icon: TrendingUp },
    { name: "Simulate", sub: "Synthesizing Digital Twin outcomes", icon: Compass },
    { name: "Decide", sub: "Evaluating policy restrictions in OPA", icon: Lock },
    { name: "Execute", sub: "Triggering SAP/CRM outbound connectors", icon: Server },
    { name: "Verify", sub: "Audit and credit Proof Capital ledger", icon: Award }
  ];

  const triggerDagRuntime = async () => {
    if (isDagRunning) return;
    setIsDagRunning(true);
    setDagStepIndex(0);
    setDagResults([]);
    addLog("DAG RUNTIME", "Temporal worker pool woke up. Directing Ray Task Execution schedule...", "info");

    for (let i = 0; i < dagSequence.length; i++) {
      setDagStepIndex(i);
      const step = dagSequence[i];
      addLog("DAG RUNTIME", `Executing step [${i + 1}/7]: ${step.name} (${step.sub})...`, "info");
      await new Promise(resolve => setTimeout(resolve, 800));
      setDagResults(prev => [...prev, `${step.name} completed.`]);
    }
    
    setIsDagRunning(false);
    setDagStepIndex(-1);
    addLog("DAG RUNTIME", "DAG complete: All tasks processed successfully. Returning cryptographic proof hash.", "success");
    
    // Add a proof asset
    const earnedAsset: ProofAsset = {
      missionId: `MISSION-${Math.floor(Math.random() * 900 + 100)}`,
      impact: 85 + Math.floor(Math.random() * 40),
      confidence: Number((0.91 + Math.random() * 0.08).toFixed(3)),
      timestamp: new Date()
    };
    proofCapital.add(earnedAsset);
    setTotalCapitalAssets(prev => prev + 1);
  };

  // -------------------------------------------------------------
  // Layer 6 State: Multi-Agent Mesh
  // -------------------------------------------------------------
  const agentMesh = [
    { name: "Sentinel", type: "Policy Security Audit", domain: "L7 Guardrails & Sandboxing", status: "Active", throughput: "98.9 MB/s" },
    { name: "Sovereign", type: "Core Consensus Broker", domain: "Universal Intent Resolution", status: "Active", throughput: "124 KB/s" },
    { name: "Strategist", type: "Execution Compiler", domain: "DAG Planning & Inundation", status: "Active", throughput: "450 operations/s" },
    { name: "Optimizer", type: "Resource Allocator", domain: "Hypervisor GC Balancing", status: "Idle", throughput: "0 ops/s" },
    { name: "Forecaster", type: "Trend Projector", domain: "60-Min Reality Charting", status: "Idle", throughput: "0 ops/s" },
    { name: "Risk Engine", type: "Causal Simulator", domain: "Confidence Matrix Scoring", status: "Active", throughput: "12 ms avg" },
    { name: "Execution Agent", type: "Connector Dispatcher", domain: "Enterprise Call Routing", status: "Active", throughput: "49 connections/s" },
    { name: "Verifier", type: "Telemetry Assessor", domain: "Proof Capital Hashing", status: "Idle", throughput: "0 ops/s" }
  ];

  // -------------------------------------------------------------
  // Layer 7 State: Execution Fabric Connectors
  // -------------------------------------------------------------
  const connectorStateList = [
    { name: "SAP S/4HANA Service", type: "RFC/OData Server", status: "CONNECTED", rtt: "12ms", totalCalls: 489 },
    { name: "Oracle Enterprise Cloud", type: "JDBC/ODBC Pools", status: "STABLE", rtt: "19ms", totalCalls: 221 },
    { name: "Salesforce Core CRM", type: "REST Bulk Engine", status: "CONNECTED", rtt: "4ms", totalCalls: 1205 },
    { name: "ServiceNow Workspace", type: "ITIL Webhook Router", status: "STABLE", rtt: "24ms", totalCalls: 890 },
    { name: "Snowflake Analytic Ware", type: "Stage SQL Copy Pipeline", status: "CONNECTED", rtt: "75ms", totalCalls: 156 },
    { name: "PostgreSQL Production DB", type: "Logical replication connection", status: "CONNECTED", rtt: "1.2ms", totalCalls: 14800 },
    { name: "Kubernetes Daemon Set", type: "V1 Ingress Daemon API", status: "ACTIVE", rtt: "0.8ms", totalCalls: 994 }
  ];

  const triggerConnectorTest = (connectorName: string) => {
    addLog("EXECUTION FABRIC", `Executing test payload on target connector: [${connectorName}]...`, "info");
    setTimeout(() => {
      addLog("EXECUTION FABRIC", `Connector [${connectorName}] returned status code 200/OK. High integrity link established.`, "success");
    }, 400);
  };

  // -------------------------------------------------------------
  // Layer 8 State: Policy Engine (OPA)
  // -------------------------------------------------------------
  const [policyRole, setPolicyRole] = useState("STRATEGIST_SATELLITE");
  const [requestedCost, setRequestedCost] = useState(4500);
  const [accessResource, setAccessResource] = useState("/v1/core/hypervisor/gc");
  const [policyDecision, setPolicyDecision] = useState<any>(null);

  const evaluateOPAPolicies = () => {
    // Basic L7 policy logic
    const canExecute = ["SOVEREIGN_NODE", "STRATEGIST_SATELLITE"].includes(policyRole);
    const canSpend = requestedCost <= 15000 || policyRole === "SOVEREIGN_NODE";
    const canAccess = !accessResource.includes("/gc") || policyRole === "SOVEREIGN_NODE" || policyRole === "STRATEGIST_SATELLITE";
    const canModify = policyRole === "SOVEREIGN_NODE";

    setPolicyDecision({
      canExecute,
      canSpend,
      canAccess,
      canModify,
      overallAllowed: canExecute && canSpend && canAccess
    });

    addLog(
      "POLICY ENGINE",
      `OPA Evaluation: Policy query for Role: '${policyRole}', cost limit requested: $${requestedCost}, resource: '${accessResource}'. Result: ${canExecute && canSpend && canAccess ? "ALLOW" : "DENY"}.`,
      canExecute && canSpend && canAccess ? "success" : "warn"
    );
  };

  useEffect(() => {
    evaluateOPAPolicies();
  }, [policyRole, requestedCost, accessResource]);

  // -------------------------------------------------------------
  // Layer 9 State: Digital Twin Simulation
  // -------------------------------------------------------------
  const [twinStrategy, setTwinStrategy] = useState<string>("OPTIMIZED");
  const [simulationStabilityData, setSimulationStabilityData] = useState([
    { scenario: "Base Reality", stability: 99.1, riskPercent: 5, efficiency: 74 },
    { scenario: "Simulated Conservative", stability: 99.8, riskPercent: 12, efficiency: 82 },
    { scenario: "Simulated Optimized", stability: 99.94, riskPercent: 19, efficiency: 95 },
    { scenario: "Simulated Aggressive", stability: 98.4, riskPercent: 44, efficiency: 98 }
  ]);

  // -------------------------------------------------------------
  // Layer 10 State: Impact Verification Engine
  // -------------------------------------------------------------
  const [impactBeforeScale, setImpactBeforeScale] = useState<number>(450);
  const [impactAfterScale, setImpactAfterScale] = useState<number>(534);

  const calculatedRoiFactor = () => {
    const delta = impactAfterScale - impactBeforeScale;
    return (delta / Math.max(impactBeforeScale, 1)) * 100;
  };

  // -------------------------------------------------------------
  // Layer 11 State: Proof Capital Ledger
  // -------------------------------------------------------------
  const [ledgerAssets, setLedgerAssets] = useState([
    { token: "PRFA-LOG-481", target: "MISSION-NEX-01", deltaVerified: "+40% efficiency", hash: "sha256:4ae0...8ef8", confidence: 99.1 },
    { token: "PRFA-LOG-482", target: "MISSION-NEX-02", deltaVerified: "+22% throughput", hash: "sha256:bf23...9a91", confidence: 97.4 },
    { token: "PRFA-GRID-02", target: "MISSION-NEX-03", deltaVerified: "-14% peak spike", hash: "sha256:ff01...edaa", confidence: 98.2 },
    { token: "PRFA-HE-190", target: "MISSION-S01", deltaVerified: "95% GC jitter drop", hash: "sha256:ee41...01f8", confidence: 92.8 }
  ]);

  // -------------------------------------------------------------
  // Layer 12 State: Evolution Engine Auto-Upgrade
  // -------------------------------------------------------------
  const [systemStateLogs, setSystemStateLogs] = useState([
    { version: "Alpha v2.1", pattern: "GC latency anomaly solved patterns", activeRules: 12, reward: "+0.15 IQ" },
    { version: "Core v5.4", pattern: "Dynamic micro-grid threshold auto adjustment", activeRules: 15, reward: "+0.45 IQ" },
    { version: "SIOS V100", pattern: "Omni-connector throughput cascade pattern", activeRules: 18, reward: "+1.90 IQ" }
  ]);

  const triggerEvolutionMining = () => {
    addLog("EVOLUTION ENGINE", "Initiating global mission history pattern mining...", "info");
    setTimeout(() => {
      setActivePoliciesCount(prev => prev + 1);
      setEnterpriseIQFactor(prev => Number((prev + 0.12).toFixed(2)));
      addLog("EVOLUTION ENGINE", "Discovered 1 novel high-performing execution trajectory. Policy upgraded: 'EVOLVED_AUTONOMOUS_L7_BUDGET'. System intelligence increased.", "success");
    }, 600);
  };

  const createCustomCapability = () => {
    if (!customNewCapName) return;
    const newCapObj = {
      id: `cap_custom_${Math.floor(Math.random() * 1000)}`,
      name: customNewCapName,
      version: "v1.0.0",
      confidence: customNewCapConfidence,
      domains: [customNewCapDomain],
      usedCount: 0,
      status: "active" as const
    };
    setCapabilitiesList(prev => [...prev, newCapObj]);
    addLog("CAPABILITY FACTORY", `Synthesized new capability component: '${customNewCapName}' with ${customNewCapConfidence}% confidence interval.`, "success");
    setCustomNewCapName("");
    setEnterpriseIQFactor(prev => Number((prev + 0.35).toFixed(2)));
  };

  const addCustomCapabilityRelation = (source: string, relation: string, target: string) => {
    if (!source || !target) return;
    setCapabilityRelations(prev => [...prev, { source, target, type: relation as any }]);
    addLog("CAPABILITY GRAPH", `Established relation: [${source}] -[${relation}]-> [${target}]`, "success");
    setEnterpriseIQFactor(prev => Number((prev + 0.15).toFixed(2)));
  };

  const triggerSelfIntrospection = () => {
    const auditId = `REF-${Math.floor(Math.random() * 50 + 10)}`;
    const textOptions = [
      "Analyzed the dependency path between 'Pharma Compound Mutation Matcher' and 'Semantic Paradox Resolver'. Output: Corrective reasoning cycle checked out in 1.4ms.",
      "Audited OPA evaluation limits against structural CCPA bounds. Adjusting allowed throughput parameters for sub-grid.",
      "Evaluated the last 50 execution graphs. Suggesting thread-lock optimizations in Neo4j."
    ];
    const chosenText = textOptions[Math.floor(Math.random() * textOptions.length)];
    const newAudit = {
      id: auditId,
      timestamp: new Date().toTimeString().split(' ')[0],
      decisionId: `DEC-${Math.floor(Math.random() * 900 + 100)}`,
      outcomeSuccess: Math.random() > 0.1,
      whyText: chosenText,
      methodAdjusted: "Readjusted weight factors on critical causal nodes.",
      accuracyGain: `+${(Math.random() * 1.5 + 0.2).toFixed(1)}% confidence`
    };
    setMetaReasoningLogs(prev => [newAudit, ...prev]);
    addLog("META-REASONING", `Audit ${auditId} successfully generated by self-reflection cycle.`, "success");
    setEnterpriseIQFactor(prev => Number((prev + 0.25).toFixed(2)));
  };

  const applySelfDesignRefactor = () => {
    if (selfDesignProposal.applied) return;
    setSelfDesignProposal(prev => ({ ...prev, applied: true }));
    setEnterpriseIQFactor(prev => Number((prev + 5.2).toFixed(2)));
    addLog("SELF-DESIGN LAYER", "Applying autonomous architecture refactor. Re-routing Kafka events and multi-threading entity resolution. Throughput increased by +180%.", "success");
  };

  // -------------------------------------------------------------
  // Dynamic Real-time Graph loop
  // -------------------------------------------------------------
  const [stabilityDataHistory, setStabilityDataHistory] = useState([
    { time: "07:49", stability: 99.85, systemIQ: 93.8 },
    { time: "07:50", stability: 99.91, systemIQ: 94.0 },
    { time: "07:51", stability: 99.89, systemIQ: 94.0 },
    { time: "07:52", stability: 99.93, systemIQ: 94.1 },
    { time: "07:53", stability: 99.92, systemIQ: 94.2 },
    { time: "07:54", stability: 99.96, systemIQ: 94.2 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Dynamic feed
      setStabilityDataHistory(prev => {
        const nextTime = new Date().toTimeString().split(' ')[0].substring(0, 5);
        const nextStability = 99.8 + Math.random() * 0.18;
        return [
          ...prev.slice(1),
          { time: nextTime, stability: Number(nextStability.toFixed(4)), systemIQ: enterpriseIQFactor }
        ];
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [enterpriseIQFactor]);

  // -------------------------------------------------------------
  // Full Cascade Simulation loop across all 12 Layers (Autonomous Cascade)
  // -------------------------------------------------------------
  const runFullCascadeSimulation = async () => {
    if (isCascadeSimulating) return;
    setIsCascadeSimulating(true);
    addLog("SIOS ORCHESTRATOR", "Initializing total structural 12-Layer cascade simulation on active environment sandbox...", "success");

    for (let layer = 0; layer < 12; layer++) {
      setCascadeCurrentLayer(layer);
      setActiveLayerIndex(layer);
      addLog("SIOS ORCHESTRATOR", `Propagating data flows through LayerCouch [${layer + 1}/12]: ${layersDef[layer].name}`, "info");
      
      // Perform task triggers aligned with that layer's role
      if (layer === 0) { // CDC Ingestion
        setTotalSimulatedEvents(prev => prev + 120);
      } else if (layer === 1) { // Knowledge Graph
        setTotalGraphNodes(prev => prev + 3);
        setTotalGraphRelations(prev => prev + 2);
      } else if (layer === 3) { // Mission Compile
        compileMission(0);
      } else if (layer === 4) { // DAG Run
        addLog("SIOS ORCHESTRATOR", "Executing temporal DAG inside Couche 5 container grid", "success");
      } else if (layer === 7) { // Policy OPA
        evaluateOPAPolicies();
      } else if (layer === 10) { // Proof Capital
        setTotalCapitalAssets(prev => prev + 1);
      } else if (layer === 11) { // Evolution Engine upgrade
        setEnterpriseIQFactor(prev => Number((prev + 0.15).toFixed(2)));
        setLastEvolvedPolicy("SIOS_CASCADE_trajectory_Z77");
      }

      await new Promise(resolve => setTimeout(resolve, 1100));
    }

    setCascadeCurrentLayer(null);
    setIsCascadeSimulating(false);
    addLog("SIOS ORCHESTRATOR", "L1-L12 cascade pipeline run completely verified. Enterprise Intelligence Capital increment saved.", "success");
  };

  // -------------------------------------------------------------
  // 12-Layer Definitions Array
  // -------------------------------------------------------------
  const layersDef: SIOSLayer[] = [
    {
      number: 1,
      id: "data_fabric",
      name: "Universal Data Fabric",
      shortDesc: "Universal state capture where all raw database, CRM, IoT and financial processes become real-time CDC events.",
      techStack: ["Kafka", "PostgreSQL", "Object Storage", "Redis", "CDC Pipelines"],
      objective: "Convert legacy states, database logs, and enterprise files into synchronous reactive transaction events.",
      status: "active",
      metricLabel: "Total Ingested Events",
      metricValue: totalSimulatedEvents.toLocaleString()
    },
    {
      number: 2,
      id: "knowledge_fabric",
      name: "Knowledge Fabric",
      shortDesc: "Living semantic graph capturing dependencies like: SUPPLIES, CAUSES, RISKS, OPTIMIZES, and INFLUENCES.",
      techStack: ["Neo4j Graph Database", "GraphRAG AI Modality", "Entity Resolution Algorithms"],
      objective: "Map relationships above mere database schemas to model genuine systemic impact vectors.",
      status: "active",
      metricLabel: "Living Knowledge Graph",
      metricValue: `${totalGraphNodes} Nodes / ${totalGraphRelations} Relations`
    },
    {
      number: 3,
      id: "causal_engine",
      name: "Causal Intelligence Engine",
      shortDesc: "System learns from direct Cause → Effect → Impact → Confidence vectors to compute predictive mitigation pathways.",
      techStack: ["Structural Causal Models", "Confidence Probability Trees", "Markov Condition Checks"],
      objective: "Discover proprietary cause-and-effect loops to prevent downtime, loss, or waste autonomously.",
      status: "active",
      metricLabel: "Active Causal Vectors",
      metricValue: `${causalCalculations.length} Scenarios Learned`
    },
    {
      number: 4,
      id: "mission_compiler",
      name: "Mission Compiler",
      shortDesc: "Translates high-level objective parameters (e.g. reduce cost by 12%) into rigorous JSON DAG execution structures.",
      techStack: ["Cognitive Intent Compiler", "Constraint Integrator", "Execution Metric Assessor"],
      objective: "Bridge the gap between human business statements and mechanical runtime execution states.",
      status: "active",
      metricLabel: "Compiled Mission Index",
      metricValue: "Active compiled graph available"
    },
    {
      number: 5,
      id: "graph_runtime",
      name: "Execution Graph Runtime",
      shortDesc: "Executes state-action graphs as a step-by-step DAG: Collect → Analyze → Forecast → Simulate → Decide → Execute → Verify.",
      techStack: ["Temporal", "Ray Parallel Engine", "Kubernetes Native Nodes"],
      objective: "Guarantee state safety and execution tracing across distributed computing nodes.",
      status: isDagRunning ? "processing" : "active",
      metricLabel: "Temporal Worker Pool",
      metricValue: isDagRunning ? "RUNNING PIPELINE" : "STANDBY POOL"
    },
    {
      number: 6,
      id: "agent_mesh",
      name: "Multi-Agent Mesh",
      shortDesc: "Dedicated network of narrow specialist agents working in precise collaboration without permanent debate.",
      techStack: ["Sentinel Agent", "Sovereign Decider", "Execution Agent", "Risk Engine", "Verifier Core"],
      objective: "Enforce strict domain specific responsibility lines for speed, security, and predictability.",
      status: "active",
      metricLabel: "Specialized Agents Registered",
      metricValue: `${agentMesh.length} Active Nodes`
    },
    {
      number: 7,
      id: "execution_fabric",
      name: "Execution Fabric",
      shortDesc: "High-integrity bi-directional connector framework allowing direct, actionable changes to enterprise platforms.",
      techStack: ["SAP S/4HANA", "Oracle ERP", "Salesforce APIs", "ServiceNow Webhooks", "K8s API"],
      objective: "Take real-world cybernetic action rather than merely compiling advisors and guidelines.",
      status: "active",
      metricLabel: "Active Core Adapters",
      metricValue: "7 Stable Service Bindings"
    },
    {
      number: 8,
      id: "policy_engine",
      name: "Policy Engine",
      shortDesc: "Evaluates state actions against strict cryptographic role and monetary boundaries before triggering connectors.",
      techStack: ["Open Policy Agent (OPA)", "RBAC Role Access Control", "ABAC Attribution Guardrails"],
      objective: "Validate transactional safety, spend thresholds, compliance rules, and permission layers.",
      status: "active",
      metricLabel: "OPA Evaluation Result",
      metricValue: policyDecision?.overallAllowed ? "ALLOW (Verified)" : "DENY (Awaiting parameters)"
    },
    {
      number: 9,
      id: "digital_twin",
      name: "Digital Twin",
      shortDesc: "Interactive simulation workspace forecasting reality changes over scenario alternatives prior to commitment.",
      techStack: ["Reality State Mirroring", "Scenario Modifiers", "Simulation Models", "Recharts Forecasts"],
      objective: "Test aggressive optimizer algorithms inside the sandbox before executing on production hardware.",
      status: "active",
      metricLabel: "Twin Strategy Core",
      metricValue: `${twinStrategy} DECISION MODE`
    },
    {
      number: 10,
      id: "impact_verifier",
      name: "Impact Verification Engine",
      shortDesc: "Calculates the strict BEFORE vs AFTER metric delta, verifying confidence coefficient metrics.",
      techStack: ["Delta Analysis Matrix", "Confidence Interval Audit", "Statistical Verification Framework"],
      objective: "Provide concrete, audited measurements of the ROI of system intervention.",
      status: "active",
      metricLabel: "Current Verified Return",
      metricValue: `+${calculatedRoiFactor().toFixed(2)}% ROI Delta`
    },
    {
      number: 11,
      id: "proof_capital",
      name: "Proof Capital",
      shortDesc: "Earned outcomes are compiled into sovereign, immutable Proof Assets forming strategic Enterprise Capital.",
      techStack: ["Outcome Ledger Keys", "Proof Evidence Accumulator", "Intelligence Resource Ledger"],
      objective: "Translate repetitive successful results into permanent, competitive technical barriers to entry.",
      status: "active",
      metricLabel: "Proof Asset Capital Ledger",
      metricValue: `${totalCapitalAssets} Total Verified Bonds`
    },
    {
      number: 12,
      id: "evolution_engine",
      name: "Evolution Engine",
      shortDesc: "Learns from optimal system trajectories to update RBAC policies, miner thresholds, and specialized agents.",
      techStack: ["Trajectory Pattern Mining", "Policy Autonomic Upgrades", "L7 Agent Self-optimization"],
      objective: "Enable true autonomous adaptation based on audited high-confidence ledger success metrics.",
      status: "active",
      metricLabel: "Enterprise IQ Level",
      metricValue: `${enterpriseIQFactor} IQ Core`
    }
  ];

  const currentLayer = layersDef[activeLayerIndex];

  return (
    <div id="nexus-exec-matrix-root" className="bg-[#050814]/70 backdrop-blur-md rounded-2xl border border-zinc-900 overflow-hidden text-zinc-100 flex flex-col font-sans">
      {/* 1. Stunning Banner HUD */}
      <div className="bg-gradient-to-r from-blue-950/40 via-indigo-950/30 to-purple-950/40 p-6 border-b border-zinc-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="p-1 px-2.5 rounded-full text-[10px] uppercase font-mono tracking-widest bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              L7 Target Architecture: SIOS Core
            </span>
            <span className="p-1 px-2.5 rounded-full text-[10px] uppercase font-mono tracking-widest bg-purple-500/10 text-purple-400 border border-purple-500/21">
              Nexus Omega V100 North Star
            </span>
            <span className="p-1 px-2.5 rounded-full text-[10px] uppercase font-mono tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 animate-pulse">
              Sandbox Live
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Layers className="text-cyan-400 w-6 h-6 animate-pulse" />
            NEXUS OMEGA™ SIOS
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-2xl font-mono leading-relaxed">
            Strategic Intelligence & Optimization System. An enterprise decision and execution mesh utilizing high-fidelity data extraction cascades, dynamic Neo4j graphs, and automated policy guardrails.
          </p>
        </div>

        {/* Global HUD Stats Counter Bar */}
        <div className="flex flex-wrap items-center gap-4 bg-zinc-950/50 p-4 rounded-xl border border-zinc-900 font-mono text-[11px] self-start md:self-auto shadow-inner">
          <div>
            <div className="text-zinc-500 text-[10px] uppercase">Enterprise IQ Level</div>
            <div className="text-cyan-400 font-bold text-sm tracking-tight">{enterpriseIQFactor}%</div>
          </div>
          <div className="border-l border-zinc-800 h-8 hidden sm:block" />
          <div>
            <div className="text-zinc-500 text-[10px] uppercase">Proof Capital Assets</div>
            <div className="text-emerald-400 font-bold text-sm tracking-tight">{totalCapitalAssets} Bonds</div>
          </div>
          <div className="border-l border-zinc-800 h-8 hidden sm:block" />
          <div>
            <div className="text-zinc-500 text-[10px] uppercase">Active Graph Nodes</div>
            <div className="text-purple-400 font-bold text-sm tracking-tight">{totalGraphNodes} Units</div>
          </div>
          <div className="border-l border-zinc-800 h-8 hidden sm:block" />
          <div>
            <button
              onClick={runFullCascadeSimulation}
              disabled={isCascadeSimulating}
              className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white rounded text-xs hover:shadow-lg hover:shadow-cyan-500/10 cursor-pointer flex items-center gap-1.5 transition-all disabled:opacity-40"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCascadeSimulating ? "animate-spin" : ""}`} />
              {isCascadeSimulating ? "CASCADING RUN..." : "CASCADE SIMULATION"}
            </button>
          </div>
        </div>
      </div>

      {/* Universal Motive Selection Bar */}
      <div className="bg-[#090d22] border-b border-zinc-900 px-6 py-4">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 text-purple-400 rotate-12" /> Active Cognitive Phase
            </span>
            <h3 className="text-sm font-bold text-zinc-100 font-mono mt-0.5">
              Intelligence Domain Value Motor
            </h3>
            <p className="text-[11px] text-zinc-400 font-mono">
              The system can align itself with multiple non-economic value structures to accumulate proprietary intellectual assets.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-w-4xl w-full">
            {[
              { id: "economic", label: "Economic Opt", emoji: "💼", color: "border-cyan-500/20 text-cyan-400", desc: "Minimize raw logistics and resource overhead costs" },
              { id: "discovery", label: "Discovery Intel", emoji: "🔬", color: "border-emerald-500/20 text-emerald-400", desc: "Formulate scientific patents, biotech matchers, & original structures" },
              { id: "strategic", label: "Strategic", emoji: "🛰️", color: "border-purple-500/20 text-purple-400", desc: "Aggregate weak signals and model long-term causal risk propagation" },
              { id: "innovation", label: "Innovation", emoji: "💡", color: "border-amber-500/20 text-amber-400", desc: "Mutate and combine new operational topologies under validation loops" },
              { id: "scientific", label: "Scientific", emoji: "🧪", color: "border-teal-500/20 text-teal-400", desc: "Read literature, resolve logic contradictions, and mine paper hypes" },
              { id: "civilization", label: "Civilization", emoji: "🌍", color: "border-sky-500/20 text-sky-400", desc: "Graph macro climate models, resource transport grids, and public wellness" },
              { id: "autonomous_research", label: "Auto Research", emoji: "🌀", color: "border-rose-500/20 text-rose-400", desc: "Run hypothesis experiments recursively to validate automated findings" },
              { id: "reality_modeling", label: "Reality Mold", emoji: "🧱", color: "border-orange-500/20 text-orange-400", desc: "Build exact living virtual representations of physical entity-law grids" },
              { id: "intel_amplification", label: "Amplifier", emoji: "🧠", color: "border-fuchsia-500/20 text-fuchsia-400", desc: "Augment baseline human operator foresight through custom sensory overlays" },
              { id: "singularity", label: "Singularity Node", emoji: "💫", color: "border-red-500/20 text-red-500 font-bold", desc: "Every transaction generates Data, Knowledge, Prediction & Discovery Capital" }
            ].map((d) => {
              const isSelected = intelligenceDomain === d.id;
              return (
                <button
                  key={d.id}
                  title={d.desc}
                  onClick={() => {
                    setIntelligenceDomain(d.id as any);
                    addLog("COGNITIVE ROUTER", `Switched active IQ motor to [${d.label.toUpperCase()}] phase. Re-aligning L7 metrics.`, "success");
                    setEnterpriseIQFactor(prev => Number((prev + (Math.random() * 0.4 - 0.2)).toFixed(2)));
                  }}
                  className={`p-2 rounded-lg border text-left flex flex-col justify-between font-mono text-[10.5px] cursor-pointer transition-all ${
                    isSelected
                      ? "bg-zinc-900 border-white/60 shadow-[0_0_8px_rgba(255,255,255,0.1)] scale-[1.01]"
                      : "bg-[#040611] hover:bg-zinc-900/40 border-zinc-900"
                  }`}
                >
                  <div className="flex justify-between items-center w-full text-zinc-500">
                    <span>{d.emoji}</span>
                    <span className={`text-[8px] uppercase tracking-widest ${isSelected ? "text-white" : "text-zinc-600"}`}>
                      {isSelected ? "ACTIVE" : "STANDBY"}
                    </span>
                  </div>
                  <div className={`mt-1 font-bold ${isSelected ? d.color : "text-zinc-400"}`}>
                    {d.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Main 12-Layer Grid Workplace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
        
        {/* Left column: 12-Layer Navigation stack (4 Columns Span) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
              Structural Layer Pipeline
            </span>
            <span className="text-[9px] font-mono text-cyan-400">
              Select any Layer index to configure
            </span>
          </div>

          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-2 custom-scrollbar">
            {layersDef.map((layer, idx) => {
              const isSelected = idx === activeLayerIndex;
              const isCascadeActive = cascadeCurrentLayer === idx;
              
              return (
                <div
                  key={layer.id}
                  onClick={() => !isCascadeSimulating && setActiveLayerIndex(idx)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected 
                      ? "bg-cyan-950/25 border-cyan-500/60 shadow-[0_0_12px_rgba(6,182,212,0.12)]" 
                      : isCascadeActive 
                        ? "bg-purple-950/20 border-purple-500/80 shadow-[0_0_12px_rgba(147,51,234,0.15)] scale-[1.01]"
                        : "bg-zinc-900/30 border-zinc-850 hover:bg-zinc-900/50 hover:border-zinc-800"
                  } ${isCascadeSimulating && !isCascadeActive ? "opacity-45 pointer-events-none" : ""}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded ${
                      isSelected 
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" 
                        : isCascadeActive 
                          ? "bg-purple-500/15 text-purple-400 border border-purple-500/20 animate-pulse"
                          : "bg-zinc-950 text-zinc-400 border border-zinc-850"
                    }`}>
                      COUCH 0{layer.number}
                    </span>
                    <span className="text-[9px] font-mono text-zinc-500">
                      {layer.metricLabel}: <span className={isSelected ? "text-cyan-400 font-bold" : "text-white"}>{layer.metricValue}</span>
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-white tracking-tight flex items-center gap-1.5 mt-1.5">
                    {layer.name}
                    {isCascadeActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                    )}
                  </h4>
                  <p className="text-[10px] text-zinc-400 font-mono leading-normal mt-1 line-clamp-1">
                    {layer.shortDesc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-900 space-y-2">
            <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Target Infrastructure</span>
            <div className="flex flex-wrap gap-1 font-mono text-[8px]">
              {["React 19", "TypeScript", "Tailwind", "Temporal", "Ray", "Neo4j", "PostgreSQL", "Kafka", "OPA", "Prometheus"].map((t) => (
                <span key={t} className="bg-zinc-900 px-1.5 py-0.5 rounded text-zinc-400 border border-zinc-850">{t}</span>
              ))}
            </div>
            <p className="text-[9.5px] text-zinc-500 leading-normal font-mono pt-1">
              Optimal system value accrues proprietary causal intelligence assets rather than unrequested static visual features.
            </p>
          </div>
        </div>

        {/* Right column: Dynamic Focus Workspace Panel (8 Columns Span) */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          
          {/* Main Focus Layer Details */}
          <div className="bg-zinc-950/85 p-6 rounded-2xl border border-zinc-900 flex-1 flex flex-col justify-between">
            <div>
              {/* Header inside Focus Panel */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-zinc-900">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                    Couche 0{currentLayer.number} Detailed Controller
                  </span>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                    {currentLayer.name}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {currentLayer.techStack.map((tech) => (
                    <span key={tech} className="bg-zinc-900/60 text-zinc-300 px-2.5 py-1 rounded-md border border-zinc-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Layer Objective Description */}
              <div className="py-4 font-mono text-xs text-zinc-400 border-b border-zinc-900/40 leading-relaxed mb-6">
                <span className="text-cyan-400 font-semibold uppercase">Operational Objective: </span>
                {currentLayer.objective}
              </div>

              {/* Dynamic Interactive Components based on the selected Layer */}
              
              {/* COUCH 1: Universal Data Fabric */}
              {currentLayer.number === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-zinc-900/20 p-4 rounded-xl border border-zinc-850 space-y-4">
                    <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
                      Simulate CDC Web Ingress Event
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                      <div>
                        <label className="block text-[10px] text-zinc-400 mb-1">DATA STREAM SOURCE</label>
                        <select
                          value={cdcEventSource}
                          onChange={(e) => setCdcEventSource(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none focus:border-cyan-500"
                        >
                          <option value="ERP">ERP Outbound ECC</option>
                          <option value="CRM">Salesforce Lead Queue</option>
                          <option value="Databases">PostgreSQL Pool Influx</option>
                          <option value="IoT">MQTT Sensor Hub</option>
                          <option value="MarketData">Bloomberg Financial Stream</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-[10px] text-zinc-400 mb-1">EVENT STRUCURED PAYLOAD (JSON)</label>
                        <input
                          type="text"
                          value={cdcEventPayload}
                          onChange={(e) => setCdcEventPayload(e.target.value)}
                          placeholder='{"order_id":"OR-12","status":"DELAYED"}'
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none font-mono focus:border-cyan-500 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={triggerCdcIngest}
                        className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-mono rounded text-xs flex items-center gap-1 cursor-pointer transition-all"
                      >
                        <PlusCircle className="w-4 h-4" />
                        PUBLISH CDC TO KAFKA EVENT QUEUE
                      </button>
                    </div>
                  </div>

                  {/* CDC Ingestion Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 font-mono text-xs">
                    {Object.entries(cdcStats).map(([sourceName, val]) => (
                      <div key={sourceName} className="bg-zinc-900/40 p-3 rounded-lg border border-zinc-850">
                        <span className="text-zinc-500 block text-[9px] uppercase">{sourceName} events</span>
                        <span className="text-cyan-400 font-bold text-sm">{(val).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COUCH 2: Knowledge Fabric */}
              {currentLayer.number === 2 && (
                <div className="space-y-6 animate-fade-in">
                  {/* Unified Reality Graph edge merge */}
                  <div className="bg-zinc-900/20 p-4 rounded-xl border border-zinc-850 font-mono text-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                      <span className="text-cyan-400 font-bold uppercase text-[10px]">Unified Reality Graph Node Constructor</span>
                      <span className="text-zinc-500 text-[9px]">CAUSES • ENABLES • CONSTRAINS • DEPENDS_ON • PREDICTS • CREATES</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                      <div>
                        <label className="block text-[10px] text-zinc-400 mb-1 uppercase">Source Label</label>
                        <input
                          type="text"
                          value={sourceNode}
                          onChange={(e) => setSourceNode(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none text-xs"
                          placeholder="e.g., Biotech Compound"
                        />
                        <div className="mt-1 flex gap-1">
                          {["Hypothesis", "Object", "Capability"].slice(0, 3).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setSourceNode(prev => prev.includes("(") ? `${prev.split(" (")[0]} (${type})` : `${prev} (${type})`)}
                              className="text-[8px] bg-zinc-900 px-1 py-0.5 text-zinc-400 rounded hover:text-white"
                            >
                              +{type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-zinc-400 mb-1 uppercase">Relation Type</label>
                        <select
                          value={selectedRelation}
                          onChange={(e) => setSelectedRelation(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none text-xs text-purple-400"
                        >
                          {["CAUSES", "ENABLES", "CONSTRAINS", "DEPENDS_ON", "PREDICTS", "CREATES"].map((r) => (
                            <option key={r} value={r}>{r}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] text-zinc-400 mb-1 uppercase">Target Label</label>
                        <input
                          type="text"
                          value={targetNode}
                          onChange={(e) => setTargetNode(e.target.value)}
                          className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none text-xs"
                          placeholder="e.g., Target Protein"
                        />
                        <div className="mt-1 flex gap-1">
                          {["Concept", "Process", "Decision"].map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setTargetNode(prev => prev.includes("(") ? `${prev.split(" (")[0]} (${type})` : `${prev} (${type})`)}
                              className="text-[8px] bg-zinc-900 px-1 py-0.5 text-zinc-400 rounded hover:text-white"
                            >
                              +{type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-zinc-400 mb-1">CONF ({relationConfidence}%)</label>
                        <input
                          type="range"
                          min="40"
                          max="100"
                          value={relationConfidence}
                          onChange={(e) => setRelationConfidence(Number(e.target.value))}
                          className="w-full accent-cyan-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer mt-2"
                        />
                      </div>

                      <div className="flex items-end">
                        <button
                          onClick={mergeGraphRelation}
                          className="w-full py-2 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-mono rounded cursor-pointer transition-all flex items-center justify-center gap-1.5 text-xs font-bold"
                        >
                          <PlusCircle className="w-4 h-4" />
                          MERGE REALITY
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Graph visualization list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
                    <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl max-h-56 overflow-y-auto">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Simulated Reality Cypher Streams</span>
                      <div className="space-y-2 text-[10.5px]">
                        {livingGraphRelations.map((edge, idx) => (
                          <div key={idx} className="p-1.5 bg-zinc-900/30 border border-zinc-850 text-zinc-300 rounded leading-relaxed">
                            <span className="text-zinc-500 font-bold">MERGE</span>{" "}
                            <span className="text-cyan-400">(:RealityNode {"{label:"} "{edge.source}"{"}"})</span>
                            <span className="text-zinc-400 mx-1">-[:{edge.type} {"{"}confidence: {edge.confidence}%{"}"}]-&gt;</span>
                            <span className="text-purple-400">(:RealityNode {"{label:"} "{edge.target}"{"}"})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive chart model mockup */}
                    <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl relative h-56 overflow-hidden flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">Active Reality Map (Multidimensional Node Projections)</span>
                      
                      <div className="relative w-full h-36 border border-dashed border-zinc-900 bg-[#02050f] rounded-lg overflow-hidden flex items-center justify-center">
                        <div className="absolute w-16 h-16 rounded-full border border-cyan-500/10 animate-pulse pointer-events-none" />
                        <div className="absolute w-28 h-28 rounded-full border border-purple-500/10 animate-ping pointer-events-none" />
                        
                        <div className="z-10 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white text-[9.5px] px-3 py-1 rounded-full border border-cyan-400/30 font-mono shadow-[0_0_12px_rgba(6,182,212,0.3)]">
                          Unified: {sourceNode.split(" (")[0] || "Concept Core"}
                        </div>
                        <div className="absolute top-4 left-4 bg-zinc-900 border border-emerald-500 text-emerald-400 text-[8px] px-2 py-0.5 rounded font-mono">
                          Org Agent: Sovereign
                        </div>
                        <div className="absolute bottom-4 right-4 bg-zinc-900 border border-purple-500 text-purple-400 text-[8px] px-2 py-0.5 rounded font-mono">
                          Hypothesis: Mutation_V1
                        </div>
                        <div className="absolute top-2 w-20 h-1 border-t border-purple-500/30 transform rotate-12" />
                      </div>

                      <div className="text-[9.5px] font-mono text-zinc-500 text-right">
                        Simulating GraphRAG live context resolution. 
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* COUCH 3: Causal Intelligence Engine */}
              {currentLayer.number === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <span className="text-xs font-mono text-zinc-400 block pb-2">
                    Causal reasoning mapping how failures cascade to revenue impacts.
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {causalCalculations.map((calc, i) => (
                      <div key={i} className="p-4 rounded-xl bg-zinc-900/35 border border-zinc-850/70 space-y-3 font-mono">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-purple-400 font-bold block bg-purple-500/5 px-2 py-0.5 rounded border border-purple-500/10">Vector A0{i+1}</span>
                          <span className="text-cyan-400 font-bold">{calc.likelihood}% Confidence</span>
                        </div>

                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="text-zinc-500 text-[10px]">CAUSE:</span>
                            <span className="text-zinc-200 font-semibold">{calc.cause}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-zinc-500 text-[10px]">EFFECT:</span>
                            <span className="text-zinc-400">{calc.effect}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-zinc-500 text-[10px]">IMPACT:</span>
                            <span className="text-red-400 font-bold">{calc.outcome} ({calc.impactEstimate})</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-cyan-950/5 border border-cyan-500/15 font-mono text-xs text-zinc-400 leading-relaxed">
                    <span className="text-cyan-400 font-bold">Causal Advantage: </span>
                    Unlike standard generative AI, this engine learns invariant representations to simulate countermeasures before taking live actions.
                  </div>
                </div>
              )}

              {/* COUCH 4: Mission Compiler */}
              {currentLayer.number === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-zinc-400 block uppercase">
                      Select Human Statement to Compile Into DAG Structure
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {missionPresets.map((p, index) => (
                        <div
                          key={p.goalId}
                          onClick={() => compileMission(index)}
                          className={`p-3 rounded-lg border cursor-pointer font-mono text-xs transition-all ${
                            activePresetIndex === index
                              ? "bg-cyan-500/10 border-cyan-500/60 text-white font-bold"
                              : "bg-zinc-900/30 border-zinc-850 text-zinc-400 hover:border-zinc-800"
                          }`}
                        >
                          <div className="text-[10px] text-cyan-400 font-mono mb-1">{p.goalId}</div>
                          <div>{p.objective}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Output panel */}
                  <div className="bg-zinc-950 rounded-xl border border-zinc-900 p-4">
                    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 mb-2.5">
                      <span>COMPILED MISSION GRAPH OUTPUT</span>
                      <span className="text-cyan-400">STATE: COMPILED_OK</span>
                    </div>
                    <pre className="text-[10.5px] font-mono text-cyan-300 leading-normal overflow-x-auto max-h-56 select-all p-3 bg-[#02050e] rounded">
                      {compiledMissionJson}
                    </pre>
                  </div>
                </div>
              )}

              {/* COUCH 5: Execution Graph Runtime */}
              {currentLayer.number === 5 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-zinc-900/30 p-4 rounded-xl border border-zinc-850">
                    <div className="font-mono text-xs">
                      <span className="text-zinc-500">Active Pipeline Instance: </span>
                      <span className="text-cyan-400">OBJECTIVE_GOAL_L12_DAG</span>
                    </div>

                    <button
                      onClick={triggerDagRuntime}
                      disabled={isDagRunning}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 font-mono text-xs font-semibold text-white rounded-lg flex items-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer shadow-lg"
                    >
                      <Workflow className="w-4 h-4" />
                      {isDagRunning ? "RUNNING TEMPORAL DAG..." : "START RUNTIME DAG"}
                    </button>
                  </div>

                  {/* Horizontal visual DAG Nodes */}
                  <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 relative mt-4">
                    {dagSequence.map((step, idx) => {
                      const StepIcon = step.icon;
                      const isCompleted = idx < dagStepIndex || (dagStepIndex === -1 && dagResults.length > 0);
                      const isProcessing = idx === dagStepIndex;
                      
                      return (
                        <div
                          key={step.name}
                          className={`p-3 rounded-lg border font-mono transition-all flex flex-col justify-between text-left ${
                            isProcessing
                              ? "bg-cyan-950/20 border-cyan-400 scale-[1.03] shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                              : isCompleted
                                ? "bg-zinc-900/40 border-emerald-500/40 text-emerald-400/90"
                                : "bg-zinc-950 border-zinc-900 text-zinc-500"
                          }`}
                        >
                          <div>
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-[8px] text-zinc-500">STEP 0{idx + 1}</span>
                              <StepIcon className={`w-3 h-3 ${isProcessing ? "text-cyan-400 animate-pulse" : isCompleted ? "text-emerald-400" : "text-zinc-600"}`} />
                            </div>
                            <h5 className="text-[11px] font-bold text-white tracking-tight leading-snug">{step.name}</h5>
                          </div>
                          
                          <div className="text-[7.5px] mt-2 leading-tight">
                            {isProcessing ? "Active processing..." : isCompleted ? "Completed OK" : "Pending..."}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* COUCH 6: Multi-Agent Mesh */}
              {currentLayer.number === 6 && (
                <div className="space-y-4 animate-fade-in">
                  <span className="text-xs font-mono text-zinc-400 block">
                    Specialized agents run within locked subdomains to prevent endless coordination debate.
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {agentMesh.map((agent) => (
                      <div key={agent.name} className="p-3 bg-zinc-900/30 border border-zinc-850/80 rounded-xl flex items-center justify-between font-mono text-xs">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="font-bold text-white">{agent.name} Agent</span>
                          </div>
                          <span className="text-[10px] text-zinc-500 block mt-0.5">{agent.type} — {agent.domain}</span>
                        </div>

                        <div className="text-right text-[10px]">
                          <span className={`px-2 py-0.5 rounded text-[8.5px] font-bold ${
                            agent.status === "Active" ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-900 text-zinc-500"
                          }`}>{agent.status}</span>
                          <span className="block text-zinc-500 text-[8px] mt-1">{agent.throughput}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COUCH 7: Execution Fabric (Connectors) */}
              {currentLayer.number === 7 && (
                <div className="space-y-4 animate-fade-in">
                  <span className="text-xs font-mono text-zinc-400 block">
                    Ingress-egress adapters linking actual enterprise state pools. Click to test connections.
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {connectorStateList.map((conn) => (
                      <div key={conn.name} className="p-3.5 rounded-xl bg-zinc-900/30 border border-zinc-850 font-mono text-xs flex flex-col justify-between h-28">
                        <div className="flex justify-between items-center">
                          <span className="text-white font-bold">{conn.name}</span>
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]" />
                        </div>
                        <span className="text-[10px] text-zinc-500 block">{conn.type} | rtt: {conn.rtt}</span>

                        <div className="flex justify-between items-center pt-2 mt-2 border-t border-zinc-900">
                          <span className="text-[9px] text-zinc-500">Calls: {conn.totalCalls}</span>
                          <button
                            onClick={() => triggerConnectorTest(conn.name)}
                            className="bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white px-2 py-1 rounded text-[9px] cursor-pointer"
                          >
                            Sync Test
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COUCH 8: Policy Engine */}
              {currentLayer.number === 8 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-zinc-900/20 p-4 rounded-xl border border-zinc-850 grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
                    <div>
                      <label className="block text-[10px] text-zinc-400 mb-1">CLIENT ASSIGNED ROLE (RBAC)</label>
                      <select
                        value={policyRole}
                        onChange={(e) => setPolicyRole(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none"
                      >
                        <option value="STRATEGIST_SATELLITE">Strategist Satellite Node</option>
                        <option value="SOVEREIGN_NODE">Sovereign Principal Node</option>
                        <option value="EXTERNAL_GUEST">External Untrusted Lead</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-400 mb-1">TRANSACTION COST CEILING</label>
                      <input
                        type="number"
                        value={requestedCost}
                        onChange={(e) => setRequestedCost(Number(e.target.value))}
                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-zinc-400 mb-1">TARGET COGNITIVE RESOURCE PATH</label>
                      <input
                        type="text"
                        value={accessResource}
                        onChange={(e) => setAccessResource(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none"
                      />
                    </div>
                  </div>

                  {/* Decison display */}
                  {policyDecision && (
                    <div className={`p-4 rounded-xl border font-mono text-xs ${
                      policyDecision.overallAllowed 
                        ? "bg-emerald-950/10 border-emerald-500/20 text-emerald-400" 
                        : "bg-red-950/10 border-red-500/20 text-red-400"
                    }`}>
                      <div className="flex items-center gap-2 font-bold mb-3">
                        <Shield className="w-4.5 h-4.5" />
                        OPA EVALUATOR RESULT: {policyDecision.overallAllowed ? "ALLOWED_TRANSACTION" : "DENIED_TRANSACTION"}
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[11px] text-zinc-300">
                        <div>
                          <span className="block text-zinc-500 text-[9px] uppercase">Can Execute Code?</span>
                          <span className={policyDecision.canExecute ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                            {policyDecision.canExecute ? "Passed" : "Failed"}
                          </span>
                        </div>
                        <div>
                          <span className="block text-zinc-500 text-[9px] uppercase">Budget Allowed?</span>
                          <span className={policyDecision.canSpend ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                            {policyDecision.canSpend ? "Passed" : "Failed"}
                          </span>
                        </div>
                        <div>
                          <span className="block text-zinc-500 text-[9px] uppercase">Can Access Workspace?</span>
                          <span className={policyDecision.canAccess ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                            {policyDecision.canAccess ? "Passed" : "Failed"}
                          </span>
                        </div>
                        <div>
                          <span className="block text-zinc-500 text-[9px] uppercase">Can Modify System?</span>
                          <span className={policyDecision.canModify ? "text-emerald-400 font-bold" : "text-red-400 font-bold"}>
                            {policyDecision.canModify ? "Passed" : "Failed"}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* COUCH 9: Digital Twin */}
              {currentLayer.number === 9 && (
                <div className="space-y-6 animate-fade-in font-mono text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Evaluate impact scenarios before taking kinetic sandbox action:</span>
                    <div className="flex gap-2 bg-zinc-950 p-1 border border-zinc-850 rounded">
                      {["OPTIMIZED", "AGGRESSIVE", "CONSERVATIVE"].map((s) => (
                        <button
                          key={s}
                          onClick={() => setTwinStrategy(s)}
                          className={`px-3 py-1 rounded text-[10px] uppercase font-bold transition-all cursor-pointer ${
                            twinStrategy === s ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-zinc-500 hover:text-white"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Visual Charts */}
                    <div className="bg-zinc-900/20 p-4 border border-zinc-850 rounded-xl h-48">
                      <span className="text-[10px] text-zinc-500 uppercase block mb-3">Hypothetical Simulation Projections</span>
                      <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={simulationStabilityData}>
                          <XAxis dataKey="scenario" fontSize={8} stroke="#46495c" />
                          <YAxis domain={[0, 100]} fontSize={8} stroke="#46495c" />
                          <Tooltip contentStyle={{ fontSize: '10px', backgroundColor: '#090d1f', borderColor: '#1f2937' }} />
                          <Bar dataKey="efficiency" fill="#8884d8" name="Efficiency %">
                            {simulationStabilityData.map((entry, index) => {
                              const isFocus = (entry.scenario.includes("Optimized") && twinStrategy === "OPTIMIZED") ||
                                              (entry.scenario.includes("Aggressive") && twinStrategy === "AGGRESSIVE") ||
                                              (entry.scenario.includes("Conservative") && twinStrategy === "CONSERVATIVE");
                              return (
                                <Cell key={`cell-${index}`} fill={isFocus ? "#00f0ff" : "#2a2d3e"} />
                              );
                            })}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl space-y-3 font-mono">
                      <span className="text-[10px] text-zinc-500 uppercase block">Active Twin Simulation Metrics</span>
                      {simulationStabilityData.map((s, index) => (
                        <div key={index} className="flex justify-between items-center text-[11px] py-1 border-b border-zinc-900">
                          <span className="text-zinc-400">{s.scenario}</span>
                          <div className="flex gap-4">
                            <span>Stability: <span className="text-emerald-400">{s.stability}%</span></span>
                            <span>Risk: <span className="text-red-400">{s.riskPercent}%</span></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* COUCH 10: Impact Verification Engine */}
              {currentLayer.number === 10 && (
                <div className="space-y-6 animate-fade-in font-mono text-xs">
                  <div className="bg-zinc-900/20 p-5 rounded-xl border border-zinc-850 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-semibold text-white mb-4 uppercase tracking-wider">
                        Baseline ROI Slider Inputs
                      </h4>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-zinc-400">Before Intervention Metric</span>
                            <span className="text-cyan-400">{impactBeforeScale} kW/s</span>
                          </div>
                          <input
                            type="range"
                            min="100"
                            max="1000"
                            value={impactBeforeScale}
                            onChange={(e) => setImpactBeforeScale(Number(e.target.value))}
                            className="w-full accent-cyan-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-zinc-400">After Intervention Metric</span>
                            <span className="text-emerald-400">{impactAfterScale} kW/s</span>
                          </div>
                          <input
                            type="range"
                            min="200"
                            max="1500"
                            value={impactAfterScale}
                            onChange={(e) => setImpactAfterScale(Math.max(impactBeforeScale + 5, Number(e.target.value)))}
                            className="w-full accent-emerald-500 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl flex flex-col justify-between">
                      <span className="text-[10px] text-zinc-500 uppercase">Calculated Delta Impact Return</span>
                      
                      <div className="my-3 text-center">
                        <span className="text-emerald-400 text-3xl font-bold font-mono">
                          +{calculatedRoiFactor().toFixed(1)}%
                        </span>
                        <span className="block text-[10px] text-zinc-400 mt-1">ROI Efficiency Gain Delta</span>
                      </div>

                      <div className="text-[9.5px] text-zinc-400 leading-relaxed border-t border-zinc-900 pt-2 text-center">
                        Confidence Interval rating computed: <span className="text-cyan-400 font-bold">98.6% verified</span>.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* COUCH 11: Capability Vault & Proof Capital */}
              {currentLayer.number === 11 && (
                <div className="space-y-6 animate-fade-in font-mono text-xs">
                  <div className="border-b border-zinc-900 pb-2">
                    <span className="text-zinc-400 block mb-1">
                      Sovereign Capability Accumulation Matrix & Cryptographic Proof Ledger
                    </span>
                    <p className="text-[10px] text-zinc-500 leading-normal">
                      The core SIOS V100 protocol registers verified strategic transformations of reality as persistent software capabilities in the Vault.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                    {/* Left Column: Capability Synthesizer & List */}
                    <div className="xl:col-span-7 space-y-4">
                      <div className="bg-[#070b1e]/60 p-4 border border-zinc-850 rounded-xl space-y-3">
                        <span className="text-cyan-400 font-bold text-[10px] uppercase block">Synthesize New Capability Component</span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            placeholder="Capability Name"
                            value={customNewCapName}
                            onChange={(e) => setCustomNewCapName(e.target.value)}
                            className="bg-zinc-950 border border-zinc-850 p-2 rounded text-zinc-200 outline-none"
                          />
                          <select
                            value={customNewCapDomain}
                            onChange={(e) => setCustomNewCapDomain(e.target.value)}
                            className="bg-zinc-950 border border-zinc-850 p-2 rounded text-cyan-400 outline-none"
                          >
                            <option value="scientific">Scientific Invention</option>
                            <option value="discovery">Discovery Intel</option>
                            <option value="strategic">Strategic Precursor</option>
                            <option value="autonomous_research">Autonomous Hypo</option>
                            <option value="intel_amplification">Intel Amplifier</option>
                          </select>
                          <div className="flex items-center gap-2">
                            <span className="text-[9px] text-zinc-500">Conf: {customNewCapConfidence}%</span>
                            <button
                              onClick={createCustomCapability}
                              className="flex-1 py-2 bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-mono text-[10px] font-bold rounded hover:shadow-lg hover:shadow-cyan-500/10 cursor-pointer"
                            >
                              SYNTHESIZE
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Living Vault Directory */}
                      <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl space-y-2">
                        <span className="text-[10px] text-zinc-500 uppercase block">Active Capability Vault Registry</span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                          {capabilitiesList.map((cap) => (
                            <div key={cap.id} className="p-2 bg-zinc-900/30 border border-zinc-850 rounded flex justify-between items-center text-[10.5px]">
                              <div>
                                <span className="text-zinc-200 font-bold">{cap.name}</span>
                                <div className="flex gap-1.5 mt-0.5 text-[8.5px]">
                                  <span className="text-purple-400 uppercase">{cap.domains[0]}</span>
                                  <span className="text-zinc-650">•</span>
                                  <span className="text-zinc-500">{cap.version}</span>
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="text-emerald-400 block font-bold">{cap.confidence}%</span>
                                <span className="text-zinc-500 text-[8px] uppercase">{cap.status}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Capability Edge Builder */}
                      <div className="bg-zinc-900/15 p-3 border border-zinc-900 rounded-lg space-y-2">
                        <span className="text-[9.5px] text-zinc-500 uppercase block">Capability Relation Graph Links</span>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                          <input
                            type="text"
                            id="cap-edge-src"
                            placeholder="Source Capability"
                            defaultValue="Pharma Compound Mutation Matcher"
                            className="sm:col-span-4 bg-zinc-950 border border-zinc-850 p-1.5 rounded text-zinc-300 text-xxs outline-none"
                          />
                          <select
                            id="cap-edge-rel"
                            defaultValue="REQUIRES"
                            className="sm:col-span-3 bg-zinc-950 border border-zinc-850 p-1.5 rounded text-purple-400 text-xxs outline-none"
                          >
                            <option value="REQUIRES">REQUIRES</option>
                            <option value="ENABLES">ENABLES</option>
                            <option value="IMPROVES">IMPROVES</option>
                            <option value="COMPOSES">COMPOSES</option>
                            <option value="EXTENDS">EXTENDS</option>
                          </select>
                          <input
                            type="text"
                            id="cap-edge-tgt"
                            placeholder="Target Capability"
                            defaultValue="Optimal Quantum Yield Planner"
                            className="sm:col-span-3 bg-zinc-950 border border-zinc-850 p-1.5 rounded text-zinc-300 text-xxs outline-none"
                          />
                          <button
                            onClick={() => {
                              const src = (document.getElementById("cap-edge-src") as HTMLInputElement)?.value;
                              const rel = (document.getElementById("cap-edge-rel") as HTMLSelectElement)?.value;
                              const tgt = (document.getElementById("cap-edge-tgt") as HTMLInputElement)?.value;
                              addCustomCapabilityRelation(src, rel, tgt);
                            }}
                            className="sm:col-span-2 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded font-bold hover:text-white hover:bg-zinc-800 cursor-pointer text-xxs"
                          >
                            LINK
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Cryptographic Proof Ledger & Summary */}
                    <div className="xl:col-span-5 space-y-4">
                      <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-xl space-y-3">
                        <span className="text-[10px] text-zinc-500 uppercase block">Evidence Asset Bond Ledger</span>
                        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                          {ledgerAssets.map((asset) => (
                            <div key={asset.token} className="p-2.5 bg-zinc-900/35 border border-zinc-850 rounded-lg flex justify-between items-center text-xxs">
                              <div>
                                <span className="text-zinc-200 font-bold block">{asset.token}</span>
                                <span className="text-[8.5px] text-zinc-500">Hash: {asset.hash.slice(0, 14)}... • Target: {asset.target}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-emerald-400 font-bold block">{asset.deltaVerified}</span>
                                <span className="text-cyan-400">Conf: {asset.confidence}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-zinc-900/20 p-4 border border-zinc-850 rounded-xl font-mono text-[11px] leading-relaxed">
                        <span className="text-[10px] text-zinc-500 uppercase block mb-1">Motive Valuation Accumulator</span>
                        <p className="text-zinc-300 text-xxs">
                          Active Value Motor is running under <span className="text-indigo-400 font-bold uppercase">{intelligenceDomain}</span> logic. Accumulating immutable strategic proof assets in the SIOS ledger stack.
                        </p>
                        <div className="p-2.5 bg-emerald-950/20 border border-emerald-500/20 rounded font-bold text-center text-emerald-400 mt-3">
                          SOVEREIGN CAPITAL LEDGER: SYSTEM ACTIVE
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* COUCH 12: Evolution Engine & Meta-Reasoning */}
              {currentLayer.number === 12 && (
                <div className="space-y-6 animate-fade-in font-mono text-xs">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#0c0d23]/80 p-4 rounded-xl border border-zinc-850">
                    <div>
                      <span className="text-zinc-500 uppercase text-[9px] block">Global Self-Evolution Engine</span>
                      <span className="text-white font-bold text-sm tracking-tight">Active Phase: L12 COGNITIVE METAMORPHER</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={triggerSelfIntrospection}
                        className="px-3.5 py-2 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-purple-400 font-mono rounded text-[10px] cursor-pointer transition-all flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        RUN INTROSPECTION AUDIT
                      </button>
                      <button
                        onClick={triggerEvolutionMining}
                        className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono rounded text-[10px] cursor-pointer flex items-center gap-1.5 transition-all"
                      >
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        MINE CONTEXT PATTERNS
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                    {/* Left Column: Meta-Reasoning Audits Logs */}
                    <div className="xl:col-span-7 bg-zinc-950 p-4 border border-zinc-900 rounded-xl space-y-3">
                      <div className="flex justify-between items-center pb-1 border-b border-zinc-900">
                        <span className="text-[10px] text-purple-400 uppercase font-bold">Meta-Reasoning Introspective Audits</span>
                        <span className="text-[9px] text-zinc-500">Live Cognitive Feedback Loop</span>
                      </div>

                      <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                        {metaReasoningLogs.map((log) => (
                          <div key={log.id} className="p-3 bg-zinc-900/20 border border-zinc-850 rounded-lg space-y-1.5 text-xxs">
                            <div className="flex justify-between text-zinc-500 text-[9px]">
                              <span>TIME: {log.timestamp} • AUDIT-ID: <span className="text-cyan-400 font-bold">{log.id}</span></span>
                              <span className={log.outcomeSuccess ? "text-emerald-400" : "text-rose-400"}>
                                {log.outcomeSuccess ? "✓ RATIONAL VALID" : "✗ BOUNDS WARNING"}
                              </span>
                            </div>
                            <p className="text-zinc-200 leading-normal">{log.whyText}</p>
                            <div className="pt-1.5 border-t border-zinc-900/60 flex justify-between text-[8.5px] text-zinc-500">
                              <span>Method: {log.methodAdjusted}</span>
                              <span className="text-cyan-400 font-bold">{log.accuracyGain}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Column: Autonomic Self-Design Layer */}
                    <div className="xl:col-span-5 space-y-4">
                      <div className="bg-zinc-900/25 p-4 border border-zinc-850 rounded-xl space-y-3 flex flex-col justify-between h-full">
                        <div className="space-y-3">
                          <span className="text-[10px] text-pink-400 uppercase font-bold block">Self-Design Architectural Lab</span>
                          
                          <div className="p-3 bg-zinc-950/70 border border-zinc-900 rounded-lg space-y-2">
                            <div className="text-[9px] text-zinc-500">PROPOSED BOTTLENECK REMEDY:</div>
                            <div className="text-zinc-200 font-bold leading-normal">{selfDesignProposal.proposition}</div>
                            <div className="text-[9.5px] text-zinc-400 flex justify-between">
                              <span>Impact Target:</span>
                              <span className="text-cyan-400 font-bold">L7 Dynamic Cascade</span>
                            </div>
                          </div>

                          <p className="text-[10.5px] text-zinc-400 leading-relaxed">
                            The Self-Design optimizer generates architectural optimization blueprints to dynamically re-wire our multi-threaded runtime.
                          </p>
                        </div>

                        <div className="space-y-2 pt-3 border-t border-zinc-900">
                          {selfDesignProposal.applied ? (
                            <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 rounded text-center text-emerald-400 font-bold text-[10px] uppercase tracking-wide flex items-center justify-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                              REFACTOR EXECUTED SUCCESSFULLY: +180% THROUGHOUT BOOSTED!
                            </div>
                          ) : (
                            <button
                              onClick={applySelfDesignRefactor}
                              className="w-full py-2.5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-mono text-[10px] font-bold rounded cursor-pointer transition-all flex items-center justify-center gap-1.5"
                            >
                              <Layers className="w-3.5 h-3.5 animate-pulse" />
                              APPROVE SYSTEM REFACTOR PROTOCOL
                            </button>
                          )}
                          <div className="flex justify-between text-[10px] text-zinc-550 pt-1">
                            <span>Status:</span>
                            <span className={selfDesignProposal.applied ? "text-emerald-400" : "text-amber-400 font-bold animate-pulse"}>
                              {selfDesignProposal.applied ? "OPTIMIZED LIVE" : "AWAITING REFACTOR APPROVAL"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Panel Actions inside Focus Panel */}
            <div className="mt-8 pt-4 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono">
              <div className="text-zinc-500">
                <span>Selected Couch Node: </span>
                <span className="text-white font-semibold">{currentLayer.name}</span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => !isCascadeSimulating && setActiveLayerIndex(prev => Math.max(0, prev - 1))}
                  disabled={activeLayerIndex === 0}
                  className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 rounded text-zinc-300 hover:text-white disabled:opacity-40 transition-all cursor-pointer"
                >
                  PREV COUCH
                </button>
                <button
                  onClick={() => !isCascadeSimulating && setActiveLayerIndex(prev => Math.min(11, prev + 1))}
                  disabled={activeLayerIndex === 11}
                  className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 rounded text-zinc-300 hover:text-white disabled:opacity-40 transition-all cursor-pointer"
                >
                  NEXT COUCH
                </button>
              </div>
            </div>
          </div>

          {/* Verification Radar Matrix (High DPI optimized projections) & Stability Chart */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Real-time Stability & Flux */}
            <div className="bg-zinc-950/80 p-5 rounded-2xl border border-zinc-900 space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> 
                Real-time Stability & Capacity Projections
              </span>

              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stabilityDataHistory} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                    <XAxis dataKey="time" stroke="#4b5563" fontSize={8} tickLine={false} />
                    <YAxis domain={[99.5, 100]} stroke="#4b5563" fontSize={8} tickLine={false} />
                    <Tooltip contentStyle={{ fontSize: '10px', backgroundColor: '#090d1f', borderColor: '#1f2937' }} />
                    <Area type="monotone" dataKey="stability" stroke="#00f0ff" fill="rgba(6, 182, 212, 0.05)" strokeWidth={1.5} name="Stability Index" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-zinc-400">
                <span>Core Hypervisor: <span className="text-emerald-400 font-bold">READY</span></span>
                <span>Average Jitter: <span className="text-cyan-400 font-bold">0.12ms</span></span>
              </div>
            </div>

            {/* High DPI optimized vector projections */}
            <div className="bg-zinc-950/80 p-5 rounded-2xl border border-zinc-900 space-y-4 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-purple-400" />
                  SIOS L7 Architectural Alignment
                </span>
                <p className="text-[11px] text-zinc-400 font-mono mt-1 leading-normal">
                  60-minute automated ex-post audit monitoring matrix satisfying GDPR ex-post bounds.
                </p>
              </div>

              <div className="h-32 w-full flex items-center justify-center font-mono text-xs">
                {/* Visual score bars instead of the heavy radar chart */}
                <div className="w-full space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>DATA INGESTION BINDER</span>
                      <span className="text-cyan-400">100% compliant</span>
                    </div>
                    <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 w-full" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>CAUSAL GRAPH STEREOTYPES</span>
                      <span className="text-purple-400">95% confidence</span>
                    </div>
                    <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 w-[95%]" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-zinc-400">
                      <span>OPA POLICY TRUST CHAIN</span>
                      <span className="text-emerald-400">100% verified</span>
                    </div>
                    <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-full" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[9.5px] font-mono text-zinc-500 text-right leading-none">
                L7 Compliant. Audit: Satisfied.
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* 3. Bottom Console Logger Stream */}
      <div className="border-t border-zinc-900 bg-zinc-950 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            Active SIOS Live Telemetry Console Stream
          </span>
          <button
            onClick={() => setConsoleLogs([])}
            className="text-[9px] font-mono text-zinc-600 hover:text-zinc-300 transition-all cursor-pointer"
          >
            Clear Log Console
          </button>
        </div>

        {/* Streaming Logs */}
        <div className="space-y-1.5 max-h-40 overflow-y-auto pr-2 custom-scrollbar font-mono text-[10.5px] bg-[#02050f]/80 p-4 rounded-xl border border-zinc-900">
          {consoleLogs.map((log) => {
            const badgeColor = 
              log.type === "success" 
                ? "text-emerald-400" 
                : log.type === "warn" 
                  ? "text-amber-400" 
                  : log.type === "error" 
                    ? "text-red-400 font-bold" 
                    : "text-cyan-400";

            return (
              <div key={log.id} className="text-zinc-350 leading-relaxed hover:bg-zinc-900/40 p-1 rounded">
                <span className="text-zinc-650 font-semibold">[{log.time}]</span>{" "}
                <span className={`uppercase font-bold ${badgeColor}`}>[{log.module}]</span>{" "}
                <span>{log.message}</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
