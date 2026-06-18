import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { 
  Maximize2, 
  Minimize2, 
  Monitor, 
  Cpu, 
  Activity, 
  Database,
  Sliders,
  TrendingUp,
  LayoutGrid,
  Sparkles,
  RefreshCw,
  Zap,
  Radio,
  FileCode,
  ShieldCheck,
  Eye,
  Grid,
  AlertTriangle,
  Play,
  CheckCircle,
  Clock,
  Compass,
  HardDrive,
  Users,
  Wrench,
  Bot,
  Brain,
  Layers,
  Sparkle,
  Terminal,
  ShieldAlert,
  ArrowRight,
  TrendingDown,
  Info
} from "lucide-react";
import Holostage from "./Holostage";
import { api } from "../lib/api";
import HolographicBrain from "./HolographicBrain";
import SubsystemsGrid from "./SubsystemsGrid";
import RealTimeAlerts from "./RealTimeAlerts";
import LiveSystemLogs from "./LiveSystemLogs";

// High-fidelity pre-configured simulation scenarios
interface Scenario {
  id: string;
  name: string;
  sector: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "PREVENTIVE";
  probability: string;
  solution: string;
  costEfficiency: string;
  effectives: string;
  status: "CONTAINED" | "RESOLVING" | "PREVENTED" | "MONITORING";
  steps: string[];
}

const DEFAULT_SCENARIOS: Scenario[] = [
  {
    id: "SCEN-091",
    name: "Tectonic Pipeline Aqueduct Stress",
    sector: "WATER",
    severity: "CRITICAL",
    probability: "0.02% (Pre-warned)",
    solution: "Pneumatic volumetric shunting & smart drone sealants",
    costEfficiency: "98.9% (Saved 14.2M$)",
    effectives: "14 Drones / 3 Sub-Engineers",
    status: "PREVENTED",
    steps: ["Detect tectonic shift - Zone 4", "Deploy autonomous sealants", "Re-route municipal reservoir paths"]
  },
  {
    id: "SCEN-112",
    name: "Hyper-Evolving Quantum Breach Bypass",
    sector: "SECURITY",
    severity: "CRITICAL",
    probability: "0.005% (Calculated)",
    solution: "Sub-atomic neural encryption keys change automatically",
    costEfficiency: "99.98% (Saved 480M$)",
    effectives: "Autonomous Cyber-Sentinel Node",
    status: "PREVENTED",
    steps: ["Identify brute manifold vector", "Oscillate cryptographic key grid", "Quarantine fake telemetry packet"]
  },
  {
    id: "SCEN-514",
    name: "Solar Flare Thermomagnetic Grid Influx",
    sector: "ENERGY",
    severity: "HIGH",
    probability: "14.2% (Active Flare)",
    solution: "Directing surplus magnetic volts into cryogenic storage",
    costEfficiency: "94.2% (Max power salvage)",
    effectives: "8 Hyper-capacitors auto-shunted",
    status: "CONTAINED",
    steps: ["Filter volatile harmonic spikes", "Activate cryo-coolants for heat-sink", "Stabilize regional local station distribution"]
  },
  {
    id: "SCEN-202",
    name: "Dynamic Transit Multiplex Convergence Failure",
    sector: "TRANSPORT",
    severity: "MEDIUM",
    probability: "1.2% (Simulated)",
    solution: "Asymmetric vector realignment protocol via AI controller",
    costEfficiency: "97.5% (Zero delay penalty)",
    effectives: "12 Autopilot dispatch routes adjusted",
    status: "RESOLVING",
    steps: ["Slowing regional Maglev velocity parameters", "Calibrating vector spacing", "Resume standard priority corridors"]
  }
];

