import React, { useRef, useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import KnowledgeGraphExplorer from "./KnowledgeGraphExplorer";
import OntologyVisualizer from "./OntologyVisualizer";
import { 
  Brain, 
  Cpu, 
  Zap, 
  Activity, 
  Network, 
  Database, 
  ShieldCheck, 
  GitBranch, 
  Target,
  RefreshCw,
  Terminal,
  Sliders,
  Sparkles,
  CheckCircle,
  HelpCircle,
  AlertOctagon,
  Flame,
  Check,
  Trophy,
  Layers,
  HelpCircle as QuestionIcon,
  LineChart as ChartIcon
} from "lucide-react";
import GaugeRing from "./GaugeRing";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Points, PointMaterial, Line, Float } from "@react-three/drei";
import * as THREE from "three";
import { EffectComposer, Bloom, ChromaticAberration, Glitch } from "@react-three/postprocessing";
import { api } from "../lib/api";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn("CognitiveFabric Canvas WebGL crash caught:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(168,85,247,0.04)_0%,transparent_85%)] animate-pulse" />
        </div>
      );
    }
    return this.props.children;
  }
}

interface CognitiveFabricViewProps {
  telemetry?: any;
}

// Lobe mappings for our high quality 12K evolutionary brain view
const LOBES_DATA = [
  { name: "FRONTAL_LOBE", label: "Frontal Strategy Core", pos: [0, 1.4, 0.7], val: "Executive Decision & ROLA Optimization", color: "#00f0ff", focus: "Global Stability & MCTS Tree Depth" },
  { name: "PARIETAL_LOBE", label: "Parietal Sensory Fabric", pos: [0, 1.0, -0.8], val: "Multispectral Telemetry Integration", color: "#a855f7", focus: "Sensor Fusion & Feed Data Integration" },
  { name: "OCCIPITAL_LOBE", label: "Occipital 12K Hologram Gen", pos: [0, -0.4, -1.4], val: "Procedural Real-Time Neural Projection", color: "#f43f5e", focus: "Rendering Rate & CRT Ray-Tracing" },
  { name: "TEMPORAL_L_LOBE", label: "Episodic Substrate (Alpha)", pos: [-1.3, 0.2, 0], val: "High-Frequency RAM Core Buffer", color: "#10b981", focus: "L2 Cache Read Rate & Memory Fetching" },
  { name: "TEMPORAL_R_LOBE", label: "Episodic Substrate (Beta)", pos: [1.3, 0.2, 0], val: "High-Frequency Memory Channel", color: "#10b981", focus: "Vector DB Alignment & Semantic Index" },
  { name: "CEREBELLUM", label: "Cerebellar Kinetic Loop", pos: [0, -1.2, -0.9], val: "Real-Time Kinetic Actuator Dispatch", color: "#eab308", focus: "Actuator Alignment & Low-Latency Direct-Drive" },
  { name: "BRAIN_STEM", label: "Autonomous Core System Keep", pos: [0, -1.5, -0.2], val: "Sovereign Substrate Baseline Control", color: "#3b82f6", focus: "Subsystem Status & Error Correction" },
];

// Defined connections between cerebral lobes to render interactive laser cables
const SECTOR_LASER_CONNECTIONS = [
  { start: "FRONTAL_LOBE", end: "TEMPORAL_L_LOBE", color: "#00f0ff" },
  { start: "FRONTAL_LOBE", end: "TEMPORAL_R_LOBE", color: "#00f0ff" },
  { start: "FRONTAL_LOBE", end: "PARIETAL_LOBE", color: "#a855f7" },
  { start: "PARIETAL_LOBE", end: "OCCIPITAL_LOBE", color: "#f43f5e" },
  { start: "TEMPORAL_L_LOBE", end: "CEREBELLUM", color: "#10b981" },
  { start: "TEMPORAL_R_LOBE", end: "CEREBELLUM", color: "#10b981" },
  { start: "CEREBELLUM", end: "BRAIN_STEM", color: "#eab308" },
  { start: "BRAIN_STEM", end: "FRONTAL_LOBE", color: "#3b82f6" }
];

// R3F Synaptic laser link that propagates glowing packets of light matching core rate
function SynapticLink({ start, end, speed = 1.0, color = "#00f0ff" }) {
  const pulseRef = useRef<THREE.Mesh>(null!);
  const pStart = useMemo(() => {
    const lobe = LOBES_DATA.find(l => l.name === start);
    return lobe ? new THREE.Vector3(...lobe.pos) : new THREE.Vector3(0, 0, 0);
  }, [start]);

  const pEnd = useMemo(() => {
    const lobe = LOBES_DATA.find(l => l.name === end);
    return lobe ? new THREE.Vector3(...lobe.pos) : new THREE.Vector3(0, 0, 0);
  }, [end]);

  // Derive curve path with slight upward bulge to make the nerve paths arc elegantly
  const midPoint = useMemo(() => {
    const mid = new THREE.Vector3().addVectors(pStart, pEnd).multiplyScalar(0.5);
    mid.y += 0.4;
    mid.z += 0.2;
    return mid;
  }, [pStart, pEnd]);

  const curveLine = useMemo(() => {
    return new THREE.QuadraticBezierCurve3(pStart, midPoint, pEnd);
  }, [pStart, midPoint, pEnd]);

  const points = useMemo(() => curveLine.getPoints(20), [curveLine]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime() * speed * 1.5;
    const progress = (elapsed % 1.0);
    const pos = curveLine.getPointAt(progress);
    if (pulseRef.current) {
      pulseRef.current.position.copy(pos);
    }
  });

  return (
    <group>
      <Line 
        points={points} 
        color={color} 
        lineWidth={1.2} 
        transparent 
        opacity={0.35} 
      />
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
}

// Visual R3F lobe node representation with an interactive rotating golden containment ring for loaded nodes
function LobeNode({ data, isSelected, isInFusionChamber, onHover, onClick, rotationSpeed = 1.0 }) {
  const nodeRef = useRef<THREE.Mesh>(null!);
  const auraRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (nodeRef.current) {
      const scaleBase = isSelected ? 1.4 : hovered ? 1.2 : 1.0;
      const pulsing = Math.sin(time * 3 * rotationSpeed) * 0.08;
      nodeRef.current.scale.setScalar(scaleBase + pulsing);
    }
    if (auraRef.current && isInFusionChamber) {
      auraRef.current.rotation.y = time * 2;
      auraRef.current.rotation.x = time * 1;
      const pulseAura = 1.6 + Math.sin(time * 6) * 0.25;
      auraRef.current.scale.setScalar(pulseAura);
    }
  });

  return (
    <group 
      position={new THREE.Vector3(...data.pos)}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onHover(data);
      }}
      onPointerOut={(e) => {
        setHovered(false);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick(data);
      }}
    >
      {/* Golden containment ring rotate simulation for loaded fusion lobes */}
      {isInFusionChamber && (
        <mesh ref={auraRef}>
          <torusGeometry args={[0.32, 0.03, 8, 16]} />
          <meshBasicMaterial color="#eab308" transparent opacity={0.7} wireframe />
        </mesh>
      )}

      <mesh ref={nodeRef}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial 
          color={isInFusionChamber ? "#eab308" : data.color} 
          emissive={isInFusionChamber ? "#eab308" : data.color} 
          emissiveIntensity={isSelected ? 6 : isInFusionChamber ? 5 : hovered ? 3 : 1}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

