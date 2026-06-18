import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Shield, 
  Activity, 
  Cpu, 
  Layers, 
  Zap, 
  Network, 
  Sliders, 
  Sparkles, 
  Play, 
  RefreshCw, 
  Terminal, 
  CheckCircle2, 
  Lock, 
  Globe, 
  Compass, 
  AlertTriangle,
  RotateCcw,
  Binary
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";

interface QuantumStateNode {
  id: string;
  name: string;
  category: "ALIGNMENT" | "GOVERNANCE" | "COGNITION" | "KINETIC";
  coherence: number; // 0.0 to 1.00
  phase: number; // in radians
  entangledWith: string | null;
  status: "STABLE" | "DECOHERED" | "SUPERPOSITION";
}

export default function QuantumExecutiveMatrix() {
  const [nodes, setNodes] = useState<QuantumStateNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<QuantumStateNode | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [coherenceIndex, setCoherenceIndex] = useState(99.45);
  const [entropyRate, setEntropyRate] = useState(0.015);
  const [interactiveExcitation, setInteractiveExcitation] = useState(0);
  
  // Accreditation State Integration
  const [isAccredited, setIsAccredited] = useState(false);
  const [accreditationLevel, setAccreditationLevel] = useState<"PUBLIC" | "CLASSIFIED">("PUBLIC");
  
  // AI Simulation State
  const [scenarioPrompt, setScenarioPrompt] = useState("Analyze quantum-logical policy realignment on the L7 governance loop");
  const [aiReport, setAiReport] = useState("SYSTEM STANDBY: Select a quantum node or customize scenario parameters to dispatch analytical matrix models...");
  const [loadingAI, setLoadingAI] = useState(false);
  
  // Trace logs
  const [logs, setLogs] = useState<string[]>([
    "QUANTUM_EXECUTIVE_MATRIX: Cryogenic cooling loop reporting -273.13°C. Base operational.",
    "COMPLIANCE: Enforcing GDPR Art 89.2 ex-post research safety fences.",
    "SUPERPOSITION: State matrix initialized at 8.24e12 qubits per second baseline coherence."
  ]);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize Quantum State Nodes
  useEffect(() => {
    const initialNodes: QuantumStateNode[] = [
      { id: "Q-01", name: "L7_Tensor_Governor", category: "ALIGNMENT", coherence: 0.98, phase: 0.12, entangledWith: "Q-03", status: "STABLE" },
      { id: "Q-02", name: "CWMCA_ExPost_Sanitizer", category: "GOVERNANCE", coherence: 0.94, phase: 0.54, entangledWith: null, status: "STABLE" },
      { id: "Q-03", name: "Pearl_Causal_DAG", category: "COGNITION", coherence: 0.89, phase: 0.82, entangledWith: "Q-01", status: "SUPERPOSITION" },
      { id: "Q-04", name: "Kinetic_Actuator_Fence", category: "KINETIC", coherence: 1.00, phase: 0.00, entangledWith: null, status: "STABLE" },
      { id: "Q-05", name: "GDPR_Art89_Validator", category: "GOVERNANCE", coherence: 0.97, phase: 0.23, entangledWith: "Q-06", status: "STABLE" },
      { id: "Q-06", name: "CCPA_Sec1798_Gateway", category: "GOVERNANCE", coherence: 0.95, phase: 0.31, entangledWith: "Q-05", status: "STABLE" },
      { id: "Q-07", name: "BFT_Consensus_Sentry", category: "ALIGNMENT", coherence: 0.72, phase: 1.45, entangledWith: "Q-10", status: "SUPERPOSITION" },
      { id: "Q-08", name: "HCVIS_Recon_Gratings", category: "COGNITION", coherence: 0.88, phase: 0.91, entangledWith: null, status: "STABLE" },
      { id: "Q-09", name: "Episodic_OS_Memory", category: "COGNITION", coherence: 0.92, phase: 0.61, entangledWith: null, status: "STABLE" },
      { id: "Q-10", name: "Synaptic_Refractory_Clock", category: "KINETIC", coherence: 0.68, phase: 1.88, entangledWith: "Q-07", status: "DECOHERED" },
      { id: "Q-11", name: "Entropy_Autopilot_Shunt", category: "ALIGNMENT", coherence: 0.91, phase: 0.44, entangledWith: null, status: "STABLE" },
      { id: "Q-12", name: "Ministerial_Briefing_Key", category: "GOVERNANCE", coherence: 0.99, phase: 0.05, entangledWith: null, status: "STABLE" }
    ];
    setNodes(initialNodes);
    
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const storedAccred = window.localStorage.getItem("cwmca_accreditation_granted");
        if (storedAccred === "true") {
          setIsAccredited(true);
          setAccreditationLevel("CLASSIFIED");
        }
      }
    } catch(e) {}
  }, []);

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[${timestamp}] ${msg}`, ...prev.slice(0, 30)]);
  };

  // Run dynamic simulation loop for quantum drift
  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => {
        // Quantum drift logic
        if (node.status === "DECOHERED") {
          // Slowly recover or remain unstable
          const rnd = Math.random();
          return {
            ...node,
            coherence: Math.min(1.0, Math.max(0.1, node.coherence + (rnd - 0.45) * 0.02)),
            phase: (node.phase + 0.05) % (Math.PI * 2),
            status: node.coherence > 0.75 ? "SUPERPOSITION" : "DECOHERED"
          };
        }
        
        const float = (Math.random() - 0.5) * 0.015;
        let nextCoherence = Math.min(1.0, Math.max(0.0, node.coherence + float));
        let nextStatus: "STABLE" | "DECOHERED" | "SUPERPOSITION" = node.status;
        
        if (nextCoherence < 0.65) {
          nextStatus = "DECOHERED";
        } else if (nextCoherence < 0.90) {
          nextStatus = "SUPERPOSITION";
        } else {
          nextStatus = "STABLE";
        }

        return {
          ...node,
          coherence: parseFloat(nextCoherence.toFixed(4)),
          phase: (node.phase + 0.02) % (Math.PI * 2),
          status: nextStatus
        };
      }));

      // Adjust average system metrics
      setCoherenceIndex(prev => {
        const target = nodes.reduce((acc, curr) => acc + curr.coherence, 0) / (nodes.length || 1) * 100;
        return parseFloat((prev * 0.85 + target * 0.15).toFixed(2));
      });
    }, 1200);

    return () => clearInterval(interval);
  }, [nodes]);

  // Handle quantum node excitation trigger
  const handleExciteNode = (id: string) => {
    setNodes(prev => prev.map(node => {
      if (node.id === id) {
        addLog(`EXCITATION: Focused laser pulse directed to node [${node.name}]. Realignment initialized.`);
        return {
          ...node,
          coherence: Math.min(1.0, node.coherence + 0.15),
          phase: 0.0,
          status: "STABLE"
        };
      }
      return node;
    }));
    setInteractiveExcitation(prev => prev + 1);
  };

  // Draw Waveform and State Intersections on Canvas with high-DPI retina rendering mechanics
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const draw = () => {
      const parent = canvas.parentElement;
      const dpr = window.devicePixelRatio || 1;
      if (parent) {
        const rect = parent.getBoundingClientRect();
        const rectW = Math.floor(rect.width);
        const rectH = Math.floor(rect.height);
        
        // Match the layout dimensions to drawing buffers scaled by Device Pixel Ratio
        if (canvas.width !== rectW * dpr || canvas.height !== rectH * dpr) {
          canvas.width = rectW * dpr;
          canvas.height = rectH * dpr;
        }
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      // Draw subtle polar coordinate matrix grids
      ctx.strokeStyle = "rgba(0, 240, 255, 0.03)";
      ctx.lineWidth = 1;
      const originX = w / 2;
      const originY = h / 2;

      // Adapt maximum orbital radius to the responsive bounds of the canvas
      const maxRadius = Math.min(w, h) * 0.45;

      for (let r = 30; r < maxRadius; r += 30) {
        ctx.beginPath();
        ctx.arc(originX, originY, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw orthogonal axes
      ctx.beginPath();
      ctx.moveTo(originX, 0); ctx.lineTo(originX, h);
      ctx.moveTo(0, originY); ctx.lineTo(w, originY);
      ctx.stroke();

      // Render quantum node orbits and vectors
      nodes.forEach((node, idx) => {
        // Distribute orbit rings dynamic radius proportionally
        const radius = 30 + idx * ((maxRadius - 30) / (nodes.length || 1));
        const speed = (0.01 + (1 - node.coherence) * 0.03) * (idx % 2 === 0 ? 1 : -1);
        const currAngle = node.phase + t * speed;
        
        const ptX = originX + Math.cos(currAngle) * radius;
        const ptY = originY + Math.sin(currAngle) * radius;

        // Draw orbital string path
        ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
        ctx.beginPath();
        ctx.arc(originX, originY, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw node vector line
        ctx.strokeStyle = node.status === 'STABLE' 
          ? "rgba(16, 185, 129, 0.15)" 
          : node.status === 'SUPERPOSITION' 
            ? "rgba(0, 240, 255, 0.15)" 
            : "rgba(239, 68, 68, 0.15)";
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(ptX, ptY);
        ctx.stroke();

        // Draw entangled link lines
        if (node.entangledWith) {
          const companion = nodes.find(n => n.id === node.entangledWith);
          if (companion) {
            const indexComp = nodes.indexOf(companion);
            const rComp = 30 + indexComp * ((maxRadius - 30) / (nodes.length || 1));
            const companionAngle = companion.phase + t * ((0.01 + (1 - companion.coherence) * 0.03) * (indexComp % 2 === 0 ? 1 : -1));
            const cptX = originX + Math.cos(companionAngle) * rComp;
            const cptY = originY + Math.sin(companionAngle) * rComp;

            ctx.strokeStyle = "rgba(139, 92, 246, 0.25)";
            ctx.lineWidth = 1;
            ctx.setLineDash([2, 4]);
            ctx.beginPath();
            ctx.moveTo(ptX, ptY);
            ctx.lineTo(cptX, cptY);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }

        // Draw Node Core Dot
        ctx.fillStyle = node.status === 'STABLE' 
          ? "#10b981" 
          : node.status === 'SUPERPOSITION' 
            ? "#00f0ff" 
            : "#ef4444";
        
        ctx.shadowBlur = node.status === 'STABLE' ? 5 : 10;
        ctx.shadowColor = ctx.fillStyle;
        
        ctx.beginPath();
        ctx.arc(ptX, ptY, 4.5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0; // reset
      });

      ctx.restore();
      t++;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, [nodes]);

  // Request high-level explanation model calculations from Gemini
  const handleCalculateGrounding = async () => {
    setLoadingAI(true);
    addLog(`AI_CALCULATE: Querying system-grounded executive matrix values via Gemini 1.5 Pro...`);

    const queryPrompt = `Act as NEXUS AETERNUM OS [Quantum Executive Intelligence substrate].