export default function ScreenMonitorLayer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [gridColumns, setGridColumns] = useState<number>(3); // 1, 2, or 3 adaptive columns
  const [telemetry, setTelemetry] = useState<any>(null);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  
  // Real-time ticking time counter
  const [currentTime, setCurrentTime] = useState<string>("2026-06-10T14:58:13Z");
  const [dynamicUptime, setDynamicUptime] = useState<number>(341209);
  
  // Custom scenario creation state
  const [activeScenarios, setActiveScenarios] = useState<Scenario[]>(DEFAULT_SCENARIOS);
  const [currentProcessingStep, setCurrentProcessingStep] = useState<string>("");
  const [isSimulatingCustom, setIsSimulatingCustom] = useState<boolean>(false);
  const [toast, setToast] = useState<{ text: string; type: "info" | "success" | "warning" } | null>(null);
  
  // Autonomous evolution cycle stats (Connected / Disconnected self-builder visuals)
  const [isEvolutionActive, setIsEvolutionActive] = useState<boolean>(true);
  const [evolutionLog, setEvolutionLog] = useState<string[]>([
    "INIT: Autonomous self-upgrading engine booted.",
    "SCAN: Mapping country municipal sectors 1 to 12.",
    "CORRECTION: Applied 10-year advance latency compression layer.",
    "SECURE: Isolated government backend workspace sandbox."
  ]);
  const [evolutionTarget, setEvolutionTarget] = useState<string>("Quantum Security Manifolds");
  const [evolutionProgress, setEvolutionProgress] = useState<number>(68);

  // System general metrics for responsive gauge animation
  const [gridVoltage, setGridVoltage] = useState<number>(410);
  const [coreThermal, setCoreThermal] = useState<number>(96.4);
  const [aiLatency, setAiLatency] = useState<number>(0.07);
  const [preventedBreachesCount, setPreventedBreachesCount] = useState<number>(1429);

  // Responsive tab switcher for Quantum Singularity Panel 2
  const [panelTab, setPanelTab] = useState<"core" | "orbital">("core");
  const [stabilityHistory, setStabilityHistory] = useState<{ minute: number; stability: number; capacity: number }[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Generate 60 minutes of historical stability data conforming to Quantum Executive Policy Matrix
  useEffect(() => {
    const historicalData = [];
    for (let i = 59; i >= 0; i--) {
      historicalData.push({
        minute: i,
        stability: parseFloat((99.2 + Math.random() * 0.7 - (i === 12 ? 2.5 : 0)).toFixed(4)), // simulate a minor historic anomaly at minute 12
        capacity: parseFloat((81.4 + Math.random() * 4.2).toFixed(2))
      });
    }
    setStabilityHistory(historicalData);
  }, []);

  // Update real-time stability trend over time
  useEffect(() => {
    const dataTimer = setInterval(() => {
      setStabilityHistory(prev => {
        if (prev.length === 0) return prev;
        const nextData = [...prev.slice(1)];
        const nextStability = parseFloat((99.3 + Math.random() * 0.6).toFixed(4));
        const nextCapacity = parseFloat((82.0 + Math.random() * 3.5).toFixed(2));
        nextData.push({
          minute: 0,
          stability: nextStability,
          capacity: nextCapacity
        });
        return nextData.map((d, index) => ({
          ...d,
          minute: 59 - index
        }));
      });
    }, 5000);
    return () => clearInterval(dataTimer);
  }, []);

  // 60FPS High-DPI vector canvas for Orbital Coordinate projections
  useEffect(() => {
    if (panelTab !== "orbital" || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animationId: number;
    let angle1 = 0;
    let angle2 = Math.PI / 4;
    let angle3 = Math.PI / 2;
    let sweepAngle = 0;
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const width = canvas.width / 2;
      const height = canvas.height / 2;
      const cx = width / 2;
      const cy = height / 2;
      const maxRadius = Math.min(cx, cy) - 25;
      
      // Background Sonar Grid lines
      ctx.strokeStyle = "rgba(0, 240, 255, 0.08)";
      ctx.lineWidth = 1;
      
      // Radial concentric paths
      for (let r = maxRadius * 0.25; r <= maxRadius; r += maxRadius * 0.25) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      // Cross grids
      ctx.beginPath();
      ctx.moveTo(cx - maxRadius, cy);
      ctx.lineTo(cx + maxRadius, cy);
      ctx.moveTo(cx, cy - maxRadius);
      ctx.lineTo(cx, cy + maxRadius);
      ctx.stroke();
      
      // Radar sweeps
      sweepAngle += 0.015;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxRadius, sweepAngle - 0.3, sweepAngle);
      ctx.strokeStyle = "rgba(0, 240, 255, 0.12)";
      ctx.fillStyle = "rgba(0, 240, 255, 0.02)";
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      
      // Outer Satellite Track
      angle1 += 0.005;
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius * 0.85, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(168, 85, 247, 0.15)";
      ctx.stroke();
      
      const x1 = cx + Math.cos(angle1) * maxRadius * 0.85;
      const y1 = cy + Math.sin(angle1) * maxRadius * 0.85;
      ctx.fillStyle = "#a855f7";
      ctx.beginPath();
      ctx.arc(x1, y1, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "bold 8px Courier New";
      ctx.fillStyle = "rgba(168, 85, 247, 0.9)";
      ctx.fillText("NEXUS_SAT_1", x1 + 8, y1 + 3);
      
      // Inner Active Drone Space Coordinates
      angle2 -= 0.009;
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius * 0.55, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(6, 182, 212, 0.2)";
      ctx.stroke();
      
      const x2 = cx + Math.cos(angle2) * maxRadius * 0.55;
      const y2 = cy + Math.sin(angle2) * maxRadius * 0.55;
      ctx.fillStyle = "#00f0ff";
      ctx.beginPath();
      ctx.arc(x2, y2, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(0, 240, 255, 0.9)";
      ctx.fillText("AQ_DRONE_09", x2 + 8, y2 + 3);
      
      // Core safety limits
      ctx.strokeStyle = "rgba(239, 68, 68, 0.2)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(cx, cy, maxRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      
      // Threat tracking coordinates
      ctx.fillStyle = "rgba(0, 240, 255, 0.5)";
      ctx.font = "bold 7px monospace";
      ctx.fillText(`LNG: 114.1628 | LAT: 22.2793 | ALT: 412.5km`, 10, height - 8);
      
      animationId = requestAnimationFrame(draw);
    };
    
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
      ctx.scale(2, 2);
    };
    
    resizeCanvas();
    draw();
    
    window.addEventListener("resize", resizeCanvas);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [panelTab]);

  // Poll system statuses
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.getSystemStatus();
        setTelemetry(data);
      } catch (err) {
        console.warn("Failed to retrieve telemetry on monitor layer", err);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 4000);
    return () => clearInterval(interval);
  }, []);

  // Set real time clock with year 2026 consistency!
  useEffect(() => {
    const clockTimer = setInterval(() => {
      const now = new Date();
      // Enforce the 2026 simulation year from metadata
      now.setFullYear(2026);
      now.setMonth(5); // June
      now.setDate(10); // June 10
      setCurrentTime(now.toISOString());
      setDynamicUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(clockTimer);
  }, []);

  // Autonomous self-evolution loop: Simulates background upgrades in connected/disconnected modes
  useEffect(() => {
    if (!isEvolutionActive) return;

    const evolutionTimer = setInterval(() => {
      // Pick a random sector to upgrade or scan
      const targets = [
        "Thermal Fusion Containment Rods",
        "Sub-aquatic Fluid Dynamics Sensor Grid",
        "Asymmetric Volumetric Shunts",
        "Municipal Water Nanotech Purification Cores",
        "Hyperion Communications Satellite Waveguides",
        "Quantum Cryptographic Shielding Matrix",
        "Autonomous Maglev Collision Avoidance Interceptors"
      ];
      const randomTarget = targets[Math.floor(Math.random() * targets.length)];
      setEvolutionTarget(randomTarget);
      setEvolutionProgress(0);

      const logs = [
        `SCANNING: Evaluating ${randomTarget} configuration efficiency...`,
        `CALCULATING: Determining optimal material physics algorithms for ${randomTarget}.`,
        `UPGRADING: Executing proactive calibration. Projected efficiency gains: +${(Math.random() * 4 + 1.2).toFixed(2)}%.`,
        `SUCCESS: Autonomous deployment secure. 10-year advance preserved.`
      ];

      // Add to logs one by one
      let logsIndex = 0;
      const stepTimer = setInterval(() => {
        if (logsIndex < logs.length) {
          setEvolutionLog(prev => [logs[logsIndex], ...prev.slice(0, 18)]);
          logsIndex++;
        } else {
          clearInterval(stepTimer);
        }
      }, 3000);

      // Increment progress bar sequentially
      let currentProg = 0;
      const progTimer = setInterval(() => {
        currentProg += 4;
        if (currentProg >= 100) {
          setEvolutionProgress(100);
          setPreventedBreachesCount(prev => prev + 1);
          clearInterval(progTimer);
        } else {
          setEvolutionProgress(currentProg);
        }
      }, 150);

    }, 16000);

    return () => clearInterval(evolutionTimer);
  }, [isEvolutionActive]);

  // Handle dynamic system metrics fluctuations
  useEffect(() => {
    const randomPulse = setInterval(() => {
      setGridVoltage(prev => Math.floor(400 + Math.random() * 20));
      setCoreThermal(prev => parseFloat((95.5 + Math.random() * 1.5).toFixed(2)));
      setAiLatency(prev => parseFloat((0.05 + Math.random() * 0.04).toFixed(3)));
    }, 2000);
    return () => clearInterval(randomPulse);
  }, []);

  const handleFullscreenToggle = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      // Attempt native fullscreen if browser allows it (e.g., when opened in a new tab)
      try {
        containerRef.current?.requestFullscreen().catch(() => {
          console.warn("Native fullscreen restricted; using immersive Virtual Fullscreen Maximization.");
        });
      } catch (e) {}
    } else {
      setIsFullscreen(false);
      try {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      } catch (e) {}
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, [isFullscreen]);

  const showHoloToast = (text: string, type: "info" | "success" | "warning") => {
    setToast({ text, type });
    setTimeout(() => setToast(null), 4000);
  };

  // User-injected live custom disaster simulation
  const handleInjectCustomDisaster = (type: string) => {
    if (isSimulatingCustom) {
      showHoloToast("ANOTHER DRILL IS ALREADY ACTIVE IN COGNITIVE ENGINE", "warning");
      return;
    }

    setIsSimulatingCustom(true);
    showHoloToast(`ALERT: INJECTING SIMULATED DISASTER DRILL: ${type.toUpperCase()}`, "warning");

    const steps = [
      "ISOLATION: Restricting infrastructure connection parameters strictly within sandbox bounds.",
      "DETECTION: Capture sudden simulated load strain on multi-layered sub-grids.",
      "PREDICTIVE ANALYSIS: Calculated 0.003s response window required to prevent critical kinetic collapse.",
      "AUTO-CONTAINMENT: Deploying digital shunt nodes and optimizing physical maintenance drones.",
      "REPAIR COMPLETE: Automated effectives completed alignment tasks in simulated real-time."
    ];

    let currentStepIdx = 0;
    setCurrentProcessingStep(steps[0]);

    // Construct custom scenario node to inject into active scenarios list
    const newScenario: Scenario = {
      id: `SCEN-SIM-${Math.floor(100 + Math.random() * 900)}`,
      name: `Simulated: ${type}`,
      sector: type === "Water Grid Rupture" ? "WATER" : type === "Quantum Solar Threat" ? "ENERGY" : "SECURITY",
      severity: "CRITICAL",
      probability: "EMERGENCY DRILL",
      solution: "Autonomous Multi-vector Compensating Matrix",
      costEfficiency: "100.0% (Zero real-damage score)",
      effectives: "54 Autonomous Drone Swarms / 8 Automated Shunts",
      status: "RESOLVING",
      steps: steps
    };

    setActiveScenarios(prev => [newScenario, ...prev]);
    setSelectedScenario(newScenario);

    const stepTimer = setInterval(() => {
      currentStepIdx++;
      if (currentStepIdx < steps.length) {
        setCurrentProcessingStep(steps[currentStepIdx]);
        // Update active scenario states dynamically
        setActiveScenarios(prev => 
          prev.map(s => s.id === newScenario.id ? { ...s, steps: steps.slice(0, currentStepIdx + 1) } : s)
        );
      } else {
        clearInterval(stepTimer);
        setIsSimulatingCustom(false);
        // Set scenario as fully sorted/prevented
        setActiveScenarios(prev => 
          prev.map(s => s.id === newScenario.id ? { ...s, status: "PREVENTED" } : s)
        );
        setSelectedScenario(prev => prev && prev.id === newScenario.id ? { ...prev, status: "PREVENTED" } : prev);
        showHoloToast("AUTONOMOUS MITIGATION COMPLETED SUCCESSFULLY", "success");
      }
    }, 3000);
  };

  // Re-sync mesh or initiate stabilization
  const triggerGlobalStabilization = async () => {
    try {
      showHoloToast("TRANSMITTING MASTER STABILIZATION VECTOR...", "info");
      await api.simulateChaos();
      showHoloToast("ALL MULTI-SECTORS SYSTEM RE-ALIGNED", "success");
    } catch (err) {
      showHoloToast("OFFLINE MODE DETECTED: AUTO-STABILIZED LOCAL SANDBOX CACHE", "success");
    }
  };

  return (
    <div 
      ref={containerRef}
      id="screen-monitor-layer-parent"
      className={`flex flex-col h-full w-full bg-[#030303] text-white overflow-y-auto p-4 md:p-6 lg:p-7 relative select-none font-sans ${
        isFullscreen ? "fixed inset-0 z-[500] !p-8 animate-fade-in bg-black overflow-y-auto" : ""
      }`}
    >
      {/* Visual cybernetic elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(0,240,255,0.03)_0%,transparent_75%)] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0" />

      {/* HEADER BAR */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-4 z-10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-cyan-500/10 rounded-2xl border border-cyan-500/20 relative">
            <Monitor className="text-[#00f0ff] animate-pulse" size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[8px] px-1.5 py-0.5 bg-cyan-500/15 text-[#00f0ff] font-mono border border-cyan-500/30 rounded tracking-widest uppercase">
                ABS_INTEL_Ω
              </span>
              <span className="text-[8px] px-1 py-0.5 bg-yellow-500/10 text-yellow-400 font-mono border border-yellow-500/20 rounded uppercase">
                10-YEARS LEADER
              </span>
              <span className="text-[8px] px-1.5 py-0.5 bg-purple-500/10 text-purple-400 font-mono border border-purple-500/20 rounded uppercase">
                LEGAL SANDBOX
              </span>
            </div>
            <h1 className="text-sm md:text-base font-black tracking-widest text-white uppercase mt-1 font-mono flex items-center gap-2">
              NEXUS MUNICIPAL SECURITY INTEL_LAYER
              <span className="text-[#00f0ff] animate-pulse text-[12px]">●</span>
            </h1>
          </div>
        </div>

        {/* Global Live Tickers & Settings Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Active Counters */}
          <div className="hidden lg:flex items-center gap-4 bg-white/[0.01] border border-white/5 px-4 py-2 rounded-xl">
            <div className="flex flex-col">
              <span className="text-[7px] text-gray-400 font-mono uppercase">CORE_LATENCY</span>
              <span className="text-[10px] font-mono font-black text-[#00f0ff]">{aiLatency} ms</span>
            </div>
            <div className="border-l border-white/10 h-6" />
            <div className="flex flex-col">
              <span className="text-[7px] text-gray-400 font-mono uppercase">PREVENTED_BREACHES</span>
              <span className="text-[10px] font-mono font-black text-emerald-400">{preventedBreachesCount}</span>
            </div>
            <div className="border-l border-white/10 h-6" />
            <div className="flex flex-col">
              <span className="text-[7px] text-gray-400 font-mono uppercase">SECURITY_HEALTH</span>
              <span className="text-[10px] font-mono font-black text-emerald-500">100% SECURE</span>
            </div>
          </div>

          {/* Time Sync Counter */}
          <div className="flex items-center gap-2 bg-black/60 border border-white/5 px-3 py-1.5 rounded-xl font-mono text-[9px]">
            <Clock size={11} className="text-cyan-400 animate-spin-slow" />
            <span className="text-gray-400 font-bold uppercase">YEAR_2026:</span>
            <span className="text-white text-emerald-400 font-bold tracking-wider">{currentTime}</span>
          </div>

          {/* Interactive controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={triggerGlobalStabilization}
              className="px-3 py-1.5 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] text-[9px] font-bold tracking-wider uppercase border border-[#00f0ff]/20 rounded-xl transition-all flex items-center gap-1.5"
              title="Stabilize and realign multi-sector sensors"
            >
              <RefreshCw size={11} />
              STABILIZE GRID
            </button>

            <button
              id="full-screen-btn"
              onClick={handleFullscreenToggle}
              className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-[9px] font-bold tracking-wider uppercase border border-white/10 rounded-xl transition-all flex items-center gap-1.5"
            >
              {isFullscreen ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
              {isFullscreen ? "NORMAL_SCREEN" : "CYBER_THEATRE_MODE"}
            </button>
          </div>
        </div>
      </div>

      {/* MAIN TOP SECTION GRID: Completely responsive & adapts cleanly */}
      <div className="flex-1 z-10 flex flex-col gap-5">
        
        {/* TOP METRICS STRIP: Beautifully integrated */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
          <div className="bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 rounded-2xl p-3 flex items-center justify-between transition-all">
            <div className="space-y-0.5">
              <div className="text-[8px] text-gray-400 font-mono uppercase tracking-wider">MUNICIPAL POWER STABILITY</div>
              <div className="text-lg font-black font-mono tracking-tighter text-white">{gridVoltage}v <span className="text-emerald-400 text-xs text-normal">/ 415v</span></div>
              <div className="text-[7.5px] font-mono text-emerald-400">OPTIMAL RANGE OPERATING</div>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <Zap size={14} className="text-emerald-400" />
            </div>
          </div>

          <div className="bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 rounded-2xl p-3 flex items-center justify-between transition-all">
            <div className="space-y-0.5">
              <div className="text-[8px] text-gray-400 font-mono uppercase tracking-wider">CORE COGNITIVE TEMPERATURE</div>
              <div className="text-lg font-black font-mono tracking-tighter text-white">{coreThermal}°C <span className="text-red-400 text-xs text-normal">/ Max 110</span></div>
              <div className="text-[7.5px] font-mono text-cyan-400">THERMALLY BALANCED PROACTIVE</div>
            </div>
            <div className="p-2 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
              <Cpu size={14} className="text-cyan-400 animate-pulse" />
            </div>
          </div>

          <div className="bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 rounded-2xl p-3 flex items-center justify-between transition-all">
            <div className="space-y-0.5">
              <div className="text-[8px] text-gray-400 font-mono uppercase tracking-wider">AUTONOMOUS BOT EFFECTIVES</div>
              <div className="text-lg font-black font-mono tracking-tighter text-white">41,209 Units <span className="text-gray-500 text-xs text-normal">/ Sync</span></div>
              <div className="text-[7.5px] font-mono text-purple-400">DISPATCH READY & CONNECTED</div>
            </div>
            <div className="p-2 bg-purple-500/10 rounded-xl border border-purple-500/20">
              <Users size={14} className="text-purple-400" />
            </div>
          </div>

          <div className="bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 rounded-2xl p-3 flex items-center justify-between transition-all">
            <div className="space-y-0.5">
              <div className="text-[8px] text-gray-400 font-mono uppercase tracking-wider">ACTIVE SIMULATED CITIZENS</div>
              <div className="text-lg font-black font-mono tracking-tighter text-white">1,489,120 <span className="text-emerald-400 text-xs">▲</span></div>
              <div className="text-[7.5px] font-mono text-gray-400">99.8% REAL-TIME CONFIDENCE</div>
            </div>
            <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/20">
              <Radio size={14} className="text-amber-400" />
            </div>
          </div>
        </div>

        {/* WORKSPACE PANELS GRID: Flexible columns tailored for perfect view */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* PANEL 1: SECTORS HEALTH MONITOR & AUTONOMOUS REPAIR SIMULATION (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-4 min-h-[460px]">
            <Holostage allowModes={false} className="flex-1 flex flex-col p-4 overflow-hidden relative">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-2.5 shrink-0">
                <div className="flex items-center gap-1.5">
                  <Layers className="text-cyan-400" size={14} />
                  <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase font-mono">
                    PANEL_01: SECTOR CORRIDOR HEALTH
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-mono text-gray-400">REALTIME POLLING</span>
                </div>
              </div>

              {/* Dynamic scroll container to avoid elements ever cutting off */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 custom-scrollbar min-h-0">
                <SubsystemsGrid telemetry={telemetry} />
              </div>

              {/* Manual Stabilization / Inoculation Trigger */}
              <div className="mt-3 bg-white/[0.01] border border-white/5 p-2 rounded-xl text-[11px] font-mono text-gray-400">
                <p className="leading-relaxed">
                  <span className="text-[#00f0ff] font-bold">INFO:</span> Multi-sector mesh status is continuously governed. Click <RefreshCw className="inline animate-spin-slow text-[#00f0ff]" size={9} /> on red loads to transmit immediate stabilization waves.
                </p>
              </div>
            </Holostage>
          </div>

          {/* PANEL 2: ABSOLUTE COGNITIVE SINGULARITY & AUTONOMOUS SELF-BUILDER DISPLAY (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-4 min-h-[460px]">
            <Holostage allowModes={false} className="flex-1 flex flex-col p-4 overflow-hidden relative justify-between">
              
              {/* Header with Switcher Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5 mb-2 shrink-0">
                <div className="flex items-center gap-1.5 font-mono">
                  <Brain className="text-purple-400" size={14} />
                  <span className="text-[11px] font-black tracking-widest text-[#00f0ff] uppercase">
                    PANEL_02: SINGULARITY CORE
                  </span>
                </div>
                
                {/* Switcher Controls */}
                <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-lg p-0.5 font-mono text-[10px]">
                  <button
                    onClick={() => setPanelTab("core")}
                    className={`px-2.5 py-1 rounded-md font-bold transition-all uppercase ${
                      panelTab === "core" ? "bg-purple-500/20 text-[#00f0ff] border border-purple-500/40" : "text-gray-500 hover:text-white"
                    }`}
                  >
                    NUC_CORE
                  </button>
                  <button
                    onClick={() => setPanelTab("orbital")}
                    className={`px-2.5 py-1 rounded-md font-bold transition-all uppercase ${
                      panelTab === "orbital" ? "bg-cyan-500/20 text-[#00f0ff] border border-cyan-500/40" : "text-gray-500 hover:text-white"
                    }`}
                  >
                    ORBITAL_TRAX
                  </button>
                </div>
              </div>

              {/* TABS INTERCHANGE BLOCK */}
              <div className="flex-1 flex flex-col justify-center relative py-1 min-h-0 font-mono">
                <AnimatePresence mode="wait">
                  {panelTab === "core" ? (
                    <motion.div
                      key="core"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full h-full flex flex-col justify-center items-center relative min-h-0"
                    >
                      {/* Simulated Holographic Light Shafts */}
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-cyan-500/5 blur-2xl pointer-events-none animate-pulse" />
                      
                      {/* Cyber Manifold Rotator */}
                      <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center shrink-0">
                        <div className="absolute inset-0 border-2 border-dashed border-cyan-500/20 rounded-full animate-spin-slow" />
                        <div className="absolute inset-4 border border-purple-500/20 rounded-full animate-spin-reverse" />
                        <div className="absolute inset-8 border border-[#00f0ff]/30 rounded-full animate-pulse" />
                        
                        {/* Master Nuclear Core Image */}
                        <motion.div 
                          className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-[#00f0ff] shadow-[0_0_25px_rgba(0,240,255,0.4)] relative bg-[#040404]"
                          whileHover={{ scale: 1.08 }}
                          transition={{ type: "spring", stiffness: 150 }}
                        >
                          <img 
                            src="/src/assets/images/visual_nuclear_omega_1781101861289.png" 
                            alt="Mode Absolute Intelligence Omega"
                            className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/40 to-transparent pointer-events-none" />
                        </motion.div>

                        {/* Corner Target Markers */}
                        <div className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-cyan-400" />
                        <div className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-[#00f0ff]" />
                        <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-purple-500" />
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-cyan-400" />
                      </div>

                      {/* Subtitle status lines */}
                      <div className="text-center mt-3 font-mono">
                        <div className="text-[11px] font-black text-white uppercase tracking-wider flex items-center justify-center gap-1.5">
                          <Sparkles size={11} className="text-cyan-400 animate-pulse" />
                          AUTONOMIC EVOLUTION ENGINE ONGOING
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1 uppercase max-w-xs mx-auto">
                          Continuous local compiler optimizing city assets, preventing municipal crises ex-post in sandbox bounds.
                        </p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="orbital"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full h-full flex flex-col gap-3 min-h-0"
                    >
                      {/* Top: 60FPS Orbit Projection Canvas */}
                      <div className="relative h-[150px] md:h-[180px] w-full border border-white/5 bg-black/40 rounded-xl overflow-hidden flex items-center justify-center shrink-0">
                        <canvas 
                          ref={canvasRef} 
                          className="absolute inset-0 w-full h-full object-contain pointer-events-none" 
                        />
                        <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/60 border border-cyan-500/30 rounded px-1.5 py-0.5 font-mono text-[10px] text-[#00f0ff] uppercase tracking-wider">
                          <Compass size={10} className="animate-spin-slow" />
                          ORBITAL COORDINATES ACTIVE
                        </div>
                        <div className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] font-mono text-gray-500">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                          SCAN_STABLE
                        </div>
                      </div>

                      {/* Bottom: Recharts Historical Stability Trend (conforms to Quantum Executive rules) */}
                      <div className="flex-1 flex flex-col min-h-[100px] border border-white/5 bg-black/30 rounded-xl p-2.5">
                        <div className="flex justify-between items-center mb-1 font-mono text-[10px]">
                          <span className="font-bold text-purple-400 uppercase tracking-wider">HISTORIC 60-MIN STABILITY TREND</span>
                          <span className="text-[#00f0ff] font-extrabold font-mono">99.88% AVG</span>
                        </div>
                        
                        <div className="flex-1 w-full min-h-0 text-[10px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stabilityHistory} margin={{ top: 2, right: 2, left: -32, bottom: 0 }}>
                              <defs>
                                <linearGradient id="colorStability" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.2}/>
                                  <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <XAxis 
                                dataKey="minute" 
                                tickFormatter={(tick) => `${tick}m`}
                                stroke="rgba(255,255,255,0.2)"
                                tickLine={false}
                                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                              />
                              <YAxis 
                                domain={[95, 100]}
                                stroke="rgba(255,255,255,0.2)"
                                tickLine={false}
                                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }}
                              />
                              <Tooltip
                                contentStyle={{
                                  backgroundColor: "rgba(10,10,12,0.95)",
                                  border: "1px solid rgba(0, 240, 255, 0.2)",
                                  borderRadius: "8px",
                                  fontSize: "10px",
                                  color: "#fff",
                                  fontFamily: "monospace"
                                }}
                              />
                              <Area 
                                type="monotone" 
                                dataKey="stability" 
                                stroke="#00f0ff" 
                                strokeWidth={1}
                                fillOpacity={1} 
                                fill="url(#colorStability)" 
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dynamic Action Area: Autonomous Upgrade Engine stats */}
              <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-2.5 mt-2.5 shrink-0">
                <div className="flex justify-between items-center text-[10px] font-mono text-purple-400 uppercase tracking-wider mb-1">
                  <span>DEPLOYED AI TARGET :</span>
                  <span className="font-bold text-white tracking-normal">{evolutionTarget}</span>
                </div>
                
                {/* Dynamic progress bar */}
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden p-[1px] mb-2">
                  <motion.div 
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-[#00f0ff]"
                    style={{ width: `${evolutionProgress}%` }}
                    transition={{ ease: "easeInOut" }}
                  />
                </div>

                {/* Evolution Toggles */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-gray-500 uppercase">EVOLUTION ENGINE:</span>
                  <button
                    onClick={() => {
                      setIsEvolutionActive(!isEvolutionActive);
                      showHoloToast(`AUTONOMOUS EVOLUTION ${!isEvolutionActive ? "BOOSTED" : "DAMPENED"}`, "info");
                    }}
                    className={`px-2.5 py-1 text-[10.5px] font-mono font-bold rounded-lg border transition-all ${
                      isEvolutionActive 
                        ? "bg-purple-500/15 border-purple-500/40 text-purple-400" 
                        : "bg-white/5 border-white/10 text-gray-400"
                    }`}
                  >
                    {isEvolutionActive ? "ACTIVE_UPGRADING" : "PAUSED"}
                  </button>
                </div>
              </div>

            </Holostage>
          </div>

          {/* PANEL 3: DISASTER BREACH & PREDICTIVE MITIGATION COMMAND (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-4 min-h-[460px]">
            <Holostage allowModes={false} className="flex-1 flex flex-col p-4 overflow-hidden relative">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5 mb-2.5 shrink-0">
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="text-yellow-400" size={14} />
                  <span className="text-[11px] font-black tracking-widest text-white uppercase font-mono">
                    PANEL_03: MITIGATION COMMAND
                  </span>
                </div>
                <span className="text-[10px] font-mono text-yellow-400 bg-yellow-400/5 border border-yellow-400/25 px-1.5 py-0.5 rounded uppercase">
                  CRISIS INTELLIGENCE
                </span>
              </div>

              {/* Inject custom simulated disaster panel */}
              <div className="mb-3">
                <span className="text-[10px] font-mono font-black text-gray-500 uppercase tracking-widest block mb-1.5">
                  SIMULATION CONTROLLER: INJECT MUNICIPAL CRISIS DRILL:
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => handleInjectCustomDisaster("Water Grid Rupture")}
                    className="p-1.5 bg-cyan-500/5 hover:bg-cyan-500/15 border border-cyan-500/20 rounded-xl text-[10.5px] font-bold font-mono tracking-wide text-cyan-400 uppercase transition-all"
                  >
                    AQUEDUCT RIP
                  </button>
                  <button
                    onClick={() => handleInjectCustomDisaster("Quantum Solar Threat")}
                    className="p-1.5 bg-orange-500/5 hover:bg-orange-500/15 border border-orange-500/25 rounded-xl text-[10.5px] font-bold font-mono tracking-wide text-orange-400 uppercase transition-all"
                  >
                    GRID FLUX
                  </button>
                  <button
                    onClick={() => handleInjectCustomDisaster("Tectonic Shock Anomaly")}
                    className="p-1.5 bg-purple-500/5 hover:bg-purple-500/15 border border-purple-500/25 rounded-xl text-[10.5px] font-bold font-mono tracking-wide text-purple-400 uppercase transition-all"
                  >
                    TECTONIC 9
                  </button>
                </div>
              </div>

              {/* LIST OF DETECTED & RESOLVED PREVENTIONS */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 custom-scrollbar min-h-0">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                  ACTIVE MITIGATION FILTERS:
                </span>

                <div className="space-y-2">
                  {activeScenarios.map((scen) => (
                    <div 
                      key={scen.id}
                      onClick={() => {
                        setSelectedScenario(scen);
                      }}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                        selectedScenario?.id === scen.id 
                          ? "bg-white/5 border-cyan-400/50 shadow-[0_0_12px_rgba(0,240,255,0.1)]" 
                          : "bg-black/40 border-white/5 hover:border-white/10"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              scen.status === "PREVENTED" ? "bg-emerald-500" : "bg-amber-500 animate-pulse"
                            }`} />
                            <span className="text-[11px] font-black tracking-normal text-white uppercase">{scen.name}</span>
                          </div>
                          <span className="text-[10px] font-mono text-gray-500 block">
                            Sector: <span className="text-gray-300">{scen.sector}</span> | Cost Efficiency: <span className="text-[#00f0ff]">{scen.costEfficiency}</span>
                          </span>
                        </div>
                        <span className={`text-[10px] font-mono px-1 py-0.5 rounded uppercase font-bold border ${
                          scen.status === "PREVENTED" 
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                            : "bg-amber-500/10 border-amber-500/30 text-amber-500"
                        }`}>
                          {scen.status}
                        </span>
                      </div>

                      {/* Expand details optionally */}
                      {selectedScenario?.id === scen.id && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="mt-2.5 pt-2 border-t border-white/5 font-mono text-[10px] text-gray-400 space-y-1.5"
                        >
                          <div>
                            <span className="text-gray-500 uppercase">Optimal Solution Output:</span> 
                            <p className="text-white font-bold">{scen.solution}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 uppercase font-black">Active Effectives Dispatched:</span> 
                            <p className="text-[#00f0ff] font-bold">{scen.effectives}</p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-gray-500 uppercase">Execution Strategy Flow:</span>
                            {scen.steps.map((st, i) => (
                              <div key={i} className="flex items-center gap-1">
                                <ArrowRight size={8} className="text-cyan-400" />
                                <span className={i === scen.steps.length - 1 ? "text-white" : "text-gray-500"}>{st}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer context */}
              <div className="mt-3 text-[10px] font-mono text-gray-500 uppercase tracking-widest text-center">
                ● 10-YEAR PREDICTIVE BOUND: ZERO SYSTEM INTRUSION SCORES
              </div>
            </Holostage>
          </div>

        </div>

        {/* BOTTOM SECTION: LIVE EVENT STREAM & AUTONOMOUS CHATTER LOG PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-4">
          
          {/* SEC 1: REAL-TIME SECURE LOG STREAM (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col min-h-[280px]">
            <Holostage allowModes={false} className="flex-1 flex flex-col p-4 overflow-hidden relative">
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2 shrink-0">
                <div className="flex items-center gap-1.5">
                  <FileCode className="text-[#00f0ff]" size={14} />
                  <span className="text-[11px] font-black tracking-widest text-[#00f0ff] uppercase font-mono">
                    EVENT_STREAM: CYBERNETIC MESH FLOW
                  </span>
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase">SECURE OUT</span>
              </div>

              {/* Live cyber logs stream */}
              <div className="flex-1 overflow-hidden pr-1 font-mono text-[11px] leading-relaxed">
                <LiveSystemLogs />
              </div>
            </Holostage>
          </div>

          {/* SEC 2: AUTONOMOUS DEVELOPMENT & EVOLUTION LIVE CHAT FEED (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col min-h-[280px]">
            <Holostage allowModes={false} className="flex-1 flex flex-col p-4 overflow-hidden relative">
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2 shrink-0">
                <div className="flex items-center gap-1.5">
                  <Bot className="text-purple-400 animate-pulse" size={14} />
                  <span className="text-[11px] font-black tracking-widest text-purple-400 uppercase font-mono">
                    PROACTIVE AUTONOMOUS AI CONSTRUCTOR ACTION LOGS
                  </span>
                </div>
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest">
                  SELF-DEVELOPMENT FEED
                </span>
              </div>

              {/* Show rotating list of proactive upgrade notifications */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-1.5 font-mono text-[11px] custom-scrollbar text-gray-400">
                {isSimulatingCustom && (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-2 border border-yellow-500/30 bg-yellow-500/10 rounded-xl text-yellow-400 mb-2 shrink-0 animate-pulse"
                  >
                    <span className="font-extrabold block uppercase text-[10px] tracking-wider mb-0.5">※ CURRENT INTERCEPTIVE ACTION:</span>
                    {currentProcessingStep}
                  </motion.div>
                )}

                {evolutionLog.map((log, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-between items-start gap-3 p-1.5 rounded bg-white/[0.01] hover:bg-white/[0.03] border border-transparent hover:border-white/5"
                  >
                    <div className="flex items-start gap-2 max-w-[85%]">
                      <span className="text-[10px] font-bold text-cyan-400 mt-0.5">▶</span>
                      <span className="leading-relaxed ">{log}</span>
                    </div>
                    <span className="text-[10px] text-gray-600 block shrink-0">
                      {14 + index}s ago
                    </span>
                  </motion.div>
                ))}
              </div>
            </Holostage>
          </div>

        </div>

      </div>

      {/* FOOTER STATUS STRIP: Adapts beautiful alignment */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-mono text-gray-500 uppercase border-t border-white/5 pt-3 mt-1 shrink-0 z-10 w-full">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse inline-block" />
            SECURE L9 ENCRYPTED INTERFACE
          </span>
          <span className="hidden md:inline">|</span>
          <span>AUTONOMOUS WORKSPACE SANDBOX MODE</span>
          <span className="hidden md:inline">|</span>
          <span>SIGNAL_CONVERGENCE: <span className="text-[#00f0ff] font-bold">100% REALTIME</span></span>
        </div>
        <div className="text-gray-600 text-center md:text-right font-black">
          NEXUS OMEGA COGNITIVE MATRIX CORE v4.2.0X • 10-YEARS OUTPACE PRE-WARNED
        </div>
      </div>
    </div>
  );
}