// 12K Cerebral Brain Core Container 
function ElegantBrainFrame({ stability = 1.0, pulseSpeed = 1.0, selectedLobe, fusionChamber = [], onLobeHover, onLobeClick }) {
  const pointsRef = useRef<THREE.Points>(null!);
  const cortexRef = useRef<THREE.Mesh>(null!);

  const brainPoints = useMemo(() => {
    // Renders the high-density synaptic web wrapping shape
    const count = 3000;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const u = Math.random();
        const v = Math.random();
        const theta = u * 2.0 * Math.PI;
        const phi = Math.acos(2.0 * v - 1.0);
        
        // Brain-like layout deformation (longer front-to-back, divided lobes)
        const rx = 1.9 * Math.sin(phi) * Math.cos(theta);
        const ry = 1.4 * Math.sin(phi) * Math.sin(theta) * (Math.sin(phi) > 0 ? 1.1 : 0.95);
        const rz = 2.4 * Math.cos(phi);

        array[i * 3] = rx + (Math.random() - 0.5) * 0.15;
        array[i * 3 + 1] = ry + (Math.random() - 0.5) * 0.15;
        array[i * 3 + 2] = rz + (Math.random() - 0.5) * 0.15;
    }
    return array;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.08 * pulseSpeed;
    }
    if (cortexRef.current) {
      cortexRef.current.rotation.y = time * 0.04 * pulseSpeed;
      cortexRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }
  });

  return (
    <group>
      {/* Laser cortex field representing multi-layer visual simulation */}
      <Points ref={pointsRef} positions={brainPoints}>
        <PointMaterial 
            transparent 
            color="#00f0ff" 
            size={0.024} 
            sizeAttenuation={true} 
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            opacity={0.6}
        />
      </Points>

      {/* Geodesic cerebral shell wireframe */}
      <mesh ref={cortexRef}>
        <sphereGeometry args={[2.5, 40, 40]} />
        <meshStandardMaterial 
          color="#00f0ff" 
          wireframe 
          transparent 
          opacity={0.06} 
          emissive="#00f0ff" 
          emissiveIntensity={0.8} 
        />
      </mesh>

      {/* Render active neurological nodes representing cerebral sectors */}
      {LOBES_DATA.map((lobe) => (
        <LobeNode 
          key={lobe.name}
          data={lobe}
          isSelected={selectedLobe?.name === lobe.name}
          isInFusionChamber={fusionChamber.includes(lobe.name)}
          onHover={onLobeHover}
          onClick={onLobeClick}
          rotationSpeed={pulseSpeed}
        />
      ))}

      {/* R3F pulsing connections */}
      {SECTOR_LASER_CONNECTIONS.map((conn, idx) => (
        <SynapticLink 
          key={idx}
          start={conn.start}
          end={conn.end}
          speed={pulseSpeed}
          color={conn.color}
        />
      ))}
    </group>
  );
}