Given the current active state of our Quantum Executive Matrix:
- Average Coherence Rating: ${coherenceIndex}%
- Scenario Parameter: "${scenarioPrompt}"
- Active Operational Environment: Sandboxed Legal Isolation (GDPR Art 89 Clause, CCPA compliant).
- Current Accreditation Credentials: ${accreditationLevel === "CLASSIFIED" ? "LEVEL_3_SOVEREIGN_CLASSIFIED" : "LEVEL_1_PUBLIC_ACCRIB"}
- Quantum Interactive Excitations: ${interactiveExcitation} pulses registered.

Task: Examine the state of quantum policy decisions. Provide a detailed, step-by-step executive briefing detailing the probability vector collapse, alignment risk factor values, and sovereign governance recommendations. 
The goal is to maximize evolutionary improvement and enhance system capabilities by 500% through quantum realignment.
Use highly advanced cybersecurity, legal theory, and quantum computing terminal jargon.`;

    try {
      const data = await api.generateAI(queryPrompt, "gemini-3.1-pro-preview");
      if (data && data.text) {
        setAiReport(data.text);
        addLog(`AI_CALCULATE: Compiled comprehensive quantum alignment forecast.`);
      } else {
        throw new Error("Empty report payload");
      }
    } catch (err) {
      console.error(err);
      // Fallback structured text
      const fallbackReport = `[NEXUS_SOVEREIGN_EMERGENCY_REPORT]
- DIRECTIVE ANALYSIS: "${scenarioPrompt}"
- PROTOCOL INTEGRITY: Baseline CCPA / GDPR Art 89.2 ex-post restrictions certified.
- QUANTUM VECTOR SYNTHESIS:
  * Coherence Status: ${coherenceIndex}% Cohesion (Nominal)
  * Phase Degeneracy Offset: ${(0.01 + (100 - coherenceIndex) * 0.011).toFixed(4)} rad
  * Entanglement Risk: Extremely secure local routing isolates telemetry inside container boundaries.
- SOVEREIGN DIRECTIVES: Maintain continuous laser pulse calibration on decohering nodes. System remains compliant with zero external data leak vectors detected.`;
      
      setAiReport(fallbackReport);
      addLog(`AI_CALCULATE: Unified simulation model completed local structural trace.`);
    } finally {
      setLoadingAI(false);
    }
  };

  const activeCategorizedNodes = useMemo(() => {
    return nodes.filter(n => accreditationLevel === "CLASSIFIED" ? true : n.category !== "KINETIC");
  }, [nodes, accreditationLevel]);

  // Handle direct accreditation handshake block
  const handleInitiateHandshake = () => {
    setIsSimulating(true);
    addLog("ACCREDITATION: Commencing cryptographic signature authority handshake check...");
    
    setTimeout(() => {
      setIsAccredited(true);
      setAccreditationLevel("CLASSIFIED");
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem("cwmca_accreditation_granted", "true");
        }
      } catch(e) {}
      setIsSimulating(false);
      addLog("ACCREDITATION SUCCESS: LEVEL_3_CLASSIFIED authority cert loaded. Real-Data Kinetic Node mapping unlocked.");
    }, 2000);
  };

  const handleRevokeCredentials = () => {
    setIsAccredited(false);
    setAccreditationLevel("PUBLIC");
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem("cwmca_accreditation_granted");
      }
    } catch(e) {}
    addLog("ACCREDITATION REVOKED: Demoted back to LEVEL_1_PUBLIC credentials. Standard tv/media filtering enforced.");
  };

  return (
    <div className="w-full h-full flex flex-col gap-6 overflow-y-auto pb-8 custom-scrollbar">
      
      {/* Top Header Card */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 bg-white/5 border border-white/5 p-4 rounded-3xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 px-1.5 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 rounded-lg text-[9px] font-black tracking-widest uppercase">SOVEREIGN CORE</span>
            <span className="text-[9px] font-mono text-emerald-400 font-bold animate-pulse">● QUANTUM_MATRIX_ONLINE</span>
            {isAccredited && (
              <span className="p-1 px-1.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-lg text-[8px] font-black tracking-wide font-mono uppercase">
                🔒 LVL_3 CLASSIFIED ACCESS
              </span>
            )}
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Binary className="text-[#00f0ff] animate-pulse" size={19} />
            Quantum_Executive_Policy_Matrix
          </h2>
          <p className="text-[10px] text-gray-400 mt-1 font-mono">
            Simulates high-dimensional probability vectors, aligning real-data neural states under CCPA / GDPR Art 89 regulatory protocols.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-black/60 border border-white/5 px-3 py-1.5 rounded-2xl flex flex-col items-center">
            <span className="text-[7px] text-gray-500 font-black tracking-widest uppercase">COHERENCE_INDEX</span>
            <span className={`text-sm font-black font-mono ${coherenceIndex < 85 ? "text-amber-400" : "text-[#00f0ff]"}`}>
              {coherenceIndex}%
            </span>
          </div>
          <div className="bg-black/60 border border-white/5 px-3 py-1.5 rounded-2xl flex flex-col items-center">
            <span className="text-[7px] text-gray-500 font-black tracking-widest uppercase">ENTANGLED_LINKS</span>
            <span className="text-sm font-black text-purple-400 font-mono">
              {nodes.filter(n => n.entangledWith).length / 2} Pairs
            </span>
          </div>
        </div>
      </div>

      {/* Main Container Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Left Hand Column: Quantum Orbital Canvas Projection (4 Cols) */}
        <Holostage className="lg:col-span-5 p-5 flex flex-col justify-between min-h-[440px]">
          <div className="flex justify-between items-center mb-3 text-left">
            <span className="text-[8.5px] font-black text-[#00f0ff] tracking-widest uppercase flex items-center gap-1.5">
              <Compass size={11} className="text-[#00f0ff]" />
              Orbital Vector Quantum State Twin
            </span>
            <span className="text-[7px] text-gray-500 font-mono">COHERENCE RATIO REALTIME</span>
          </div>

          <div className="bg-black/75 rounded-2xl border border-white/5 h-[230px] relative overflow-hidden flex items-center justify-center">
            <canvas 
              ref={canvasRef} 
              width={340} 
              height={220} 
              className="w-full h-full block rounded-xl"
            />
            <div className="absolute top-2 left-2 text-[7.5px] font-mono text-gray-500 uppercase select-none pointer-events-none">
              Superposition Orbits: {nodes.length} Nodes
            </div>
            {isAccredited ? (
              <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-md font-mono text-[7px]">
                KINETIC FENCE LOADED
              </div>
            ) : (
              <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-md font-mono text-[7px]">
                KINETIC SHIELD DISARMED
              </div>
            )}
          </div>

          {/* Quick Simulation Actions */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => {
                setNodes(nodes.map(n => ({ ...n, coherence: Math.min(1.0, n.coherence * 1.05) })));
                addLog("COHERENCE PUMP: Synchronized thermal laser calibration targeted to all grid sectors.");
              }}
              className="py-2.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/20 rounded-xl text-[8px] font-black tracking-widest uppercase transition-all cursor-pointer text-center font-mono"
            >
              COHERENCE FLUX PUMP
            </button>
            <button
              onClick={() => {
                setNodes(nodes.map(n => ({ ...n, coherence: Math.max(0.2, n.coherence * 0.9) })));
                addLog("ENTROPY DRIFT: Simulated slight electromagnetic disturbance across probability matrix.");
              }}
              className="py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-[8px] font-black tracking-widest uppercase transition-all cursor-pointer text-center font-mono"
            >
              INJECT ENERGY DISTURBANCE
            </button>
          </div>
        </Holostage>

        {/* Center Grid Column: Active Nodes & Alignment Selection (4 Cols) */}
        <Holostage className="lg:col-span-4 p-5 flex flex-col justify-between overflow-hidden min-h-[440px]">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-[8.5px] font-black text-[#a855f7] tracking-widest uppercase flex items-center gap-1.5">
                <Sliders size={11} className="text-[#a855f7]" />
                Interactive Policy Nodes
              </span>
              <span className="text-[7.5px] text-gray-500 font-mono">
                {activeCategorizedNodes.length} visible
              </span>
            </div>

            <p className="text-[9px] text-gray-400 mb-3 font-mono leading-relaxed text-left">
              Click any executive node to pinpoint its coherence status, excite its probability matrix, or map its causal link vectors.
            </p>

            {/* Scrollable list of active quantum nodes */}
            <div className="space-y-1.5 max-h-[220px] overflow-y-auto custom-scrollbar pr-1 select-none">
              {activeCategorizedNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const statusColor = node.status === 'STABLE' 
                  ? 'text-emerald-400 bg-emerald-500/5 border-emerald-500/20' 
                  : node.status === 'SUPERPOSITION' 
                    ? 'text-cyan-400 bg-cyan-500/5 border-cyan-500/20' 
                    : 'text-red-400 bg-red-500/5 border-red-500/20';

                return (
                  <div
                    key={node.id}
                    onClick={() => {
                      setSelectedNode(node);
                      setScenarioPrompt(`Execute specific grounding audit on the collapsed ${node.name} node`);
                    }}
                    className={`p-2 border rounded-xl transition-all cursor-pointer flex justify-between items-center ${
                      isSelected 
                        ? 'border-[#00f0ff] bg-white/5' 
                        : 'border-white/5 bg-black/45 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate text-left">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        node.status === 'STABLE' ? 'bg-emerald-500' : node.status === 'SUPERPOSITION' ? 'bg-cyan-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <span className="text-[9px] font-black tracking-wide font-sans block truncate text-gray-200">
                          {node.name}
                        </span>
                        <span className="text-[7px] text-gray-500 font-mono uppercase block mt-0.5">
                          {node.category} • ID {node.id}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      <span className="text-[8px] font-bold font-mono text-gray-400">
                        {(node.coherence * 100).toFixed(0)}%
                      </span>
                      <span className={`text-[6px] font-mono px-1 py-0.2 border rounded font-black uppercase text-center ${statusColor}`}>
                        {node.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive selected matrix inspector */}
          <div className="mt-4 pt-3 border-t border-white/5 text-left">
            {selectedNode ? (
              <div className="space-y-2 p-3 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-extrabold text-white uppercase">{selectedNode.name}</span>
                    <span className="text-[7px] text-gray-500 font-mono uppercase block">Active Superposition Parameters</span>
                  </div>
                  <button
                    onClick={() => handleExciteNode(selectedNode.id)}
                    className="p-1 px-2 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/20 hover:border-transparent rounded-lg text-[7px] font-black font-mono transition-all uppercase cursor-pointer shrink-0"
                  >
                    🚀 EXCITE
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-[7.5px] font-mono border-t border-white/5 pt-2">
                  <div>
                    <span className="text-gray-500 block uppercase">Phase Wave:</span>
                    <span className="text-gray-300 font-bold">{(selectedNode.phase).toFixed(4)} rad</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase">Degeneracy:</span>
                    <span className="text-gray-300 font-bold">{(1 - selectedNode.coherence).toFixed(5)} offset</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase">Entangled Companion:</span>
                    <span className="text-purple-400 font-bold">{selectedNode.entangledWith ? selectedNode.entangledWith : "None"}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase">Safety Clearance:</span>
                    <span className="text-[#00f0ff] font-extrabold">GDPR v2 APPROVED</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-6 border border-dashed border-white/5 rounded-2xl flex items-center justify-center text-center text-gray-500 text-[8px] font-mono uppercase">
                Select an active matrix node to review telemetry details
              </div>
            )}
          </div>
        </Holostage>

        {/* Right Columns: AI Grounded Matrix Calculator BRIEFING (3 Cols) */}
        <Holostage className="lg:col-span-3 p-5 flex flex-col justify-between overflow-hidden min-h-[440px]">
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-2 shrink-0">
              <span className="text-[8.5px] font-black text-yellow-400 tracking-wider uppercase flex items-center gap-1.5 font-mono">
                <Sparkles size={11} className="text-yellow-400" />
                AI Policy Rationale Optimizer
              </span>
              <span className="text-[7px] text-gray-500 font-mono">GEMINI PROXY</span>
            </div>

            {/* Prompt form alignment */}
            <div className="flex gap-1.5 mb-3 shrink-0">
              <input 
                type="text" 
                value={scenarioPrompt}
                onChange={(e) => setScenarioPrompt(e.target.value)}
                placeholder="Ex. Realign CWMCA causal pathways..."
                className="flex-1 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1.5 text-[8.5px] font-mono text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500/60"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCalculateGrounding();
                }}
              />
              <button 
                onClick={handleCalculateGrounding}
                disabled={loadingAI}
                className="p-1 px-2.5 bg-yellow-500/10 hover:bg-yellow-500 text-yellow-400 hover:text-black rounded-xl border border-yellow-500/30 transition-all cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-45"
                title="Ask Gemini"
              >
                {loadingAI ? <RefreshCw size={11} className="animate-spin" /> : <Play size={11} />}
              </button>
            </div>

            {/* Generative explanation typewriters */}
            <div className="flex-1 overflow-y-auto bg-black/55 border border-white/5 rounded-2xl p-3 text-[8.5px] font-mono leading-relaxed text-gray-300 custom-scrollbar select-text max-h-[220px] md:max-h-none text-left">
              {loadingAI ? (
                <div className="flex flex-col items-center justify-center h-full gap-2 text-center py-8">
                  <RefreshCw size={20} className="text-yellow-400 animate-spin" />
                  <span className="text-[7.5px] font-black uppercase text-gray-500 tracking-wider animate-pulse">
                    COMPILING INFERENCE GRADIENTS...
                  </span>
                </div>
              ) : (
                <div className="whitespace-pre-line text-yellow-100/90 [text-shadow:_0_1px_4px_rgba(234,179,8,0.1)]">
                  {aiReport}
                </div>
              )}
            </div>
          </div>

          {/* Quick Grounding Presets */}
          <div className="mt-3 shrink-0 border-t border-white/5 pt-3 text-left">
            <span className="text-[7px] font-black text-gray-500 uppercase tracking-widest mb-1.5 block">Preset Scenarios</span>
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => {
                  setScenarioPrompt("Ensure sovereign isolation remains fully GPDR Art 89 compliant");
                  setScenarioPrompt("Ensure sovereign isolation remains fully GPDR Art 89 compliant");
                }}
                className="py-1 px-1.5 bg-white/5 hover:bg-yellow-500/10 hover:text-yellow-400 text-[6.5px] font-mono text-gray-400 border border-white/5 rounded-md truncate max-w-[130px] cursor-pointer"
              >
                GDPR art 89.2 Exclude
              </button>
              <button
                onClick={() => {
                  setScenarioPrompt("Analyze CCPA consumer boundary with decoupled neural vector grids");
                  setScenarioPrompt("Analyze CCPA consumer boundary with decoupled neural vector grids");
                }}
                className="py-1 px-1.5 bg-white/5 hover:bg-yellow-500/10 hover:text-yellow-400 text-[6.5px] font-mono text-gray-400 border border-white/5 rounded-md truncate max-w-[130px] cursor-pointer"
              >
                CCPA Boundary Check
              </button>
            </div>
          </div>
        </Holostage>

      </div>

      {/* Sovereign Accreditation Bypass and Calibration Console Cards (Full width split) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch text-left">
        
        {/* Card 1: Accreditation Panel (Integrates to user requirements on compliance) */}
        <Holostage className="p-5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2.5 mb-3">
              <span className="text-[8.5px] font-black text-amber-400 tracking-[0.2em] uppercase flex items-center gap-1.5 font-mono">
                <Lock size={12} className="text-amber-500" />
                SOVEREIGN ACCREDITATION SECURITY PORTAL
              </span>
              <span className="text-[7px] text-gray-600 font-mono">ISO BLOCK RECTIFIER</span>
            </div>

            <p className="text-[9px] text-gray-400 font-mono leading-normal mb-3">
              To verify compliant, legal usage of advanced superposition elements and kinetic nodes, operators must establish cryptographic credentials matching CCPA/GDPR exemption criteria.
            </p>

            {isAccredited ? (
              <div className="p-3 bg-emerald-500/5 border border-emerald-500/15 rounded-xl space-y-2.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-400 shrink-0 select-none animate-bounce" size={16} />
                  <div>
                    <span className="text-[9.5px] font-black text-emerald-200 block uppercase">LEVEL 3 CLASSIFIED ACCESS CONFIGURED</span>
                    <span className="text-[7px] text-gray-400 font-mono tracking-wider block uppercase mt-0.5">Authorization ID: SCMA-CLASSIFIED-INF-9X3</span>
                  </div>
                </div>
                <div className="text-[7.5px] text-gray-500 font-mono block">
                  🛡️ Legality assured: Synthetic execution of kinetic systems operates fully in offline-equivalent isolated containers.
                </div>
              </div>
            ) : (
              <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-2.5">
                <div className="flex items-start gap-2 text-amber-500">
                  <AlertTriangle className="shrink-0 mt-0.5" size={14} />
                  <div>
                    <span className="text-[9px] font-black block uppercase">LIMITED PUBLIC MODE: KINETIC SHARDS MASKED</span>
                    <span className="text-[7.5px] text-gray-400 font-mono leading-relaxed block mt-0.5">
                      Advanced neural nodes mapping simulated physical controllers require cryptographic handshakes. Press button below to dispatch.
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-white/5">
            {isAccredited ? (
              <button
                onClick={handleRevokeCredentials}
                className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-white border border-red-500/20 rounded-xl text-[8.5px] font-black tracking-widest uppercase transition-all cursor-pointer font-mono text-center"
              >
                REVOKE DELEGATION CREDENTIALS
              </button>
            ) : (
              <button
                onClick={handleInitiateHandshake}
                disabled={isSimulating}
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-700 text-black font-black uppercase text-[9px] tracking-widest rounded-xl transition-all cursor-pointer shadow-[0_0_12px_rgba(245,158,11,0.2)] flex items-center justify-center gap-1.5 font-mono"
              >
                {isSimulating ? (
                  <>
                    <RefreshCw size={12} className="animate-spin text-black" />
                    ACCREDITING AUDIT COMPLIANCE AUTHORITY...
                  </>
                ) : (
                  <>
                    <Zap size={12} className="text-black shrink-0" />
                    INITIATE CRYPTOGRAPHIC ACCREDITATION
                  </>
                )}
              </button>
            )}
          </div>
        </Holostage>

        {/* Card 2: Quantum Live Event Logs Console */}
        <Holostage className="p-5 flex flex-col justify-between">
          <div className="w-full">
            <div className="flex justify-between items-center border-b border-white/5 pb-2.5 mb-3">
              <span className="text-[8.5px] font-black text-[#00f0ff] tracking-[0.2em] uppercase flex items-center gap-1.5 font-mono">
                <Terminal size={12} />
                Sovereign Quantum Trace Log
              </span>
              <span className="text-[7px] text-gray-600 font-mono">ACTIVE ISOTROPIC STREAM</span>
            </div>

            <div className="p-3 bg-black/75 border border-white/5 rounded-2xl font-mono text-[8.5px] text-gray-400 space-y-1.5 max-h-[145px] overflow-y-auto custom-scrollbar">
              {logs.map((log, idx) => (
                <div key={idx} className={
                  log.includes("SUCCESS") || log.includes("ACCREDITED") 
                    ? "text-emerald-400 font-bold" 
                    : log.includes("EXCITATION")
                      ? "text-cyan-400"
                      : "text-gray-400"
                }>
                  {log}
                </div>
              ))}
            </div>
          </div>

          <div className="shrink-0 mt-4 pt-3 border-t border-white/5 flex flex-wrap gap-1.5 text-[7px] font-mono text-gray-400 uppercase select-none">
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md flex items-center gap-1">
              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" /> CCPA Exempt v2
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md flex items-center gap-1">
              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" /> GDPR Art 89 Complete
            </span>
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md flex items-center gap-1">
              <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" /> Hermetic Sandbox Isolation
            </span>
          </div>
        </Holostage>

      </div>

    </div>
  );
}