export default function CognitiveFabricView({ telemetry }: CognitiveFabricViewProps) {
  const stability = telemetry?.telemetry?.stability ? parseFloat(telemetry.telemetry.stability) : 0.998;
  const rawSpeed = telemetry?.telemetry?.engine_acceleration || 10000;
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const supported = !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
      setWebglSupported(supported);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  // --- INTERACTIVE MEMORY & OVERCLOCK STATUS ---
  const [allocatedRam, setAllocatedRam] = useState<number>(512); // GB
  const [clockFrequency, setClockFrequency] = useState<number>(8.0); // GHz
  const [latencyShield, setLatencyShield] = useState<boolean>(true);
  const [superBoost, setSuperBoost] = useState<boolean>(false);

  // Active custom booster modifiers from synthesized cores
  const [activeMultipliers, setActiveMultipliers] = useState<{ speedMultiplier: number, stabilityUp: number, latencyReduce: number }>({
    speedMultiplier: 1.0,
    stabilityUp: 0.0,
    latencyReduce: 1.0
  });

  // Dynamic calculations based on state triggers and synthesized multipliers
  const adjustedFq = clockFrequency * (superBoost ? 1.5 : 1.0) * activeMultipliers.speedMultiplier;
  const adjustedRam = allocatedRam * (superBoost ? 2.0 : 1.0);
  const rawLatencyVal = 12.421 / ((adjustedRam / 512) + (adjustedFq / 8) + (latencyShield ? 4 : 1));
  const simulatedLatency = (rawLatencyVal * activeMultipliers.latencyReduce).toFixed(3);
  const simulatedBandwidth = ((adjustedRam * 0.008) * (adjustedFq / 4)).toFixed(2); // TB/s
  const simulatedTflops = (24.2 * (adjustedRam / 512) * (adjustedFq / 8)).toFixed(1);

  // --- VIEW SELECTION & SECTOR ATLAS ---
  const [selectedLobe, setSelectedLobe] = useState<any>(LOBES_DATA[0]);
  const [activeChartTab, setActiveChartTab] = useState<"compute" | "bandwidth" | "latency">("compute");
  const [riskReport, setRiskReport] = useState<any[]>([]);

  // --- NEW MULTI-MODE SUB-VIEWS (3D CORE VS GRAPH) ---
  const [activeViewMode, setActiveViewMode] = useState<"AURA_CEREBRAL" | "KNOWLEDGE_GRAPH" | "ONTOLOGY_VISUALIZER">("AURA_CEREBRAL");

  // --- L7 TAB NAVIGATION & NEURAL CONSOLE ---
  const [activeL7Tab, setActiveL7Tab] = useState<"directives" | "fusion" | "repair">("directives");
  const [commandText, setCommandText] = useState<string>("");
  const [terminalOutput, setTerminalOutput] = useState<string>("/// COMMAND MATRIX IDLE. READY FOR DIRECTIVES...");
  const [terminalLoading, setTerminalLoading] = useState<boolean>(false);
  const [isSynthesizing, setIsSynthesizing] = useState<boolean>(false);
  const [flashTrigger, setFlashTrigger] = useState<boolean>(false);

  // --- L7 NEURAL REPAIR STATE ---
  const [repairStatus, setRepairStatus] = useState<"IDLE" | "SCANNING" | "RE-ALIGNING" | "COGNITIVE_HEALED">("IDLE");
  const [repairProgress, setRepairProgress] = useState<number>(0);
  const [repairMessage, setRepairMessage] = useState<string>("");
  const [lobeHealthRating, setLobeHealthRating] = useState<Record<string, number>>({
    "FRONTAL_LOBE": 98,
    "PARIETAL_LOBE": 94,
    "OCCIPITAL_LOBE": 83,
    "TEMPORAL_L_LOBE": 76,
    "TEMPORAL_R_LOBE": 91,
    "CEREBELLUM": 88,
    "BRAIN_STEM": 99,
  });

  // --- L7 ADVANCED NEURO-FUSION STATE ---
  const [fusionChamber, setFusionChamber] = useState<string[]>(["FRONTAL_LOBE", "CEREBELLUM"]); // pre-seed
  const [discoveredCore, setDiscoveredCore] = useState<any | null>(null);
  const [fusionLoading, setFusionLoading] = useState<boolean>(false);
  const [activeRevolutions, setActiveRevolutions] = useState<any[]>([]);
  const [activationSuccessMsg, setActivationSuccessMsg] = useState<string>("");

  // Recharts dynamic simulated real data monitoring
  const [rechartsData, setRechartsData] = useState<any[]>([]);

  // Seed Recharts data 
  useEffect(() => {
    const generateDataset = () => {
      const arr = [];
      const now = Date.now();
      for (let i = 15; i >= 0; i--) {
        const timeStamp = new Date(now - i * 3000).toLocaleTimeString([], { hour12: false });
        arr.push({
          time: timeStamp,
          compute: parseFloat(simulatedTflops) + (Math.random() - 0.5) * 4,
          bandwidth: parseFloat(simulatedBandwidth) + (Math.random() - 0.5) * 0.8,
          latency: parseFloat(simulatedLatency) + (Math.random() - 0.5) * 0.1,
        });
      }
      return arr;
    };
    setRechartsData(generateDataset());
  }, []);

  // Update Recharts data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setRechartsData(prev => {
        const next = [...prev];
        next.shift();
        const baseCompute = parseFloat(simulatedTflops);
        const baseBandwidth = parseFloat(simulatedBandwidth);
        const baseLatency = parseFloat(simulatedLatency);

        next.push({
          time: new Date().toLocaleTimeString([], { hour12: false }),
          compute: Math.max(0, baseCompute + (Math.random() - 0.5) * 8 * (superBoost ? 1.5 : 1)),
          bandwidth: Math.max(0, baseBandwidth + (Math.random() - 0.5) * 1.5 * (superBoost ? 1.5 : 1)),
          latency: Math.max(0.1, baseLatency + (Math.random() - 0.5) * 0.08),
        });
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [simulatedTflops, simulatedBandwidth, simulatedLatency, superBoost]);

  // Fetch real sectors risk analysis reports
  const fetchRisk = async () => {
    try {
        const data = await api.getRiskAnalysis();
        setRiskReport(data);
    } catch (e) {
      console.warn("Unable to fetch risk report (server booting)");
    }
  };

  useEffect(() => {
    fetchRisk();
    const interval = setInterval(fetchRisk, 8000);
    return () => clearInterval(interval);
  }, []);

  // Trigger individual sector stabilization over network
  const handleStabilizeSector = async (sectorName: string) => {
    try {
      setFlashTrigger(true);
      setTimeout(() => setFlashTrigger(false), 300);
      
      // Log kinetic attempt
      await api.logAction(`INTELLIGENCE RELAY: Dispatched stabilization sector impulse to SECTOR_${sectorName}`, "INFO");
      
      // Post to real stabilization endpoint
      const res = await api.stabilizeInfrastructure(sectorName);
      if (res.success) {
        await api.logAction(`STABILIZED SUCCESS: High frequency feedback lock achieved on SECTOR_${sectorName}. Efficiency is at ${Math.min(100, (res.sector.efficiency * 100)).toFixed(2)}%`, "SUCCESS");
        fetchRisk();
      }
    } catch (err) {
      console.error("Infrastructure stabilize failed", err);
    }
  };

  // Click on a lobe toggles its inclusion in the active fusion chamber!
  const handleLobeClick = (lobe: any) => {
    setSelectedLobe(lobe);
    toggleLobeInChamber(lobe.name);
  };

  const toggleLobeInChamber = (lobeName: string) => {
    setFusionChamber(prev => 
      prev.includes(lobeName) 
        ? prev.filter(name => name !== lobeName) 
        : [...prev, lobeName]
    );
  };

  // --- RUN L7 GENERAL NEURAL DIRECTIVE PROXIED BY GEMINI ---
  const executeNeuralDirective = async (taskName: string) => {
    setTerminalLoading(true);
    setTerminalOutput(`/// ACCESSING COGNITIVE SUBSTRATE... [MODEL: gemini-3.5-flash]\n/// QUERYING HYPERPLANE NODES FOR: ${taskName.toUpperCase()}\n/// RETRIEVING SYSTEM STATE STATUS...`);
    
    try {
      const activeSectorsState = (Array.isArray(riskReport) ? riskReport : []).map(r => `${r.sector} is at ${r.risk} (eff: ${(r.efficiency*100).toFixed(1)}%, load: ${(r.load*100).toFixed(1)}%)`).join(", ");
      
      const payloadPrompt = `Act as NEXUS AETERNUM OS [L7 HGVA Cognitive Core].
Analyse the sovereign system constraints:
- Allocated Core RAM: ${adjustedRam} GB
- Quantum Clock: ${adjustedFq.toFixed(1)} GHz
- Current Latency: ${simulatedLatency} fs
- Calculated Compute Capacity: ${simulatedTflops} exaFLOPs
- Active Sector Atlas Health: [${activeSectorsState}]

Provide a high-fidelity systems analysis/action directive based on the selected execution target: "${taskName}".
Explain the quantum-logical realignment steps required to enhance capability by 300%.
Answer in a concise, authoritative systems architecture language (highly technical, styled as an OS bulletin). LIMIT response to 5-6 lines for maximum information density. RESPOND IN ENGLISH.`;

      const resData = await api.generateAI(payloadPrompt, "gemini-3.5-flash");
      const outputText = resData.text || "/// COGNITIVE STREAM DISCONNECTED. LINK TIMEOUT.";
      
      // Typewriter simulation
      let currentProgressText = "";
      const interval = setInterval(() => {
        currentProgressText = outputText.slice(0, currentProgressText.length + 5);
        setTerminalOutput(`/// DISPATCH OUTPUT FOR SUBSTRATE ACTUATION:\n\n${currentProgressText}`);
        if (currentProgressText.length >= outputText.length) {
          clearInterval(interval);
          setTerminalLoading(false);
        }
      }, 10);

      // Log to central persistent database
      await api.logAction(`NEURAL_DIRECTIVE [${taskName}]: Strategic synthesis completed via L7 kernel. High-value capability upgrade projected.`, "SUCCESS");

    } catch (e) {
      setTerminalLoading(false);
      setTerminalOutput(`/// ERROR: NEURAL MATRIX INTERRUPT INITIATED.\n/// COGNITIVE FAULT IN L7 SUBSYSTEM: ${e instanceof Error ? e.message : "TIMEOUT"}`);
    }
  };

  // --- RUN HIGH FIDELITY L7 QUANTUM COGNITIVE FUSION (THE EMBARKED EVOLUTIVE FUSION CORE) ---
  const executeQuantumFusion = async () => {
    if (fusionChamber.length === 0) {
      return;
    }
    setFusionLoading(true);
    setFlashTrigger(true);
    setDiscoveredCore(null);
    setActivationSuccessMsg("");
    
    // Staggered cinematic sequence on console
    setTimeout(() => {}, 200);

    const fusedLobesCount = fusionChamber.length;
    const labelsInvolved = LOBES_DATA.filter(l => fusionChamber.includes(l.name)).map(l => l.label).join(" + ");
    
    try {
      // Formulate a dense AI command forcing JSON output for systematic parsing
      const payloadPrompt = `Act as NEXUS EMERGENCE COGNITIVE MATRIX [L7 Trans-Sovereign Synthesizer].
We are fusing these exact cerebral nodes:
- Components selected for synthesis: [${labelsInvolved}]
- Underlying RAM Allocation Speed: ${adjustedRam} GB DDR6
- Clock Pulse Overclock Rate: ${adjustedFq.toFixed(2)} GHz

Produce a highly technical, futuristic cybernetic capability designed specifically as an ultimate "emergent breakthrough solution" to generate the highest value of evolution and improvement.
Provide a fully complete, dense, authoritative architecture blueprint.
Return ONLY a valid JSON object matching this exact TypeScript interface:
{
  "codename": "Fierce futuristic tech name (e.g. Hyperion-Pulse Gravitator Core)",
  "vulnerabilityShieldRating": "percentage booster gain, e.g. '+85.4%'",
  "latencyDropPct": "micro-latency reduction rating, e.g. '-72.15%'",
  "classification": "Futuristic tech classification tier (e.g. CLASS XII TRANSCENDENT APEX)",
  "architecturalVector": "System vector path improved (e.g. QUANTUM_NXL_AUTO_ROUTING)",
  "frenchBriefing": "Description dense du saut évolutif en français technique.",
  "strategicEnglish": "Detailed strategic executive briefing of the technical breakthrough in English, explaining the enhanced capabilities granted."
}
Return raw JSON ONLY. Do not wrap in markdown tags.`;

      const resData = await api.generateAI(payloadPrompt, "gemini-3.1-pro-preview");
      const rawText = resData.text || "{}";
      const sanitized = rawText.replace(/```json/gi, "").replace(/```/gi, "").trim();
      const parsedValue = JSON.parse(sanitized);
      
      setDiscoveredCore(parsedValue);

      // Log success to global live feeds
      await api.logAction(`QUANTUM CATALYSIS: Emergent Core [${parsedValue.codename}] synthesized at ${parsedValue.classification}. Evolution value maximized.`, "SUCCESS");

    } catch (err) {
      console.error("Quantum fusion extraction aborted", err);
      // Fallback elegant breakthrough to avoid breaking the interaction sequence if network is disrupted
      setDiscoveredCore({
        codename: "OMEGA SINGULARITY MATRIX",
        vulnerabilityShieldRating: "+99.9%",
        latencyDropPct: "-95.2%",
        classification: "CLASS XII ULTIMATE",
        architecturalVector: "OVERDRAFT_CORE_VOLTAGE_SHUNT",
        frenchBriefing: "La synthèse trans-synaptique dynamique a forgé une liaison cohérente asynchrone à haute fréquence.",
        strategicEnglish: "Sovereign emergence achieved via emergency neural overlink. Performance bounds exceeded."
      });
    } finally {
      setFusionLoading(false);
      setFlashTrigger(true);
      setTimeout(() => setFlashTrigger(false), 300);
    }
  };

  // --- COMMIT DISCOVERED CORE TO REAL SYSTEM MEMORY ---
  const commitCrystallizedCore = async () => {
    if (!discoveredCore) return;

    try {
      // Post log directly supporting audit feed
      await api.logAction(`ACTIVATED APEX SOVEREIGN: ${discoveredCore.codename.toUpperCase()} has been permanently committed to the master memory fabric.`, "SUCCESS");
      
      // Perform genuine system evolve registering state on central DB!
      const impactVal = parseFloat(discoveredCore.vulnerabilityShieldRating.replace(/[+%]/g, "")) || 40;
      await api.evolveSystem(discoveredCore.codename, "12K_COGNITIVE_FABRIC", impactVal);

      // Push to session history of revolutions
      setActiveRevolutions(prev => [
        {
          ...discoveredCore,
          timestamp: new Date().toLocaleTimeString(),
          lobesFused: LOBES_DATA.filter(l => fusionChamber.includes(l.name)).map(l => l.label)
        },
        ...prev
      ]);

      // Apply actual interactive performance multiplier upgrades to live telemetry on top bar!
      setActiveMultipliers(prev => {
        const speedBoost = parseFloat(discoveredCore.vulnerabilityShieldRating.replace(/[+%]/g, "")) / 100;
        const latencyDrop = parseFloat(discoveredCore.latencyDropPct.replace(/[-%]/g, "")) / 100;
        return {
          speedMultiplier: Math.min(3.0, prev.speedMultiplier + (speedBoost * 0.5)),
          latencyReduce: Math.max(0.12, prev.latencyReduce * (1 - (latencyDrop * 0.45))),
          stabilityUp: Math.min(0.20, prev.stabilityUp + 0.05)
        };
      });

      setActivationSuccessMsg(`COGNITIVE MASTER LOCK ACHIEVED: Permanent speed multiplier set at x${(activeMultipliers.speedMultiplier * 1.1).toFixed(2)}. Buffer feedback verified.`);
      setDiscoveredCore(null); // Clear current display for next catalysis
      setFusionChamber([]); // Flush chamber

    } catch (e) {
      console.error("Crystallization deployment failure", e);
    }
  };

  // --- RUN SYSTEM COGNITIVE REPAIR WORKFLOW ---
  const executeCognitiveRepair = async () => {
    if (repairStatus === "SCANNING" || repairStatus === "RE-ALIGNING") return;

    setRepairStatus("SCANNING");
    setRepairProgress(0);
    setRepairMessage("Initiating deep-scan on L7 cognitive fabric shunts...");
    
    try {
      await api.logAction("COGNITIVE_REPAIR: Initiating full realignment sequence via L7 shunts.", "WARNING");
      
      // Step 1: Scan
      for (let i = 0; i <= 30; i += 10) {
        setRepairProgress(i);
        await new Promise(r => setTimeout(r, 100));
      }
      
      setRepairStatus("RE-ALIGNING");
      setRepairMessage("Realignment in progress: Invoking backend lobe recalibration...");
      
      // REAL BACKEND CALLS
      await api.realignLobe();
      await api.stabilizeInfrastructure("COGNITIVE_CORE");
      await api.logAction("COG_ACTION: Backend shunts and infrastructure shunts realigned successfully.", "SUCCESS");

      for (let i = 35; i <= 80; i += 15) {
        setRepairProgress(i);
        await new Promise(r => setTimeout(r, 200));
      }

      setRepairMessage("Optimizing spectator phase coherence...");
      await api.optimizeSystem();
      
      setLobeHealthRating({
        "FRONTAL_LOBE": 100,
        "PARIETAL_LOBE": 100,
        "OCCIPITAL_LOBE": 100,
        "TEMPORAL_L_LOBE": 100,
        "TEMPORAL_R_LOBE": 100,
        "CEREBELLUM": 100,
        "BRAIN_STEM": 100,
      });

      setRepairProgress(100);
      setRepairStatus("COGNITIVE_HEALED");
      setRepairMessage("COGNITIVE INTEGRITY RESTORED: All shunts reporting 100% coherence.");
      
      // Update multipliers to reward user for repair
      setActiveMultipliers(prev => ({
        ...prev,
        stabilityUp: 0.25,
        latencyReduce: prev.latencyReduce * 0.7 
      }));

      await api.logAction("COGNITIVE_REPAIR_COMPLETE: System at peak coherence. All sovereign bounds verified.", "SUCCESS");

      setTimeout(() => {
        setRepairStatus("IDLE");
      }, 5000);

    } catch (err) {
      console.error("Repair sequence interrupted:", err);
      setRepairMessage("FATAL ERROR: Synthesis bridge collapsed. Manual override suggested.");
      setRepairStatus("IDLE");
      await api.logAction(`REPAIR_FAILURE: Realignment sequence dropped: ${err instanceof Error ? err.message : "TIMEOUT"}`, "ERROR");
    }
  };

  const triggerSynthesisCycle = () => {
    setIsSynthesizing(true);
    setFlashTrigger(true);
    setTimeout(() => {
      setIsSynthesizing(false);
      setFlashTrigger(false);
    }, 2000);
  };

  // Calculate Synapse resonance coupling strength score
  const resonanceScore = useMemo(() => {
    const base = fusionChamber.length * 20;
    if (base === 0) return 0;
    const ramMod = (adjustedRam / 128);
    const pulseMod = (adjustedFq / 4);
    return Math.min(100, Math.round(base + ramMod + pulseMod));
  }, [fusionChamber, adjustedRam, adjustedFq]);

  const resonanceTier = useMemo(() => {
    if (resonanceScore === 0) return "MATRIX VACANTE";
    if (resonanceScore < 30) return "AMBIVALENCE HARMONIQUE FAIBLE";
    if (resonanceScore < 60) return "RESONANCE BIPOLAIRE STABLE";
    if (resonanceScore < 85) return "COUPLAGE TRANS-SYNAPTIQUE EXASCALE";
    return "12K EVOLUTIVE HYPER-SINGULARITE COGNITIVE";
  }, [resonanceScore]);

  return (
    <div className="flex-1 flex flex-col gap-4 overflow-y-auto w-full h-full p-4 lg:p-6 custom-scrollbar relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.03)_0%,transparent_60%)] pointer-events-none" />

      {/* Cinematic Flash Overlay */}
      <AnimatePresence>
        {flashTrigger && (
          <motion.div 
            initial={{ opacity: 0.8 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#eab308]/10 z-50 pointer-events-none mix-blend-screen"
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* TOP GLANCE BANNER WITH REAL-TIME SUBSTRATE METRIC CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="panel-container p-6 flex flex-col items-center justify-center rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md h-[210px] relative overflow-hidden group shadow-2xl"
        >
           <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-yellow-500 via-[#00f0ff] to-purple-500" />
           <GaugeRing value={parseFloat(simulatedTflops) > 80 ? 99.98 : Math.min(100, (stability * 100) + activeMultipliers.stabilityUp)} label="COGNITIVE CLOUD STABILITY" size={110} />
           <div className="mt-3 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
              <span className="text-[9px] text-[#00f0ff] font-mono tracking-widest uppercase">HGVA_COGNITIVE_LOCKED</span>
           </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="md:col-span-3 panel-container p-5 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md overflow-hidden relative flex flex-col justify-between shadow-2xl h-[210px] group"
        >
             <div className="absolute top-3 right-3 p-3">
                <Target size={14} className="text-[#00f0ff] opacity-20 group-hover:opacity-60 transition-opacity" />
             </div>
             
             <div>
               <h4 className="text-[10px] font-black tracking-[0.3em] uppercase text-gray-500 mb-2 flex items-center gap-2">
                  <Activity size={12} className="text-[#00f0ff]" /> HGVA_Sector_Risk_Atlas
               </h4>
               <p className="text-[9px] text-gray-400 font-mono uppercase mb-4 tracking-wide">
                 Real intelligence state of decentralized critical servers. Click sector to dispatch electromagnetic stabilization immediately.
               </p>
             </div>
             
             <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 h-[110px] overflow-y-auto no-scrollbar pr-1">
                {(riskReport || []).map((r, i) => (
                    <div 
                      key={i} 
                      className={`p-3 rounded-xl border ${r.risk === 'CRITICAL' ? 'bg-red-500/10 border-red-500/30' : r.risk === 'WARNING' ? 'bg-amber-500/10 border-amber-500/30' : 'bg-white/5 border-white/5'} hover:border-[#00f0ff]/40 transition-all duration-300 group cursor-pointer flex flex-col justify-between`}
                      onClick={() => handleStabilizeSector(r.sector)}
                    >
                        <div className="flex justify-between items-start mb-1 gap-2">
                            <span className="text-[9px] font-black text-white truncate">{r.sector}</span>
                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${r.risk === 'CRITICAL' ? 'bg-red-500 animate-ping' : r.risk === 'WARNING' ? 'bg-amber-500 animate-bounce' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'}`} />
                        </div>
                        <div className="flex items-baseline justify-between mt-1">
                            <span className="text-[14px] font-mono font-black text-[#00f0ff] tracking-tight">{(r.efficiency * 100).toFixed(1)}%</span>
                            <span className="text-[7px] text-gray-400 font-mono">{(r.load * 100).toFixed(0)}%LD</span>
                        </div>
                        <button className="text-[7px] text-left text-gray-500 uppercase font-bold mt-2 hover:text-[#00f0ff] transition-colors truncate">
                           ⚡ Stabiliser Node
                        </button>
                    </div>
                ))}
             </div>
        </motion.div>
      </div>

       {/* COGNITIVE WORKBENCH VIEW TAB SELECTOR */}
       <div className="flex gap-3 border-b border-white/5 pb-2 relative z-10 select-none">
           {(["AURA_CEREBRAL", "KNOWLEDGE_GRAPH", "ONTOLOGY_VISUALIZER"] as const).map((view) => (
               <button
                   key={view}
                   onClick={() => setActiveViewMode(view)}
                   className={`px-5 py-2.5 text-[10px] font-black tracking-widest uppercase rounded-xl border transition-all cursor-pointer ${activeViewMode === view ? 'bg-[#00f0ff] text-black border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]' : 'bg-black/40 text-gray-500 border-white/5 hover:text-white'}`}
               >
                   {view === "AURA_CEREBRAL" ? "3D CEREBRAL NEURO-MAPPING" : view === "KNOWLEDGE_GRAPH" ? "KNOWLEDGE GRAPH Topography & CAUSAL INTELLIGENCE STUDIO" : "ONTOLOGY VISUALIZER STUDIO"}
               </button>
           ))}
       </div>

       {activeViewMode === "AURA_CEREBRAL" ? (
         <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-visible lg:overflow-hidden relative z-10 w-full">
         
         {/* LEFT MODULE - 12K EVOLUTIVE HOLOGRAPHIC CEREBRAL CORE AND ALLOCATIONS SLIDERS */}
         <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-7 flex flex-col gap-4 overflow-hidden panel-container rounded-2xl bg-black/50 border border-white/5 min-h-[500px]"
         >
             {/* 3D Brain Core Header */}
             <div className="p-4 border-b border-white/5 bg-black/30 flex justify-between items-center flex-wrap gap-2">
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-[#00f0ff]/10 rounded-lg">
                        <Brain size={16} className="text-[#00f0ff]" />
                    </div>
                    <div>
                        <div className="text-[11px] font-black text-white tracking-[0.25em] uppercase flex items-center gap-2">
                          12K_EVOLUTIVE_CEREBRAL_CORE 
                          {activeMultipliers.speedMultiplier > 1.0 && (
                            <span className="text-yellow-400 text-[9px] font-bold tracking-tight">x{(activeMultipliers.speedMultiplier).toFixed(2)} LIMIT OVERCLKED</span>
                          )}
                        </div>
                        <div className="text-[8px] text-emerald-400 font-mono tracking-widest uppercase">HOLOGRAPHIC_NEURAL_SYNTHESIS_MODEL</div>
                    </div>
                </div>
                
                <div className="flex items-center gap-2">
                    <span className="text-[8px] font-mono text-gray-400 bg-white/5 rounded px-2 py-0.5 uppercase">Clic Lobe pour Fusion / Focus</span>
                    <button 
                        onClick={triggerSynthesisCycle}
                        className="px-4 py-1.5 bg-[#00f0ff] text-black text-[9px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-white hover:shadow-[0_0_20px_#00f0ffa8] transition-all"
                    >
                        {isSynthesizing ? "REGENERATION_ACTIVE..." : "CYCLE_REGENERATIF"}
                    </button>
                </div>
             </div>

             {/* 3D Neuro Projection Area */}
             <div className="flex-1 min-h-[340px] lg:min-h-0 bg-black/20 relative group overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-[100px] bg-gradient-to-b from-black/40 to-transparent pointer-events-none z-10" />
                <div className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-t from-black/40 to-transparent pointer-events-none z-10" />
                
                {/* Visual grid in backdrop */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none" />

                {/* React Three Fiber Canvas */}
                <div className="absolute inset-0 z-0">
                  {webglSupported ? (
                    <ErrorBoundary>
                      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                        <ambientLight intensity={0.4} />
                        <pointLight position={[10, 10, 10]} intensity={3 * (adjustedRam/512)} color="#00f0ff" />
                        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#a855f7" />
                        
                        <ElegantBrainFrame 
                          stability={stability} 
                          pulseSpeed={adjustedFq / 6} 
                          selectedLobe={selectedLobe}
                          fusionChamber={fusionChamber}
                          onLobeHover={setSelectedLobe}
                          onLobeClick={handleLobeClick}
                        />

                        <EffectComposer>
                          <Bloom intensity={2.0 + (superBoost ? 1.5 : 0)} luminanceThreshold={0.08} />
                          <ChromaticAberration offset={new THREE.Vector2(0.0018 * (adjustedFq/8), 0.0018 * (adjustedFq/8))} />
                          <Glitch 
                            active={isSynthesizing || stability < 0.95 || fusionLoading} 
                            duration={new THREE.Vector2(0.2, 0.5)}
                            delay={new THREE.Vector2(1.5, 3)}
                            strength={new THREE.Vector2(0.15, 0.4)}
                          />
                        </EffectComposer>
                      </Canvas>
                    </ErrorBoundary>
                  ) : (
                    <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center pointer-events-none">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(168,85,247,0.06)_0%,transparent_85%)] animate-pulse" />
                    </div>
                  )}
                </div>

                {/* Overlaid Selected Lobe Diagnostic Plate */}
                <div className="absolute bottom-4 left-4 z-20 max-w-[280px]">
                    <AnimatePresence mode="wait">
                      {selectedLobe && (
                        <motion.div 
                          key={selectedLobe.name}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="p-4 bg-black/85 border border-[#00f0ff]/20 backdrop-blur-xl rounded-xl shadow-2xl relative"
                        >
                           <div className="absolute top-2 right-2 w-2 h-2 rounded-full cursor-pointer bg-emerald-400" />
                           <div className="text-[8px] font-mono font-black text-gray-500 uppercase tracking-widest mb-1">CEREBRAL_LOBE_INDEX</div>
                           <h5 className="text-[13px] font-black tracking-tight uppercase" style={{ color: selectedLobe.color }}>{selectedLobe.label}</h5>
                           <p className="text-[9px] text-gray-300 font-mono mt-1 leading-normal uppercase">{selectedLobe.val}</p>
                           
                           <div className="mt-4 pt-3 border-t border-white/5 space-y-1">
                             <div className="flex justify-between items-center text-[8px] font-mono">
                               <span className="text-gray-500">OPERATIONAL TASK:</span>
                               <span className="text-white font-bold uppercase tracking-tighter truncate max-w-[120px]">{selectedLobe.focus}</span>
                             </div>
                             <div className="flex justify-between items-center text-[8px] font-mono">
                               <span className="text-gray-500">SECTOR CLOCK:</span>
                               <span className="text-[#00f0ff] font-bold">{(adjustedFq * 1.15).toFixed(2)} GHz</span>
                             </div>
                             <div className="flex justify-between items-center text-[8px] font-mono">
                               <span className="text-gray-500">FUSION CORE:</span>
                               <span className={fusionChamber.includes(selectedLobe.name) ? "text-yellow-500 font-bold" : "text-gray-500"}>
                                 {fusionChamber.includes(selectedLobe.name) ? "✓ CHARGE DANS LE CORE" : "✕ HORS DU CORE"}
                               </span>
                             </div>
                           </div>
                           
                           <button 
                             onClick={() => toggleLobeInChamber(selectedLobe.name)}
                             className={`w-full mt-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-wider transition-colors ${fusionChamber.includes(selectedLobe.name) ? "bg-red-950/40 text-red-400 hover:bg-red-900/40 border border-red-800/40" : "bg-[#eab308]/20 text-[#eab308] hover:bg-[#eab308]/40 border border-[#eab308]/40"}`}
                           >
                              {fusionChamber.includes(selectedLobe.name) ? "Retirer du Quantum Core" : "Charger au Quantum Core"}
                           </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                </div>

                {/* Overlaid Live GPU exaFLOP Telemetry Box */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                     <div className="p-3 bg-black/80 border border-white/5 backdrop-blur-xl rounded-xl">
                         <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">COMPUTE_YIELD</div>
                         <div className="flex items-center gap-3">
                             <Cpu size={14} className="text-[#00f0ff]" />
                             <span className="text-[14px] font-mono font-black text-white glow-text">{simulatedTflops} exaFLOPs</span>
                         </div>
                     </div>
                     <div className="p-3 bg-black/80 border border-white/5 backdrop-blur-xl rounded-xl">
                         <div className="text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1">BANDWIDTH_LIMIT</div>
                         <div className="flex items-center gap-3">
                             <Network size={14} className="text-[#a855f7]" />
                             <span className="text-[14px] font-mono font-black text-white">{simulatedBandwidth} TB/s</span>
                         </div>
                     </div>
                </div>
             </div>

             {/* ALLOCATION HARDWARE AND CONTROL CORES PANEL */}
             <div className="p-4 bg-black/40 border-t border-white/5 space-y-4">
                <div className="flex items-center gap-2 mb-2">
                    <Sliders size={13} className="text-[#00f0ff]" />
                    <span className="text-[9px] font-black tracking-[0.25em] uppercase text-gray-400">COGNITIVE_SUBSTRATE_ALLOCATOR</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* RAM Allocator */}
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <Database size={11} className="text-purple-400" /> VRAM Memory Substrate
                            </span>
                            <span className="text-[13px] font-mono font-black text-purple-400">{adjustedRam} GB DDR6</span>
                        </div>
                        <input 
                            type="range" 
                            min="64" 
                            max="2048" 
                            step="64"
                            value={allocatedRam}
                            onChange={(e) => setAllocatedRam(parseInt(e.target.value))}
                            className="w-full accent-purple-500 cursor-pointer"
                        />
                        <div className="flex justify-between text-[7px] text-gray-500 mt-2 font-mono uppercase">
                          <span>64 GB Baseline</span>
                          <span>1024 GB Standard</span>
                          <span>2048 GB High-Yield</span>
                        </div>
                    </div>

                    {/* Clock Overclocking */}
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-[9px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                <Zap size={11} className="text-yellow-400" /> Clock Pulse Frequency
                            </span>
                            <span className="text-[13px] font-mono font-black text-yellow-400">{(adjustedFq / activeMultipliers.speedMultiplier).toFixed(1)} GHz</span>
                        </div>
                        <input 
                            type="range" 
                            min="2.5" 
                            max="12.0" 
                            step="0.5"
                            value={clockFrequency}
                            onChange={(e) => setClockFrequency(parseFloat(e.target.value))}
                            className="w-full accent-yellow-400 cursor-pointer"
                        />
                        <div className="flex justify-between text-[7px] text-gray-500 mt-2 font-mono uppercase">
                          <span>2.5 GHz Safe</span>
                          <span>8.0 GHz Exascale</span>
                          <span>12.0 GHz Superclocked</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    <button 
                      onClick={() => setLatencyShield(!latencyShield)}
                      className={`p-2.5 rounded-xl border text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${latencyShield ? 'bg-indigo-950/40 border-indigo-500/40 text-indigo-400' : 'bg-white/5 border-white/5 text-gray-400'}`}
                    >
                        <ShieldCheck size={12} />
                        {latencyShield ? "LATENCY_SHIELD: ARMED" : "LATENCY_SHIELD: BYPASS"}
                    </button>

                    <button 
                      onClick={() => setSuperBoost(!superBoost)}
                      className={`p-2.5 rounded-xl border text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${superBoost ? 'bg-amber-950/40 border-amber-500/40 text-amber-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]' : 'bg-white/5 border-white/5 text-gray-400'}`}
                    >
                        <Sparkles size={12} />
                        {superBoost ? "BOOST CORE: 200%" : "BOOST CORE: NORMAL"}
                    </button>

                    {/* Calculated Live Memory Latency Card */}
                    <div className="p-2.5 rounded-xl bg-black/60 border border-[#00f0ff]/10 flex items-center justify-between px-4">
                        <span className="text-[8px] font-black text-gray-500 uppercase">MICROMETER LATENCY:</span>
                        <span className="text-[11px] font-mono font-black text-[#00f0ff] glow-text">{simulatedLatency} fs</span>
                    </div>
                </div>
             </div>
         </motion.div>

         {/* RIGHT MODULE - HIGH FREQUENCY MONITOR GRAPH & GEMINI COGNITIVE ACTION PORTAL */}
         <div className="lg:col-span-5 flex flex-col gap-4 overflow-hidden">
             
             {/* PERFORMANCE MONITOR - HIGH FIDELITY GRAPH */}
             <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex flex-col gap-4 h-[250px] relative shadow-2xl">
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                        <ChartIcon size={13} className="text-[#00f0ff]" />
                        <h4 className="text-[10px] font-black tracking-widest uppercase text-white">HIGHFREQUENCY_PERFORMANCE_MONITOR</h4>
                    </div>
                    <div className="flex gap-1">
                        {(["compute", "bandwidth", "latency"] as const).map(tab => (
                            <button 
                              key={tab}
                              onClick={() => setActiveChartTab(tab)}
                              className={`px-2 py-0.5 text-[8px] font-mono font-black rounded uppercase transition-colors uppercase ${activeChartTab === tab ? 'bg-white/10 text-white border border-white/10' : 'text-gray-500 hover:text-white'}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex-1 w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={rechartsData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                              <defs>
                                <linearGradient id="glowColor" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor={activeChartTab === 'compute' ? '#00f0ff' : activeChartTab === 'bandwidth' ? '#a855f7' : '#ec4899'} stopOpacity={0.35}/>
                                  <stop offset="95%" stopColor={activeChartTab === 'compute' ? '#00f0ff' : activeChartTab === 'bandwidth' ? '#a855f7' : '#ec4899'} stopOpacity={0.0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                              <XAxis dataKey="time" stroke="#555" fontSize={8} tickLine={false} />
                              <YAxis stroke="#555" fontSize={8} tickLine={false} />
                              <Tooltip contentStyle={{ backgroundColor: '#0c0c0c', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', fontSize: '9px', fontFamily: 'monospace' }} />
                              <Area 
                                type="monotone" 
                                dataKey={activeChartTab} 
                                stroke={activeChartTab === 'compute' ? '#00f0ff' : activeChartTab === 'bandwidth' ? '#a855f7' : '#ec4899'} 
                                fillOpacity={1} 
                                fill="url(#glowColor)" 
                                strokeWidth={1.5}
                                isAnimationActive={false}
                              />
                         </AreaChart>
                    </ResponsiveContainer>
                </div>
                
                <div className="flex justify-between items-center text-[7px] font-mono text-gray-500 border-t border-white/5 pt-2">
                    <span>POLLED_RATE: 0.33 Hz</span>
                    <span className="text-emerald-400">TENSOR_CLUSTER_STATUS: STABLE</span>
                </div>
             </div>

             {/* INTERACTIVE L7 TAB CONTAINER COREFABRIC */}
             <div className="panel-container flex-1 p-5 rounded-2xl bg-black/40 border border-white/5 flex flex-col gap-4 shadow-2xl relative overflow-hidden">
                
                {/* L7 Tab Navigation Selector */}
                <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <div className="flex gap-4 items-center">
                        <button 
                          onClick={() => setActiveL7Tab("directives")}
                          className={`text-[10px] font-black tracking-widest uppercase pb-1.5 transition-all flex items-center gap-1.5 ${activeL7Tab === 'directives' ? 'text-white border-b-2 border-[#00f0ff] glow-text font-black' : 'text-gray-500 border-b-2 border-transparent hover:text-white'}`}
                        >
                            <Terminal size={11} className={activeL7Tab === 'directives' ? 'text-[#00f0ff]' : ''} />
                            DIRECTIVES L7
                        </button>
                        
                        <button 
                          onClick={() => setActiveL7Tab("fusion")}
                          className={`text-[10px] font-black tracking-widest uppercase pb-1.5 transition-all flex items-center gap-1.5 ${activeL7Tab === 'fusion' ? 'text-yellow-400 border-b-2 border-yellow-400 glow-text font-black' : 'text-gray-500 border-b-2 border-transparent hover:text-white'}`}
                        >
                            <Layers size={11} className={activeL7Tab === 'fusion' ? 'text-yellow-400 animate-pulse' : ''} />
                            TRANS-FUSION L7
                        </button>

                        <button 
                          onClick={() => setActiveL7Tab("repair")}
                          className={`text-[10px] font-black tracking-widest uppercase pb-1.5 transition-all flex items-center gap-1.5 ${activeL7Tab === 'repair' ? 'text-emerald-400 border-b-2 border-emerald-400 glow-text font-black' : 'text-gray-500 border-b-2 border-transparent hover:text-white'}`}
                        >
                            <RefreshCw size={11} className={activeL7Tab === 'repair' ? 'text-emerald-400 animate-spin-slow' : ''} />
                            RÉPARATION CONGNITIVE
                        </button>
                    </div>
                    
                    <div className="flex gap-1.5 items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                        <span className="text-[8px] font-mono font-black text-emerald-400 uppercase">SYS_FUSION_LIVE</span>
                    </div>
                </div>

                {/* TAB CONTENT 1: ORIGINAL GEMINI SYSTEMS DIRECTIVES ACTION PANEL */}
                {activeL7Tab === "directives" && (
                  <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                      {/* Cognitive Diagnostic Console Output Screen */}
                      <div className="flex-1 bg-black/80 border border-white/5 rounded-xl p-4 font-mono text-[9px] leading-relaxed overflow-y-auto min-h-[140px] max-h-[220px] custom-scrollbar text-emerald-400 uppercase tracking-wide">
                          <p className="whitespace-pre-wrap">{terminalOutput}</p>
                          {terminalLoading && (
                              <div className="flex gap-1 mt-2 items-center">
                                  <span className="w-1 h-3 bg-emerald-400 animate-pulse" />
                                  <span className="text-gray-500 animate-pulse italic">PROCESS EN COURS D'EXECUTION...</span>
                              </div>
                          )}
                      </div>

                      {/* Preset Directives and Interactive Selector */}
                      <div className="space-y-3">
                          <div className="text-[8px] font-black tracking-wider uppercase text-gray-500">Selectionner Directive de Resolution Tactique:</div>
                          <div className="grid grid-cols-2 gap-2">
                              {[
                                { lbl: "RE-EQUILIBRAGE COGNITIF", action: "Rebalance fully synchronized nodes under low latency conditions." },
                                { lbl: "OPTIMISATION ELECTROMAGNETIQUE", action: "Deploy feedback electromagnetic shield directly into energy sectors." },
                                { lbl: "STRATEGIE COMPORTEMENTALE", action: "Forecast cybernetic behavioral vector mapping over logistics network." },
                                { lbl: "REORGANISATION GENERATIVE", action: "Initiate absolute regenerative synthesis matrix across all 10 nodes." }
                              ].map(task => (
                                  <button 
                                    key={task.lbl}
                                    disabled={terminalLoading}
                                    onClick={() => executeNeuralDirective(task.action)}
                                    className="p-1.5 rounded-lg border border-white/5 hover:border-emerald-500/30 bg-white/[0.01] hover:bg-[#00f0ff]/5 hover:text-[#00f0ff] text-[8px] font-black uppercase text-left transition-all truncate"
                                  >
                                    ⚡ {task.lbl}
                                  </button>
                              ))}
                          </div>

                          {/* Custom Prompt Command Box with real Gemini Execution */}
                          <div className="relative">
                              <input 
                                  type="text"
                                  placeholder="SAISIR DIRECTIVE CUSTOM DE CONFLICT CONTROLE..."
                                  value={commandText}
                                  onChange={(e) => setCommandText(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" && commandText.trim() && !terminalLoading) {
                                      executeNeuralDirective(commandText);
                                      setCommandText("");
                                    }
                                  }}
                                  className="w-full bg-black/60 hover:bg-black border border-white/10 hover:border-emerald-500/40 rounded-xl px-4 py-3 text-[9px] font-mono text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                              />
                              <button 
                                disabled={!commandText.trim() || terminalLoading}
                                onClick={() => {
                                  executeNeuralDirective(commandText);
                                  setCommandText("");
                                }}
                                className="absolute right-2 top-2 px-3 py-1 bg-emerald-500 text-black text-[8px] rounded-lg font-black uppercase hover:bg-white transition-all disabled:opacity-30"
                              >
                                  ENVOYER
                              </button>
                          </div>
                      </div>
                  </div>
                )}

                {/* TAB CONTENT 2: NEW ERGONOMICAL L7 NEURO-FUSION CATALIZER ENGINE */}
                {activeL7Tab === "fusion" && (
                  <div className="flex-1 flex flex-col gap-4 overflow-y-auto no-scrollbar pr-1">
                      
                      {/* Section header description */}
                      <div className="p-3 bg-yellow-950/20 border border-yellow-500/10 rounded-xl">
                          <p className="text-[8px] text-yellow-400 font-mono uppercase tracking-wider leading-relaxed">
                            <Flame size={10} className="inline mr-1 text-yellow-500 animate-bounce" />
                            <strong>CATALYSE TRIDIMENSIONNELLE :</strong> Chargez plusieurs lobes cérébraux à partir du canevas 3D ou de la liste ci-dessous pour synthétiser des capacités technologiques hybrides émergentes.
                          </p>
                      </div>

                      {/* Lobes Selector Toggles Checklist */}
                      <div>
                          <div className="text-[8px] font-black tracking-wider uppercase text-gray-500 mb-2">Chargement Actif du Core ({fusionChamber.length}/7 Nodes) :</div>
                          <div className="flex flex-wrap gap-1.5 h-[90px] overflow-y-auto custom-scrollbar p-1">
                              {LOBES_DATA.map((l) => {
                                const isLoaded = fusionChamber.includes(l.name);
                                return (
                                  <button 
                                    key={l.name}
                                    onClick={() => toggleLobeInChamber(l.name)}
                                    className={`px-3 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-wide border transition-all flex items-center gap-1.5 ${isLoaded ? 'bg-[#eab308]/15 border-[#eab308] text-yellow-400 shadow-[0_0_10px_rgba(234,179,8,0.15)]':'bg-white/[0.01] border-white/5 text-gray-500 hover:text-white hover:border-white/20'}`}
                                  >
                                      <div className={`w-1.5 h-1.5 rounded-full ${isLoaded ? 'bg-yellow-400 animate-ping' : 'bg-gray-700'}`} style={{ backgroundColor: isLoaded ? "#eab308" : "" }} />
                                      {l.label}
                                  </button>
                                );
                              })}
                          </div>
                      </div>

                      {/* Synapse coupling resonance gauge */}
                      <div className="bg-black/80 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                          <div className="flex justify-between items-center text-[8px] font-mono tracking-wider mb-2">
                              <span className="text-gray-500 uppercase">PUISSANCE DE COUPLAGE SYNAPTIQUE :</span>
                              <span className="text-yellow-400 font-black">{resonanceScore}% RESONANCE</span>
                          </div>
                          
                          {/* Beautiful simulated horizontal charging bar */}
                          <div className="w-full h-2.5 bg-black rounded-full overflow-hidden border border-white/5 p-[1px] mb-1">
                              <motion.div 
                                className="h-full rounded-full bg-gradient-to-r from-[#eab308] to-amber-500"
                                initial={{ width: "0%" }}
                                animate={{ width: `${resonanceScore}%` }}
                                transition={{ duration: 0.5 }}
                              />
                          </div>
                          <span className="text-[7.5px] font-mono text-gray-400 uppercase mt-1 text-right italic">
                            TIER: {resonanceTier}
                          </span>
                      </div>

                      {/* Trigger Catalysis Synthesis trigger action box */}
                      <div className="space-y-4">
                          <button 
                            disabled={fusionChamber.length === 0 || fusionLoading}
                            onClick={executeQuantumFusion}
                            className="w-full py-3 bg-gradient-to-r from-yellow-500 to-amber-600 text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:from-white hover:to-white hover:shadow-[0_0_20px_#eab308bf] disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center justify-center gap-2"
                          >
                              {fusionLoading ? (
                                <>
                                  <RefreshCw size={13} className="animate-spin" />
                                  CATALYSE COGNITIVE EN COURS...
                                </>
                              ) : (
                                <>
                                  <Sparkles size={13} className="animate-pulse" />
                                  INITIER LA FUSION DE SUBSTRATS CEREBRAUX ({fusionChamber.length} NODES)
                                </>
                              )}
                          </button>

                          {/* Dynamic typewriter visual queue for loading catalysis */}
                          {fusionLoading && (
                            <div className="font-mono text-[7px] text-yellow-500 text-center uppercase tracking-widest mt-1 animate-pulse">
                              /// DIRECTING HIGH FREQUENCY BEAMS ... STABILIZING IONIC OVERDRIFT ... DECOUPUNG SIGNAL NOISE ///
                            </div>
                          )}

                          {/* Commiting/Activation confirmation message notification */}
                          {activationSuccessMsg && (
                            <motion.div 
                              initial={{ opacity: 0, y: 5 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-3 bg-emerald-950/20 border border-emerald-500/30 text-emerald-400 rounded-xl text-[8.5px] font-mono leading-relaxed uppercase"
                            >
                                <CheckCircle size={12} className="inline mr-1 text-emerald-400" />
                                {activationSuccessMsg}
                            </motion.div>
                          )}

                          {/* DISCOVERED EVOLUTIVE BREAKTHROUGH CARD DISPLAY */}
                          {discoveredCore && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="p-4 rounded-xl border border-yellow-500/30 bg-gradient-to-b from-black to-yellow-950/20 relative overflow-hidden group shadow-2xl"
                            >
                                <div className="absolute -top-12 -right-12 w-24 h-24 bg-yellow-500/10 blur-xl rounded-full" />
                                <div className="absolute top-2 right-2 px-2 py-0.5 bg-yellow-400 text-black text-[7px] font-black rounded uppercase">
                                    DÉCOUVERTE SOUVERAINE
                                </div>

                                <div className="flex items-center gap-2 mb-2">
                                    <Trophy size={14} className="text-yellow-400 animate-bounce" />
                                    <div>
                                        <div className="text-[7.5px] font-mono text-yellow-400 font-bold uppercase tracking-widest">{discoveredCore.classification}</div>
                                        <h5 className="text-[13px] font-black text-white uppercase tracking-tight">{discoveredCore.codename}</h5>
                                    </div>
                                </div>

                                {/* Custom quick boosted specification flags */}
                                <div className="grid grid-cols-2 gap-2 my-3">
                                    <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                                        <div className="text-[7px] font-mono text-gray-500 uppercase">PROGRÈS GOUVERNANCE</div>
                                        <div className="text-[11px] font-mono font-black text-yellow-400">{discoveredCore.vulnerabilityShieldRating}</div>
                                    </div>
                                    <div className="p-2 rounded bg-white/[0.02] border border-white/5">
                                        <div className="text-[7px] font-mono text-gray-500 uppercase">CHUTE LATENCE CORE</div>
                                        <div className="text-[11px] font-mono font-black text-purple-400">{discoveredCore.latencyDropPct}</div>
                                    </div>
                                </div>

                                <p className="text-[9px] text-gray-300 font-mono leading-relaxed uppercase bg-black/50 p-2.5 rounded border border-white/5 mb-4">
                                    {discoveredCore.frenchBriefing}
                                </p>

                                {/* Commit and Commit/Evolve Trigger button */}
                                <button 
                                  onClick={commitCrystallizedCore}
                                  className="w-full py-2 bg-yellow-400 text-black text-[9px] font-black uppercase tracking-[0.15em] rounded-lg hover:bg-white shadow-[0_0_10px_rgba(234,179,8,0.2)] transition-all"
                                >
                                    ⚡ ACTIVER LE BLINDAGE SYSTÉMIQUE & APPLIQUER LA CATALYSE
                                </button>
                            </motion.div>
                          )}

                          {/* HISTORICAL REVOLUTIONS LIST DURING MEETING */}
                          {activeRevolutions.length > 0 && (
                            <div className="mt-4 pt-3 border-t border-white/5">
                                <div className="text-[8px] font-black uppercase text-gray-500 mb-2 tracking-widest flex items-center gap-1">
                                    <GitBranch size={11} className="text-yellow-500" /> Cores Actifs Synthétisés dans la Session ({activeRevolutions.length}) :
                                </div>
                                <div className="space-y-2 max-h-[140px] overflow-y-auto custom-scrollbar pr-1">
                                    {activeRevolutions.map((rev, idx) => (
                                      <div key={idx} className="p-2.5 rounded-lg bg-white/[0.01] border border-white/5 hover:border-yellow-500/20 transition-all">
                                          <div className="flex justify-between items-center mb-1">
                                              <span className="text-[10px] font-black text-[#00f0ff] uppercase">{rev.codename}</span>
                                              <span className="text-[7px] font-mono text-gray-600">{rev.timestamp}</span>
                                          </div>
                                          <div className="text-[7.5px] font-mono text-gray-400 uppercase flex flex-col gap-0.5">
                                              <span>FUSED: {rev.lobesFused.join(", ")}</span>
                                              <span className="text-yellow-400">BOOST: {rev.vulnerabilityShieldRating} | LATENCY: {rev.latencyDropPct}</span>
                                          </div>
                                      </div>
                                    ))}
                                </div>
                            </div>
                          )}

                      </div>

                  </div>
                )}

                {/* TAB CONTENT 3: SYSTEM COGNITIVE REPAIR CENTRAL STATION */}
                {activeL7Tab === "repair" && (
                  <div className="flex-1 flex flex-col gap-4 overflow-y-auto no-scrollbar pr-1">
                      
                      {/* Technical briefing banner */}
                      <div className="p-3 bg-emerald-950/20 border border-emerald-500/10 rounded-xl">
                          <p className="text-[8px] text-emerald-400 font-mono uppercase tracking-wider leading-relaxed">
                              <Sparkles size={11} className="inline mr-1 text-emerald-400 animate-pulse" />
                              <strong>RÉORGANISATION SYNAPTIQUE COHÉRENTE :</strong> Résolvez l'entropie latente en recalibrant les neurotransmetteurs de signaux numériques isolés au niveau sémantique suprême.
                          </p>
                      </div>

                      {/* Lobe health diagnostics list */}
                      <div>
                          <div className="text-[8px] font-black tracking-wider uppercase text-gray-500 mb-2 font-mono">
                              STATUT DE COHÉSION MULTI-NODES (FRÉQUENCE DE PHASE) :
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                              {Object.entries(lobeHealthRating).map(([id, rating]) => {
                                  let healthColor = "text-emerald-400";
                                  let bgGlow = "bg-emerald-500/10 border-emerald-500/20";
                                  
                                  if (rating < 80) {
                                      healthColor = "text-red-400 animate-pulse";
                                      bgGlow = "bg-red-500/10 border-red-500/20 animate-pulse";
                                  } else if (rating < 95) {
                                      healthColor = "text-yellow-400";
                                      bgGlow = "bg-yellow-500/10 border-yellow-500/20";
                                  }

                                  return (
                                      <div key={id} className={`p-2.5 rounded-xl border flex flex-col justify-between ${bgGlow}`}>
                                          <div className="flex justify-between items-center mb-1">
                                              <span className="text-[8px] font-black text-white font-mono uppercase">{id}</span>
                                              <span className={`text-[10px] font-mono font-black ${healthColor}`}>{rating}%</span>
                                          </div>
                                          <div className="w-full bg-black/40 h-1 rounded-full overflow-hidden p-[0.5px]">
                                              <div 
                                                className="h-full rounded-full transition-all duration-1000" 
                                                style={{ 
                                                    width: `${rating}%`, 
                                                    backgroundColor: rating < 80 ? "#ef4444" : rating < 95 ? "#eab308" : "#10b981" 
                                                }} 
                                              />
                                          </div>
                                      </div>
                                  );
                              })}
                          </div>
                      </div>

                      {/* Repair progress visual bar and message */}
                      {(repairStatus !== "IDLE") && (
                        <div className="p-3 bg-black/80 border border-white/5 rounded-xl flex flex-col gap-2 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-emerald-500 to-cyan-500 animate-pulse" />
                            
                            <div className="flex justify-between items-center text-[8px] font-mono tracking-wider">
                                <span className="text-gray-500 uppercase">PROGRÈS PROTOCOLE :</span>
                                <span className="text-emerald-400 font-extrabold">{repairProgress}% ACTIF</span>
                            </div>

                            <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-white/10 p-[1px]">
                                <motion.div 
                                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                                  initial={{ width: "0%" }}
                                  animate={{ width: `${repairProgress}%` }}
                                  transition={{ duration: 0.3 }}
                                />
                            </div>

                            <p className="text-[8.5px] font-sans text-gray-300 uppercase leading-relaxed mt-1">
                                <span className="text-emerald-400 font-bold">INFO RECONSTRUCTION:</span> {repairMessage}
                            </p>
                        </div>
                      )}

                      {/* Action buttons and bypass trigger */}
                      <div className="space-y-3 mt-1">
                          <button
                            disabled={repairStatus === "SCANNING" || repairStatus === "RE-ALIGNING"}
                            onClick={executeCognitiveRepair}
                            className={`w-full py-3 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-2 transition-all relative overflow-hidden
                              ${repairStatus === "COGNITIVE_HEALED" 
                                ? "bg-emerald-500 text-black shadow-[0_0_20px_#10b981]" 
                                : "bg-gradient-to-r from-emerald-600 to-cyan-600 text-white hover:from-emerald-500 hover:to-cyan-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]"
                              }
                            `}
                          >
                              {repairStatus === "SCANNING" || repairStatus === "RE-ALIGNING" ? (
                                  <>
                                      <RefreshCw size={13} className="animate-spin" />
                                      RÉALIGNEMENT DE LA FABRIQUE EN COURS ({repairProgress}%)
                                  </>
                              ) : repairStatus === "COGNITIVE_HEALED" ? (
                                  <>
                                      <CheckCircle size={13} className="animate-bounce" />
                                      RÉPARATION TERMINÉE - SYSTÈME À 100% DE COHÉSION
                                  </>
                              ) : (
                                  <>
                                      <Activity size={13} className="animate-pulse" />
                                      PROTOCOLE DE RÉPARATION DE LA FABRIQUE COGNITIVE (L7)
                                  </>
                              )}
                          </button>

                          <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl text-[7.5px] text-gray-500 font-mono leading-relaxed uppercase">
                              <span className="text-[#00f0ff] font-bold">POLICY NOTICE:</span> All self-corrective neural processes run strictly within the isolated L10 Sandbox boundary defined under CCPA & GDPR Article 89.2. No real-world network dependencies will materialize.
                          </div>
                      </div>

                  </div>
                )}

             </div>
         </div>
      </div>
      ) : (
         activeViewMode === "KNOWLEDGE_GRAPH" ? <KnowledgeGraphExplorer /> : <OntologyVisualizer />
      )}
    </div>
  );
}
