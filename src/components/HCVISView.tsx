import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Radio, Play, Pause, RefreshCw, ZoomIn, Eye, Activity, Shield, AlertTriangle, 
  Layers, Terminal, GitBranch, Cpu, HelpCircle, ArrowRight, Zap, Target, Search, CheckCircle, Info, Settings
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts";

// ==========================================
// 1. CORE TYPES & INTERFACES
// ==========================================
export interface StreamItem {
  id: string;
  name: string;
  value: number;       // 0 to 1 representing signal intensity
  importance: number;  // 0 to 1 representing global system risk
  nodeType: "IoT" | "API" | "Database" | "UserEvent";
  timestamp: string;
  payloadSize: number; // kb
}

export interface Anomaly {
  type: string;
  nodeId: string;
  nodeName: string;
  severity: number;
  value: number;
}

export interface FutureScenario {
  future: string;
  probability: number;
  impact: number;
  description: string;
}

export interface VisualizationFrame {
  nodes: StreamItem[];
  alerts: Anomaly[];
  future_paths: FutureScenario[];
  activeAttentionKey: string;
}

// ==========================================
// 2. HOLO-COGNITIVE ALGORITHMIC CLASSES
// ==========================================

// Agent spécialisé d'analyse
class CognitiveAgent {
  analyze(data: StreamItem[]): { patterns: string[]; confidence: number } {
    let patterns: string[] = [];
    const avgValue = data.reduce((acc, curr) => acc + curr.value, 0) / (data.length || 1);
    
    if (avgValue > 0.7) {
      patterns.push("Surcharge globale du flux d'intensité");
    }
    
    const dbNodesCount = data.filter(n => n.nodeType === "Database").length;
    if (dbNodesCount > 3) {
      patterns.push("Concentration anormale d'accès de base de données");
    }

    const iotHighCount = data.filter(n => n.nodeType === "IoT" && n.value > 0.8).length;
    if (iotHighCount > 1) {
      patterns.push("Activités erratiques captées sur les noeuds périphériques");
    }

    return {
      patterns,
      confidence: Math.min(0.99, 0.4 + (data.length * 0.05) + (avgValue * 0.2))
    };
  }
}

// Anomaly Engine (ombres cognitives)
class AnomalyEngine {
  detect(stream: StreamItem[], threshold: number = 0.85): Anomaly[] {
    const anomalies: Anomaly[] = [];
    for (const d of stream) {
      if (d.value > threshold) {
        anomalies.push({
          type: "high_variance",
          nodeId: d.id,
          nodeName: d.name,
          severity: parseFloat((d.value * 0.95).toFixed(2)),
          value: d.value
        });
      }
    }
    return anomalies;
  }
}

// Predictive Scenario Engine
class ScenarioEngine {
  simulate(state: StreamItem[]): FutureScenario[] {
    const scenarios: FutureScenario[] = [];
    const scTitles = [
      "Saturation Cascade",
      "Nominal Synergy",
      "Quantum Drift",
      "Dynamic Recalibration",
      "Thermal Lock"
    ];
    
    const scDesc = [
      "Risque d'échauffement suite à une augmentation globale de la connectivité réseau.",
      "Stabilisation progressive et convergence optimale des flux sémantiques.",
      "Micro-décalages d'ordre quantique induisant un ralentissement de l'indexation vectorielle.",
      "Autocorrection efficace par ré-allocation de mémoire cache tampon.",
      "Surcharge d'un équipement annexe forçant l'arrêt temporaire du VLAN."
    ];

    const baseVal = state.reduce((acc, curr) => acc + curr.value, 0) / (state.length || 1);

    for (let i = 0; i < 5; i++) {
      // Modulate probability/impact slightly based on data stream
      const prob = Math.min(0.98, Math.max(0.05, (i === 1 ? 0.9 - baseVal * 0.4 : 0.2 + Math.random() * 0.5)));
      const imp = Math.min(0.99, Math.max(0.02, (i === 0 ? baseVal * 1.1 : Math.random())));
      
      scenarios.push({
        future: scTitles[i],
        probability: parseFloat(prob.toFixed(3)),
        impact: parseFloat(imp.toFixed(3)),
        description: scDesc[i]
      });
    }

    // sort by probability descending as requested
    return scenarios.sort((a, b) => b.probability - a.probability);
  }
}

// Semantic Map/Graph memory (multi-level data)
class SemanticGraph {
  public nodes: Record<string, StreamItem> = {};

  add(key: string, value: StreamItem) {
    this.nodes[key] = value;
  }

  query(key: string): StreamItem | null {
    return this.nodes[key] || null;
  }

  getAll() {
    return this.nodes;
  }
}

// Level of Detail (LOD) system
class LODSystem {
  get_view(level: "macro" | "meso" | "micro", data: StreamItem[], selectedNodeId?: string) {
    if (level === "macro") {
      const avgValue = data.reduce((acc, curr) => acc + curr.value, 0) / (data.length || 1);
      const totalPayload = data.reduce((acc, curr) => acc + curr.payloadSize, 0);
      return {
        summary: true,
        nodeCount: data.length,
        averageDensity: avgValue,
        totalPayloadMetrics: totalPayload,
        activeNodeTypes: Array.from(new Set(data.map(d => d.nodeType)))
      };
    } else if (level === "meso") {
      // Return top 10 as per specification
      return {
        summary: false,
        items: data.slice(0, 10)
      };
    } else {
      // Micro detail focus representing deep node structural trace
      const focusedNode = data.find(d => d.id === selectedNodeId) || data[0];
      return {
        summary: false,
        focusedNode,
        vectorEmbeddings: focusedNode ? [
          focusedNode.value * 1.25, 
          focusedNode.importance * 0.85, 
          focusedNode.payloadSize / 150, 
          Math.sin(focusedNode.value * Math.PI)
        ] : [0, 0, 0, 0]
      };
    }
  }
}

// Cognitive Focus & User Attention Model
class AttentionModel {
  prioritize(data: StreamItem[], focus_key: "value" | "importance" | "payloadSize"): StreamItem[] {
    return [...data].sort((a, b) => b[focus_key] - a[focus_key]);
  }
}

// Full System Orchestrator
class HoloCognitiveSystem {
  public graph = new SemanticGraph();
  public anomaly = new AnomalyEngine();
  public scenario = new ScenarioEngine();
  public attention = new AttentionModel();
  public agent = new CognitiveAgent();

  run_cycle(stream: StreamItem[], focusKey: "value" | "importance" | "payloadSize", anomalyThreshold: number): {
    frame: VisualizationFrame;
    analysis: { patterns: string[]; confidence: number };
  } {
    // 1. update memory graph
    for (const item of stream) {
      this.graph.add(item.id, item);
    }

    // 2. detect anomalies
    const anomalies = this.anomaly.detect(stream, anomalyThreshold);

    // 3. simulate futures
    const scenarios = this.scenario.simulate(stream);

    // 4. attention filtering/prioritizing
    const focused = this.attention.prioritize(stream, focusKey);

    // 5. run cognitive agent heuristics
    const agentAnalysis = this.agent.analyze(stream);

    const frame: VisualizationFrame = {
      nodes: focused,
      alerts: anomalies,
      future_paths: scenarios,
      activeAttentionKey: focusKey
    };

    return {
      frame,
      analysis: agentAnalysis
    };
  }
}

// ==========================================
// 2.5 HOLOGRAPHIC 3D CANVAS SECTOR (RVS x5)
// ==========================================
interface HolographicVisualizerCanvasProps {
  nodes: StreamItem[];
  alerts: Anomaly[];
  selectedNodeId: string;
  setSelectedNodeId: (id: string) => void;
  rvsMultiplier: number;
  focusKey: "value" | "importance" | "payloadSize";
}

export function HolographicVisualizerCanvas({
  nodes,
  alerts,
  selectedNodeId,
  setSelectedNodeId,
  rvsMultiplier,
  focusKey
}: HolographicVisualizerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rotationX, setRotationX] = useState<number>(0.3);
  const [rotationY, setRotationY] = useState<number>(0.5);
  const isDragging = useRef<boolean>(false);
  const lastMousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animFrameId = useRef<number | null>(null);
  const angleRef = useRef<number>(0);

  const particlesRef = useRef<Array<{
    fromNodeIdx: number;
    toNodeIdx: number;
    progress: number;
    speed: number;
    color: string;
    size: number;
  }>>([]);

  useEffect(() => {
    const newParticles = [];
    if (nodes.length > 1) {
      for (let i = 0; i < 30; i++) {
        const from = Math.floor(Math.random() * nodes.length);
        let to = Math.floor(Math.random() * nodes.length);
        while (to === from) {
          to = Math.floor(Math.random() * nodes.length);
        }
        newParticles.push({
          fromNodeIdx: from,
          toNodeIdx: to,
          progress: Math.random(),
          speed: 0.003 + Math.random() * 0.006,
          color: i % 2 === 0 ? "#00f0ff" : "#a855f7",
          size: 1 + Math.random() * 2
        });
      }
    }
    particlesRef.current = newParticles;
  }, [nodes.length]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const deltaX = e.clientX - lastMousePos.current.x;
    const deltaY = e.clientY - lastMousePos.current.y;
    setRotationY(prev => prev + deltaX * 0.006);
    setRotationX(prev => Math.max(-Math.PI/2.5, Math.min(Math.PI/2.5, prev + deltaY * 0.006)));
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const focalLength = 280;

    let closestNodeId: string | null = null;
    let minDistance = 30;

    nodes.forEach((node, idx) => {
      const angle = (idx / nodes.length) * Math.PI * 2 + angleRef.current;
      const radius = 130;
      const heightOffset = Math.sin(idx * 1.5) * 40;

      const x = radius * Math.cos(angle);
      const z = radius * Math.sin(angle);
      const y = heightOffset;

      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;

      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);
      const x2 = x * cosY - z1 * sinY;
      const z2 = x * sinY + z1 * cosY;

      const distanceFactor = focalLength / (z2 + 250);
      const px = centerX + x2 * distanceFactor;
      const py = centerY + y1 * distanceFactor;

      const dist = Math.hypot(clickX - px, clickY - py);
      if (dist < minDistance) {
        minDistance = dist;
        closestNodeId = node.id;
      }
    });

    if (closestNodeId) {
      setSelectedNodeId(closestNodeId);
    }
  };

  useEffect(() => {
    let lastTime = performance.now();

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const now = performance.now();
      const deltaTime = now - lastTime;
      lastTime = now;

      angleRef.current += 0.0018 * (1 + (rvsMultiplier / 5)) * (isDragging.current ? 0.35 : 1.0);

      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width || canvas.height !== rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const focalLength = 300;

      ctx.fillStyle = "rgba(4, 4, 6, 0.45)";
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(0, 240, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridCount = 6;
      const gridSpacing = 40;
      for (let i = -gridCount; i <= gridCount; i++) {
        ctx.beginPath();
        ctx.moveTo(0, centerY + i * gridSpacing);
        ctx.lineTo(width, centerY + i * gridSpacing);
        ctx.stroke();
      }

      const projectedNodes = nodes.map((node, idx) => {
        const offsetAngle = (idx / nodes.length) * Math.PI * 2 + angleRef.current;
        const radius = 125;
        const heightOffset = Math.sin(idx * 1.5) * 35;

        const xVal = radius * Math.cos(offsetAngle);
        const zVal = radius * Math.sin(offsetAngle);
        const yVal = heightOffset;

        const cosX = Math.cos(rotationX);
        const sinX = Math.sin(rotationX);
        const y1 = yVal * cosX - zVal * sinX;
        const z1 = yVal * sinX + zVal * cosX;

        const cosY = Math.cos(rotationY);
        const sinY = Math.sin(rotationY);
        const x2 = xVal * cosY - z1 * sinY;
        const z2 = xVal * sinY + z1 * cosY;

        const scale = focalLength / (z2 + 250);
        const px = centerX + x2 * scale;
        const py = centerY + y1 * scale;

        let baseColor = "#00f0ff";
        if (node.nodeType === "IoT") baseColor = "#10b981";
        else if (node.nodeType === "Database") baseColor = "#a855f7";
        else if (node.nodeType === "UserEvent") baseColor = "#ec4899";

        const isSelected = selectedNodeId === node.id;
        const hasAnomaly = alerts.some(a => a.nodeId === node.id);

        return {
          id: node.id,
          name: node.name,
          value: node.value,
          importance: node.importance,
          nodeType: node.nodeType,
          x: px,
          y: py,
          z: z2 + 250,
          scale,
          color: baseColor,
          isSelected,
          hasAnomaly,
          idx
        };
      });

      projectedNodes.sort((a, b) => b.z - a.z);

      projectedNodes.forEach((node) => {
        const nextNodeIdx = (node.idx + 1) % nodes.length;
        const targetNode = projectedNodes.find(n => n.idx === nextNodeIdx);

        if (targetNode) {
          const grad = ctx.createLinearGradient(node.x, node.y, targetNode.x, targetNode.y);
          grad.addColorStop(0, node.hasAnomaly ? "rgba(239, 68, 68, 0.45)" : `rgba(${node.nodeType === "Database" ? "168, 85, 247" : "0, 240, 255"}, 0.28)`);
          grad.addColorStop(1, targetNode.hasAnomaly ? "rgba(239, 68, 68, 0.45)" : `rgba(${targetNode.nodeType === "Database" ? "168, 85, 247" : "0, 240, 255"}, 0.28)`);
          
          ctx.strokeStyle = grad;
          ctx.lineWidth = (0.7 + (node.value * 2.2)) * (1 + (rvsMultiplier / 5));
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(targetNode.x, targetNode.y);
          ctx.stroke();
        }
      });

      particlesRef.current.forEach((p) => {
        p.progress += p.speed * (1 + (rvsMultiplier / 4));
        if (p.progress >= 1) {
          p.progress = 0;
          p.fromNodeIdx = Math.floor(Math.random() * nodes.length);
          p.toNodeIdx = (p.fromNodeIdx + 1 + Math.floor(Math.random() * 2)) % nodes.length;
        }

        const sourceNode = projectedNodes.find(n => n.idx === p.fromNodeIdx);
        const destNode = projectedNodes.find(n => n.idx === p.toNodeIdx);

        if (sourceNode && destNode) {
          const px = sourceNode.x + (destNode.x - sourceNode.x) * p.progress;
          const py = sourceNode.y + (destNode.y - sourceNode.y) * p.progress;

          ctx.fillStyle = p.color;
          ctx.beginPath();
          const size = p.size * (1 + (rvsMultiplier / 6));
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();

          if (rvsMultiplier >= 4) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 8;
            ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
            ctx.beginPath();
            ctx.arc(px, py, size * 0.45, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      });

      projectedNodes.forEach((node) => {
        const radiusSize = Math.max(5, (9 + node.value * 11) * node.scale);
        const rvsPulseFactor = Math.sin(now * 0.0055 * (1 + (rvsMultiplier / 5)) + node.idx) * 0.5 + 0.5;

        if (node.hasAnomaly) {
          const waveRadius = radiusSize * (1.2 + rvsPulseFactor * (rvsMultiplier * 0.8));
          const outerGlowGrad = ctx.createRadialGradient(node.x, node.y, radiusSize, node.x, node.y, waveRadius);
          outerGlowGrad.addColorStop(0, "rgba(239, 68, 68, 0.5)");
          outerGlowGrad.addColorStop(0.5, "rgba(249, 115, 22, 0.2)");
          outerGlowGrad.addColorStop(1, "rgba(220, 38, 38, 0)");
          
          ctx.fillStyle = outerGlowGrad;
          ctx.beginPath();
          ctx.arc(node.x, node.y, waveRadius, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, radiusSize * (1 + rvsPulseFactor * 1.3), 0, Math.PI * 2);
          ctx.stroke();
        }

        if (node.isSelected) {
          ctx.strokeStyle = "#00f0ff";
          ctx.lineWidth = 2.5;
          ctx.shadowColor = "#00f0ff";
          ctx.shadowBlur = 14 * (rvsMultiplier / 4);
          ctx.beginPath();
          ctx.arc(node.x, node.y, radiusSize + 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        }

        const normalGlow = ctx.createRadialGradient(node.x - radiusSize/3, node.y - radiusSize/3, radiusSize * 0.1, node.x, node.y, radiusSize);
        if (node.hasAnomaly) {
          normalGlow.addColorStop(0, "#ffffff");
          normalGlow.addColorStop(0.32, "#ef4444");
          normalGlow.addColorStop(1, "#7f1d1d");
        } else {
          normalGlow.addColorStop(0, "#ffffff");
          normalGlow.addColorStop(0.42, node.color);
          normalGlow.addColorStop(1, "rgba(12, 12, 18, 0.95)");
        }

        ctx.fillStyle = normalGlow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radiusSize, 0, Math.PI * 2);
        ctx.fill();

        if (rvsMultiplier >= 3) {
          ctx.strokeStyle = node.hasAnomaly ? "rgba(239, 68, 68, 0.35)" : "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(node.x, node.y, radiusSize * 1.5, 0, Math.PI*2);
          ctx.stroke();
        }

        ctx.fillStyle = node.isSelected ? "#00f0ff" : node.hasAnomaly ? "#f87171" : "#ffffff";
        ctx.font = "bold 9.5px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(node.name, node.x, node.y + radiusSize + 5);

        ctx.fillStyle = "rgba(156, 163, 175, 0.85)";
        ctx.font = "8px 'Inter', sans-serif";
        const metricVal = focusKey === "payloadSize" ? `${Math.round(node.value * 120)} KB` : node.value.toFixed(2);
        ctx.fillText(`(Val: ${metricVal})`, node.x, node.y + radiusSize + 16);
      });

      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.font = "italic 8px 'JetBrains Mono', monospace";
      ctx.textAlign = "left";
      ctx.fillText(`ROT_X: ${rotationX.toFixed(2)} | ROT_Y: ${rotationY.toFixed(2)}`, 15, 20);
      ctx.fillText(`RVS RESONANCE MULTIPLIER: x${rvsMultiplier.toFixed(1)}`, 15, 30);
      ctx.fillText(`NODE ENCODING FLOW MODE: RTX_COHERENCE_L7`, 15, 40);

      ctx.fillStyle = "rgba(100, 116, 139, 0.75)";
      ctx.textAlign = "right";
      ctx.fillText("CLIQUEZ POUR FILTRER • GLISSER POUR CONFIGURER L'ANGLE", width - 15, height - 15);

      animFrameId.current = requestAnimationFrame(draw);
    };

    animFrameId.current = requestAnimationFrame(draw);
    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [nodes, alerts, selectedNodeId, rotationX, rotationY, rvsMultiplier, focusKey]);

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <canvas
        ref={canvasRef}
        className="w-full h-full block rounded-2xl border border-white/5 bg-neutral-950"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onClick={handleCanvasClick}
      />
    </div>
  );
}

// ==========================================
// 3. REACT MAIN SYSTEM DASHBOARD VIEW
// ==========================================

export default function HCVISView() {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [rvsMultiplier, setRvsMultiplier] = useState<number>(5.0);
  const [activeViewTab, setActiveViewTab] = useState<"hologram" | "layers">("hologram");
  const [streamInterval, setStreamInterval] = useState<number>(2000); // ms
  const [anomalyThreshold, setAnomalyThreshold] = useState<number>(0.85);
  const [selectedLOD, setSelectedLOD] = useState<"macro" | "meso" | "micro">("meso");
  const [focusKey, setFocusKey] = useState<"value" | "importance" | "payloadSize">("importance");
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node_mesh_0");
  
  // Custom user input stream values to dynamically feed Redis/Kafka simulator
  const [newFieldName, setNewFieldName] = useState<string>("");
  const [newFieldValue, setNewFieldValue] = useState<number>(0.5);
  const [newFieldImportance, setNewFieldImportance] = useState<number>(0.5);
  const [newFieldType, setNewFieldType] = useState<"IoT" | "API" | "Database" | "UserEvent">("IoT");

  // Local state for system stream entries
  const [streamData, setStreamData] = useState<StreamItem[]>([
    { id: "node_mesh_0", name: "IoT_Thermal_Core", value: 0.74, importance: 0.95, nodeType: "IoT", timestamp: "14:15:32", payloadSize: 45 },
    { id: "node_mesh_1", name: "API_Cognitive_Inference", value: 0.42, importance: 0.88, nodeType: "API", timestamp: "14:15:35", payloadSize: 12 },
    { id: "node_mesh_2", name: "DB_Vector_Episodic", value: 0.89, importance: 0.99, nodeType: "Database", timestamp: "14:15:38", payloadSize: 120 },
    { id: "node_mesh_3", name: "UserUI_Overlay_Interactions", value: 0.15, importance: 0.35, nodeType: "UserEvent", timestamp: "14:15:40", payloadSize: 4 },
    { id: "node_mesh_4", name: "IoT_Cryo_Vents", value: 0.31, importance: 0.65, nodeType: "IoT", timestamp: "14:15:42", payloadSize: 22 },
    { id: "node_mesh_5", name: "API_External_Broker", value: 0.58, importance: 0.72, nodeType: "API", timestamp: "14:15:45", payloadSize: 68 },
    { id: "node_mesh_6", name: "DB_Governance_Matrix", value: 0.94, importance: 0.98, nodeType: "Database", timestamp: "14:15:48", payloadSize: 16 }
  ]);

  // Historical telemetry stream logs
  const [historyCount, setHistoryCount] = useState<number>(0);
  const [simulatedLoadData, setSimulatedLoadData] = useState<any[]>([]);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  
  // Create HoloCognitiveSystem instance memoized
  const system = useMemo(() => new HoloCognitiveSystem(), []);
  const lodSystem = useMemo(() => new LODSystem(), []);

  // Compute active cycle outputs
  const cycleOutput = useMemo(() => {
    return system.run_cycle(streamData, focusKey, anomalyThreshold);
  }, [streamData, focusKey, anomalyThreshold, system]);

  const activeFrame = cycleOutput.frame;
  const agentAnalysis = cycleOutput.analysis;

  // Retrieve matching detail LOD data properties
  const lodView = useMemo(() => {
    return lodSystem.get_view(selectedLOD, streamData, selectedNodeId);
  }, [selectedLOD, streamData, selectedNodeId, lodSystem]);

  // Stream data loop simulator mimicking Redis Streams ingestion flow
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setStreamData(prev => {
        // Naturally drift stream values slightly with slight randomized fluctuations
        const updated = prev.map(item => {
          const delta = (Math.random() - 0.5) * 0.15;
          const newValue = Math.min(0.99, Math.max(0.05, item.value + delta));
          const now = new Date();
          const pMin = now.getMinutes().toString().padStart(2, "0");
          const pSec = now.getSeconds().toString().padStart(2, "0");
          const timestamp = `${now.getHours()}:${pMin}:${pSec}`;
          
          return {
            ...item,
            value: parseFloat(newValue.toFixed(2)),
            timestamp
          };
        });

        // Add optional dynamic fluctuating events periodically
        if (Math.random() > 0.7) {
          const index = Math.floor(Math.random() * updated.length);
          updated[index].value = parseFloat((0.88 + Math.random() * 0.11).toFixed(2)); // trigger temporary heat peak anomaly spike
        }

        return updated;
      });

      // Maintain chart load metrics
      setHistoryCount(c => c + 1);
      
    }, streamInterval);

    return () => clearInterval(interval);
  }, [isPlaying, streamInterval]);

  // Sync historical chart logs and update interactive terminal outputs
  useEffect(() => {
    const timeLabel = new Date().toLocaleTimeString([], { hour12: false });
    const cycleSummary = `[CYCLE_RUN] Ingested ${streamData.length} records in SemanticGraph memory pool. Attention priority organized by [${focusKey.toUpperCase()}]. Active LOD Resolution: ${selectedLOD.toUpperCase()}.`;
    
    setTerminalLogs(prev => [
      `[${timeLabel}] ${cycleSummary}`,
      `[${timeLabel}] Cognitive confidence metrics reported at: ${(agentAnalysis.confidence * 100).toFixed(2)}% with ${cycleOutput.frame.alerts.length} highlighted anomalies.`,
      ...prev.slice(0, 30) // limit terminal log density
    ]);

    // Feed Recharts dynamic simulated load charts
    setSimulatedLoadData(prev => {
      const next = [...prev];
      if (next.length > 15) next.shift();
      next.push({
        time: timeLabel.slice(-5),
        streamDensity: streamData.length,
        avgFluxIntensity: streamData.reduce((a, b) => a + b.value, 0) / streamData.length,
        anomaliesCount: cycleOutput.frame.alerts.length,
        confidencePct: agentAnalysis.confidence * 100
      });
      return next;
    });

  }, [historyCount]);

  // Handle adding custom source items
  const handleAddCustomSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFieldName.trim()) return;

    const customId = `node_mesh_user_${Date.now()}`;
    const now = new Date();
    const timeText = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

    const newSource: StreamItem = {
      id: customId,
      name: newFieldName.replace(/\s+/g, '_'),
      value: parseFloat(newFieldValue.toFixed(2)),
      importance: parseFloat(newFieldImportance.toFixed(2)),
      nodeType: newFieldType,
      timestamp: timeText,
      payloadSize: Math.round(5 + Math.random() * 140)
    };

    setStreamData(prev => [...prev, newSource]);
    setSelectedNodeId(customId);
    setNewFieldName("");
    setTerminalLogs(prev => [`[${timeText}] [USER_INGESTION] Registered external custom stream entity: ${newSource.name} (${newSource.nodeType})`, ...prev]);
  };

  return (
    <div className="flex-1 flex flex-col gap-3 overflow-hidden p-1 select-none">
      
      {/* HEADER SPECS */}
      <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-rose-500" />
        
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-[#00f0ff] rounded-2xl flex items-center justify-center animate-pulse">
            <Radio size={24} />
          </div>
          <div>
            <div className="text-[8px] font-mono tracking-[0.4em] text-cyan-400 font-bold uppercase">HOLO-COGNITIVE VISUAL INTELLIGENCE SYSTEM (HCVIS)</div>
            <h1 className="text-xl font-black text-white uppercase tracking-tight mt-0.5">MOTEUR DE SURVEILLANCE ET D'ANALYSE IMMERSIBLE</h1>
            <p className="text-[9.5px] font-mono text-gray-500 uppercase mt-0.5 tracking-wide leading-none">
              REAL-TIME LOD ZOOM MECHANISM • TREE OF SCENARIOS • SEMANTIC ATTENTION MODEL
            </p>
          </div>
        </div>

        {/* Real-time Streaming State Actions */}
        <div className="flex items-center gap-3 self-start md:self-auto flex-wrap">
          <div className="flex bg-black/60 border border-white/10 rounded-xl p-1 gap-1">
            <button 
              onClick={() => setIsPlaying(true)}
              className={`p-2 rounded-lg transition-all ${isPlaying ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'text-gray-500 hover:text-white'}`}
              title="Resume live ingestion streams"
            >
              <Play size={14} />
            </button>
            <button 
              onClick={() => setIsPlaying(false)}
              className={`p-2 rounded-lg transition-all ${!isPlaying ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'text-gray-500 hover:text-white'}`}
              title="Pause ingestion simulation to inspect static snapshots"
            >
              <Pause size={14} />
            </button>
          </div>

          <div className="flex flex-col text-right font-mono text-[9px] min-w-[100px] bg-black/60 border border-white/5 p-2 rounded-xl">
            <span className="text-gray-500 font-bold">STREAM DELAY:</span>
            <select 
              value={streamInterval}
              onChange={(e) => setStreamInterval(parseInt(e.target.value))}
              className="bg-transparent border-0 text-[#00f0ff] focus:outline-none focus:ring-0 text-right font-black cursor-pointer uppercase py-0.5"
            >
              <option value={500} className="bg-neutral-950">Supersonic (500ms)</option>
              <option value={1000} className="bg-neutral-950">Rapide (1s)</option>
              <option value={2000} className="bg-neutral-950">Normal (2s)</option>
              <option value={5000} className="bg-neutral-950">Lent (5s)</option>
            </select>
          </div>
        </div>
      </div>

      {/* DASHBOARD LAYOUT GRID */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 overflow-hidden">
        
        {/* LEFT COLUMN: MULTI-LEVEL SPATIAL PERSPECTIVE GRID & LOD SYSTEM */}
        <div className="lg:col-span-8 flex flex-col gap-3 overflow-hidden">
          
          {/* Spatial Layer View Container */}
          <div className="panel-container flex-1 rounded-2xl bg-black/30 border border-white/5 relative p-6 flex flex-col overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.03)_0%,transparent_60%)] pointer-events-none" />
            
            {/* Control Strip for Visualizer Focus shifts */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 z-10 gap-4">
              <div>
                <span className="text-[8px] font-mono tracking-[0.3em] text-purple-400 font-bold block uppercase animate-pulse">ASVE // COGNITIVE_RESONANCE_ACTIVATOR</span>
                <div className="flex items-center gap-3">
                  <h3 className="text-sm font-black text-white uppercase tracking-wider">REPRÉSENTATION SPATIALE DU COEUR</h3>
                  <div className="flex bg-black/50 border border-white/15 rounded-lg p-0.5 gap-0.5">
                    <button
                      onClick={() => {
                        setActiveViewTab("hologram");
                        setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] [RENDER_MODE_SHIFT] Switched renderer to [3D HOLOGRAM MATRIX]`, ...prev]);
                      }}
                      className={`px-2 py-0.5 rounded text-[8px] uppercase font-black tracking-widest transition-all ${
                        activeViewTab === "hologram" 
                          ? 'bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20' 
                          : 'text-gray-500 hover:text-white'
                      }`}
                    >
                      3D Core
                    </button>
                    <button
                      onClick={() => {
                        setActiveViewTab("layers");
                        setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] [RENDER_MODE_SHIFT] Switched renderer to [ISOMETRIC STACK CONTROLLER]`, ...prev]);
                      }}
                      className={`px-2 py-0.5 rounded text-[8px] uppercase font-black tracking-widest transition-all ${
                        activeViewTab === "layers" 
                          ? 'bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20' 
                          : 'text-gray-500 hover:text-white'
                      }`}
                    >
                      Couches
                    </button>
                  </div>
                </div>
              </div>

              {/* User Attention Focus Shift Selector */}
              <div className="flex items-center gap-1.5 bg-black/40 border border-white/5 p-1 rounded-xl">
                <span className="text-[8px] font-mono text-gray-500 uppercase px-2">attention_shift_model_model:</span>
                {(["importance", "value", "payloadSize"] as const).map(key => (
                  <button
                    key={key}
                    onClick={() => {
                      setFocusKey(key);
                      setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] [ATTENTION_FOCUS_CHANGED] Focus shifted to priority vector key [${key.toUpperCase()}]`, ...prev]);
                    }}
                    className={`px-3 py-1 rounded-lg text-[8.5px] font-black uppercase tracking-wider transition-all ${
                      focusKey === key 
                        ? 'bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20' 
                        : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {key === "payloadSize" ? "Payload_Vol" : key}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle based visual rendering container */}
            <div className="flex-1 min-h-[350px] relative transition-all duration-300">
              {activeViewTab === "hologram" ? (
                /* Interactive rotating 3D particle canvas */
                <div className="absolute inset-0">
                  <HolographicVisualizerCanvas
                    nodes={activeFrame.nodes}
                    alerts={activeFrame.alerts}
                    selectedNodeId={selectedNodeId}
                    setSelectedNodeId={setSelectedNodeId}
                    rvsMultiplier={rvsMultiplier}
                    focusKey={focusKey}
                  />
                </div>
              ) : (
                /* Traditional multi-level isometric layers stack */
                <div className="w-full h-full rounded-xl bg-black/50 border border-white/5 relative p-4 overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none" />
                  
                  <div className="w-full max-w-2xl h-full flex flex-col justify-around gap-4 relative py-4">
                    
                    {/* 1. SEMANTIC MEMORY GRAPH LAYER */}
                    <div className="relative border border-cyan-500/10 rounded-2xl p-4 bg-cyan-950/5 hover:border-cyan-500/30 transition-all duration-300 transform lg:hover:scale-[1.01] flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[7.5px] font-mono text-cyan-400 tracking-widest font-black uppercase flex items-center gap-1">
                          <Layers size={10} /> COUCHE SÉMANTIQUE 1 : GRAPH_MEMORY
                        </span>
                        <span className="text-[7.5px] font-mono text-gray-500 uppercase">{activeFrame.nodes.length} nodes actifs</span>
                      </div>

                      {/* Active Nodes interactive cluster bubbles */}
                      <div className="flex flex-wrap gap-2.5">
                        {activeFrame.nodes.map((node) => {
                          const isSelected = selectedNodeId === node.id;
                          const hasAnomaly = activeFrame.alerts.some(a => a.nodeId === node.id);
                          
                          return (
                            <motion.button
                              layout
                              key={node.id}
                              onClick={() => {
                                setSelectedNodeId(node.id);
                                setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] [SPATIAL_FOCUS] Selected node [${node.name}] for deep diagnostic lookup.`, ...prev]);
                              }}
                              className={`px-3 py-2 rounded-xl font-mono text-[9px] flex items-center gap-2 border transition-all duration-300 relative overflow-hidden ${
                                isSelected 
                                  ? 'bg-cyan-500/10 border-cyan-400 text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                                  : hasAnomaly 
                                    ? 'bg-rose-500/10 border-rose-500/50 text-rose-400 animate-pulse'
                                    : 'bg-neutral-900/80 hover:bg-neutral-800 border-white/5 hover:border-white/10 text-gray-400 hover:text-white'
                              }`}
                            >
                              <div className={`w-1.5 h-1.5 rounded-full ${hasAnomaly ? 'bg-red-500 animate-ping' : isSelected ? 'bg-cyan-400' : 'bg-gray-500'}`} />
                              <span className="font-extrabold max-w-[130px] truncate">{node.name}</span>
                              <span className="opacity-60 text-[8px] font-bold">({node.value.toFixed(2)})</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. OPTIMIZATION LEVEL / USER ATTENTION FLOW LAYER */}
                    <div className="relative border border-purple-500/10 rounded-2xl p-4 bg-purple-950/5 hover:border-purple-500/30 transition-all duration-300 transform lg:hover:scale-[1.01]">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[7.5px] font-mono text-purple-400 tracking-widest font-black uppercase flex items-center gap-1">
                          <Target size={10} /> COUCHE 2 : INTERACTION SPATIALE & FLUX D'ATTENTION
                        </span>
                        <span className="text-[7.5px] font-mono text-gray-500 uppercase">FILTRAGE PAR TYPE : {focusKey.toUpperCase()}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1">
                          <span className="text-[7.5px] text-gray-500 uppercase tracking-widest block font-bold">Focus_Max_Node</span>
                          <span className="text-white font-extrabold text-[10px] uppercase truncate block">
                            {activeFrame.nodes[0]?.name || "N/A"}
                          </span>
                          <span className="text-[9px] font-mono text-[#00f0ff] font-black">
                            Val: {activeFrame.nodes[0]?.value.toFixed(2)} | Imp: {activeFrame.nodes[0]?.importance.toFixed(2)}
                          </span>
                        </div>

                        <div className="p-3 bg-black/40 rounded-xl border border-white/5 space-y-1 col-span-2">
                          <span className="text-[7.5px] text-gray-500 uppercase tracking-widest block font-bold">Vecteur médian du flux</span>
                          <div className="flex items-center gap-3">
                            <div className="flex-1 bg-white/5 h-2.5 rounded-full overflow-hidden relative border border-white/5">
                              <motion.div 
                                className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full rounded-full"
                                animate={{ width: `${Math.min(100, (activeFrame.nodes.reduce((a, b) => a + b.value, 0) / activeFrame.nodes.length) * 100)}%` }}
                                transition={{ duration: 0.5 }}
                              />
                            </div>
                            <span className="text-[10px] font-mono font-black text-[#00f0ff] shrink-0">
                              {((activeFrame.nodes.reduce((a, b) => a + b.value, 0) / (activeFrame.nodes.length || 1)) * 100).toFixed(1)}% INTENSITÉ
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. SCENARIOS WHAT-IF AND SIMULATED FUTURE PATHWAYS FIELD */}
                    <div className="relative border border-rose-500/10 rounded-2xl p-4 bg-rose-950/5 hover:border-rose-500/30 transition-all duration-300 transform lg:hover:scale-[1.01]">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[7.5px] font-mono text-rose-400 tracking-widest font-black uppercase flex items-center gap-1">
                          <GitBranch size={10} /> COUCHE 3 : SIMULATION WHAT-IF (ARBRE DES FUTURS)
                        </span>
                        <span className="text-[7.5px] text-red-400 font-mono uppercase bg-red-950/40 border border-red-900/30 px-2 rounded">
                          {activeFrame.alerts.length} alertes detectees
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
                        {activeFrame.future_paths.slice(0, 5).map((p, idx) => (
                          <div 
                            key={idx} 
                            className={`p-2.5 bg-black/70 border rounded-xl flex flex-col justify-between ${
                              idx === 0 
                                ? 'border-rose-500/35 bg-red-950/10' 
                                : 'border-white/5 hover:border-white/10'
                            }`}
                          >
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-[9px] font-extrabold text-white truncate max-w-[85px]">{p.future}</span>
                              <span className="text-[7px] font-mono text-gray-500">#{idx+1}</span>
                            </div>
                            <div className="space-y-1 mt-1">
                              <div className="flex justify-between text-[7px] font-mono text-gray-400 leading-none">
                                <span>PROBABILITY</span>
                                <span className="text-rose-400 font-black">{(p.probability * 100).toFixed(0)}%</span>
                              </div>
                              <div className="flex justify-between text-[7px] font-mono text-gray-400 leading-none">
                                <span>IMPACT SEV</span>
                                <span className="text-amber-500 font-black">{(p.impact * 100).toFixed(0)}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Dynamic system watermark credit block */}
                  <div className="absolute top-4 left-4 pointer-events-none">
                    <span className="text-[8px] font-mono text-white/20 tracking-[0.2em] uppercase">HCVIS_COGNITIVE_SPACEGEN_L3</span>
                  </div>
                </div>
              )}
            </div>
            
            {/* LOD Fractal Zoom Selection Bar in Bottom footer margin */}
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="text-[8px] font-mono text-gray-500 tracking-wider block uppercase">fractal_zoom_level_of_detail:</span>
                <p className="text-[9.5px] italic text-gray-400">Permute the dynamic LOD resolution density of the stream</p>
              </div>

              <div className="flex bg-black/60 border border-white/10 rounded-2xl p-1 gap-1">
                {(["macro", "meso", "micro"] as const).map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => {
                      setSelectedLOD(lvl);
                      setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] [LOD_SHAPESHIFT] Resolution changed to: ${lvl.toUpperCase()}`, ...prev]);
                    }}
                    className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                      selectedLOD === lvl 
                        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(0,240,255,0.1)]' 
                        : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {lvl === "macro" ? "🔍 Macro / Global summary" : lvl === "meso" ? "📊 Meso / Top 10" : "🔬 Micro / Detail Zoom"}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* LOWER GRID MODULES (ACCORDING TO LOD SELECTION RESULT) */}
          <div className="h-[210px] grid grid-cols-1 md:grid-cols-2 gap-3 overflow-hidden">
            
            {/* Subsystem LOD Dynamic Output Plate */}
            <div className="panel-container rounded-2xl bg-black/40 border border-white/5 p-5 flex flex-col gap-3 overflow-hidden relative">
              <div className="absolute top-0 left-0 w-[4px] h-full bg-cyan-400" />
              
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h4 className="text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <ZoomIn size={12} className="text-cyan-400" /> Resolution Target: {selectedLOD.toUpperCase()}
                </h4>
                <span className="text-[8px] font-mono text-gray-500 uppercase">LOD_SYSTEM_METRICS</span>
              </div>

              {/* LOD Content Mapping */}
              <div className="flex-1 overflow-y-auto custom-scrollbar text-[10px] font-mono text-gray-300">
                {selectedLOD === "macro" && (
                  <div className="space-y-2.5 pt-1">
                    <p className="text-gray-400 uppercase italic">Macro global telemetry counts aggregated from database graph memory nodes :</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                        <span className="text-[8px] text-gray-500 block uppercase font-bold">TOTAL GRAPH NODES</span>
                        <span className="text-base font-black text-white">{lodView.nodeCount || 0} Nodes</span>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                        <span className="text-[8px] text-gray-500 block uppercase font-bold">AVERAGE INTENSITY DENSITY</span>
                        <span className="text-base font-black text-[#00f0ff]">{(lodView.averageDensity as number * 100).toFixed(2)}%</span>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                        <span className="text-[8px] text-gray-500 block uppercase font-bold">TOTAL PAYLOAD METRICS</span>
                        <span className="text-base font-black text-purple-400">{lodView.totalPayloadMetrics as number} KB/s</span>
                      </div>
                      <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl">
                        <span className="text-[8px] text-gray-500 block uppercase font-bold">ACTIVE NODE SOURCE STACK</span>
                        <span className="text-[10px] font-bold text-gray-400 truncate block mt-1">{(lodView.activeNodeTypes as string[] || []).join(", ")}</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedLOD === "meso" && (
                  <div className="space-y-1.5 pt-1">
                    <p className="text-gray-400 uppercase italic text-[9px] mb-2">Displaying stream prioritized sub-records (Organized by {focusKey.toUpperCase()}) :</p>
                    <div className="space-y-1.5 font-mono">
                      {(lodView.items as StreamItem[] || []).map((node, i) => (
                        <div key={node.id} className="flex justify-between items-center border-b border-white/5 pb-1 last:border-0 text-[10px]">
                          <span className="text-gray-400 truncate max-w-[150px] font-bold">
                            #{i+1} {node.name}
                          </span>
                          <span className="text-gray-600 uppercase text-[8px] tracking-widest">{node.nodeType}</span>
                          <span className="text-cyan-400 font-extrabold">{focusKey === "payloadSize" ? `${node.payloadSize} KB` : focusKey === "importance" ? `Risk: ${node.importance.toFixed(2)}` : `Val: ${node.value.toFixed(2)}`}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedLOD === "micro" && (
                  <div className="space-y-3 pt-1">
                    <p className="text-gray-400 uppercase italic text-[9px]">Granular breakdown evaluation details + vector embeddings representation :</p>
                    {lodView.focusedNode ? (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2.5 bg-black/60 rounded-xl border border-white/5">
                          <div>
                            <span className="text-white font-black uppercase text-[11px] block">{lodView.focusedNode.name}</span>
                            <span className="text-[8.5px] text-gray-500 block">UNID ID: {lodView.focusedNode.id}</span>
                          </div>
                          <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded text-[8px] font-bold uppercase">
                            {lodView.focusedNode.nodeType}
                          </span>
                        </div>
                        
                        <div className="space-y-1 text-[9px]">
                          <div className="flex justify-between">
                            <span className="text-gray-500">VECTOR EMBEDDING HASH ENCODING (4D EMBEDDING TENSOR) :</span>
                          </div>
                          <div className="flex gap-1.5 font-mono p-2 bg-neutral-950 rounded-xl border border-white/5">
                            {(lodView.vectorEmbeddings as number[] || []).map((v, keyIdx) => (
                              <span key={keyIdx} className="flex-1 text-center font-black text-rose-400 bg-white/5 rounded py-1 border border-white/5">
                                {v.toFixed(4)}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">No node focused. Click a sémantique level node above to load micro embeddings.</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Simulated Live Stream Load Metrics Trends */}
            <div className="panel-container rounded-2xl bg-black/40 border border-[#00f0ff]/10 p-5 flex flex-col gap-2 overflow-hidden">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Activity size={12} className="text-purple-400" /> Flux d'intensité & Anomalies Loop Chart
                </h4>
                <span className="text-[7.5px] font-mono text-[#00f0ff] uppercase bg-[#00f0ff]/10 px-2 py-0.5 rounded tracking-widest font-black">ACTIVE_FEED</span>
              </div>

              <div className="flex-1 pr-2">
                {simulatedLoadData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={simulatedLoadData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <defs>
                        <linearGradient id="fluxColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="confidenceColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a855f7" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="time" stroke="#444" fontSize={8} minTickGap={10} fontStyle="italic" />
                      <YAxis stroke="#444" fontSize={8} />
                      <Tooltip contentStyle={{ background: "#0a0a0a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", fontSize: "10px", color: "#fff" }} />
                      <Area type="monotone" dataKey="avgFluxIntensity" stroke="#00f0ff" fillOpacity={1} fill="url(#fluxColor)" strokeWidth={1.5} name="Intensité" />
                      <Area type="monotone" dataKey="confidencePct" stroke="#a855f7" fillOpacity={1} fill="url(#confidenceColor)" strokeWidth={1} name="AI Confidence" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-500 font-mono text-[9px] uppercase">
                    Initialisation du trace d'historique de flux...
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: AI ANALYTICS LAYER & AGENTS CONFLICT CONTROLLERS */}
        <div className="lg:col-span-4 flex flex-col gap-3 overflow-hidden">
          
          {/* AI Analytics Specialized Agents Board */}
          <div className="panel-container rounded-2xl p-5 bg-black/40 border border-white/5 flex flex-col gap-4 relative overflow-hidden shrink-0">
             <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-3xl pointer-events-none" />
             
             <div className="border-b border-white/5 pb-2">
                <span className="text-[7.5px] font-mono tracking-widest text-[#00f0ff] font-bold block uppercase">AI_Analytics_Inference_Substrate</span>
                <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Cpu size={14} className="text-[#00f0ff]" /> COUCHE COGNITIVE AI CORE
                </h3>
             </div>

             {/* Agent Analysis Result Panel Card */}
             <div className="p-4 bg-zinc-950/60 border border-white/5 rounded-2xl space-y-3.5 hover:border-purple-500/10 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 text-[#a855f7] rounded-xl flex items-center justify-center">
                      <Target size={14} className="animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black tracking-wider text-white uppercase block">Cognitive_Agent_Omega</span>
                      <span className="text-[7.5px] font-mono text-gray-500 uppercase">INFERENCE CORE ACTIVE</span>
                    </div>
                  </div>

                  {/* Confidence rating with gauge slider styling */}
                  <div className="text-right font-mono">
                    <span className="text-[7.5px] text-gray-500 block uppercase">CONFIDENCE</span>
                    <span className="text-xs font-black text-purple-400">{(agentAnalysis.confidence * 100).toFixed(2)}%</span>
                  </div>
                </div>

                {/* Substrate Analysis Heuristics Rules Logs */}
                <div className="space-y-2 pt-1 font-mono text-[9px]">
                   <span className="text-[7px] font-bold text-gray-500 uppercase tracking-widest block">PATTERNS APERÇUS PAR L'AGENT :</span>
                   {agentAnalysis.patterns.length > 0 ? (
                      <div className="space-y-1.5">
                         {agentAnalysis.patterns.map((pat, pi) => (
                            <div key={pi} className="p-2 bg-black/60 rounded-xl border border-white/5 text-gray-300 flex items-start gap-2 text-[9px] leading-tight">
                              <Info size={11} className="text-cyan-400 shrink-0 mt-0.5" />
                              <span className="font-bold">{pat}</span>
                            </div>
                         ))}
                      </div>
                   ) : (
                      <p className="text-gray-500 italic text-[8.5px]">Le flux d'ingestion sémantique est nominal. Aucun patron anormal identifié par l'agent.</p>
                   )}
                </div>
             </div>

             {/* Anomaly Detection Parameter Settings */}
             <div className="p-4 bg-zinc-950/60 border border-white/5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center text-[10px] font-mono">
                   <span className="text-white font-extrabold uppercase flex items-center gap-1.5">
                     <AlertTriangle size={12} className="text-yellow-500" /> SEUIL DU MOTEUR D'ANOMALIE
                   </span>
                   <span className="text-[#00f0ff] font-black">{anomalyThreshold.toFixed(2)} VAL</span>
                </div>

                <div className="flex items-center gap-4">
                  <input 
                    type="range"
                    min="0.5"
                    max="0.98"
                    step="0.02"
                    value={anomalyThreshold}
                    onChange={(e) => setAnomalyThreshold(parseFloat(e.target.value))}
                    className="flex-1 accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="flex justify-between font-mono text-[7px] text-gray-500 uppercase leading-none">
                  <span>Sensibilité haute (0.50)</span>
                  <span>Sensibilité basse (0.98)</span>
                </div>
             </div>

             {/* RVS x5 Resonance Parameter Settings */}
             <div className="p-4 bg-zinc-950/60 border border-white/5 rounded-2xl space-y-3">
                <div className="flex justify-between items-center text-[10px] font-mono">
                   <span className="text-white font-extrabold uppercase flex items-center gap-1.5">
                     <Settings size={12} className="text-purple-400" /> AMPLIFICATION SÉMANTIQUE RVS
                   </span>
                   <span className="text-purple-400 font-black font-mono">x{rvsMultiplier.toFixed(1)} FACTEUR</span>
                </div>

                <div className="flex items-center gap-4">
                  <input 
                    type="range"
                    min="1.0"
                    max="10.0"
                    step="0.5"
                    value={rvsMultiplier}
                    onChange={(e) => {
                       const val = parseFloat(e.target.value);
                       setRvsMultiplier(val);
                       setTerminalLogs(prev => [`[${new Date().toLocaleTimeString()}] [RVS_AMPLIFICATION] Set visual resonance factor to: x${val.toFixed(1)}`, ...prev]);
                    }}
                    className="flex-1 accent-purple-500 cursor-pointer"
                  />
                </div>

                <div className="flex justify-between font-mono text-[7px] text-gray-500 uppercase leading-none">
                  <span>Standard (x1.0)</span>
                  <span>Hyper-Résonance (x10.0)</span>
                </div>
             </div>

          </div>

          {/* Redis Stream / IoT Ingestion Source Creator Simulation Form */}
          <div className="panel-container rounded-2xl p-5 bg-black/40 border border-white/5 flex flex-col gap-3 relative shrink-0">
             <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-3xl pointer-events-none" />
             
             <div className="border-b border-white/5 pb-2 flex justify-between items-center">
                <div>
                  <span className="text-[7.5px] font-mono tracking-widest text-[#00f0ff] font-bold block uppercase">Kafka_Redis_Streams_Broker</span>
                  <h3 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1">
                    <Zap size={13} className="text-yellow-400" /> INGESTION DE DONNÉES EN DIRECT
                  </h3>
                </div>
                <span className="px-2 py-0.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded text-[7px] font-black font-mono">SIMULATION FEED</span>
             </div>

             <form onSubmit={handleAddCustomSource} className="space-y-3 font-mono text-[9px]">
                <div className="grid grid-cols-2 gap-2.5">
                   <div className="flex flex-col gap-1">
                      <label className="text-[7.5px] font-extrabold text-gray-500 uppercase">IDENTIFIANT SOURCE :</label>
                      <input 
                        type="text"
                        placeholder="e.g. Temp_Core"
                        value={newFieldName}
                        onChange={(e) => setNewFieldName(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-black border border-white/10 rounded-lg text-[9px] text-[#00f0ff] placeholder-gray-800 uppercase font-black focus:outline-none focus:border-cyan-400 focus:ring-0"
                      />
                   </div>

                   <div className="flex flex-col gap-1">
                      <label className="text-[7.5px] font-extrabold text-gray-500 uppercase">CLASSIFICATION :</label>
                      <select
                        value={newFieldType}
                        onChange={(e) => setNewFieldType(e.target.value as any)}
                        className="w-full px-2.5 py-1.5 bg-black border border-white/10 rounded-lg text-[9px] text-[#00f0ff] font-black focus:outline-none focus:border-cyan-400 select-none cursor-pointer"
                      >
                         <option value="IoT">IoT (Capteur)</option>
                         <option value="API">API Gateway</option>
                         <option value="Database">Database Cluster</option>
                         <option value="UserEvent">User Interactions</option>
                      </select>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                   <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[7.5px] font-extrabold text-gray-500 uppercase">
                         <span>INTENSITÉ :</span>
                         <span className="text-[#00f0ff]">{newFieldValue.toFixed(2)}</span>
                      </div>
                      <input 
                        type="range"
                        min="0.1"
                        max="0.99"
                        step="0.05"
                        value={newFieldValue}
                        onChange={(e) => setNewFieldValue(parseFloat(e.target.value))}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                   </div>

                   <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[7.5px] font-extrabold text-gray-500 uppercase">
                         <span>CRITICALITÉ :</span>
                         <span className="text-purple-400">{newFieldImportance.toFixed(2)}</span>
                      </div>
                      <input 
                        type="range"
                        min="0.1"
                        max="0.99"
                        step="0.05"
                        value={newFieldImportance}
                        onChange={(e) => setNewFieldImportance(parseFloat(e.target.value))}
                        className="w-full accent-purple-500 cursor-pointer"
                      />
                   </div>
                </div>

                <button
                  type="submit"
                  disabled={!newFieldName.trim()}
                  className={`w-full py-2 rounded-xl text-[9.5px] font-black uppercase tracking-widest transition-all ${
                    newFieldName.trim() 
                     ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90 font-black text-black text-center cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.15)]'
                     : 'bg-white/5 border border-white/5 text-gray-600 cursor-not-allowed'
                  }`}
                >
                   Injecter dans Redis Stream
                </button>
             </form>
          </div>

          {/* Master Real-Time Cycle Trace Console Logs */}
          <div className="panel-container flex-1 rounded-2xl p-5 bg-black/40 border border-white/5 flex flex-col gap-3 overflow-hidden relative">
             <div className="border-b border-white/5 pb-2 flex justify-between items-center">
                <h4 className="text-[10px] font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                   <Terminal size={12} className="text-[#00f0ff]" /> Console d'Exécution en Direct
                </h4>
                <div className="flex items-center gap-1.5 font-mono text-[7px] text-emerald-400">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
                   CYCLE_STABLE
                </div>
             </div>

             <div className="flex-1 overflow-y-auto custom-scrollbar space-y-1.5 pr-1 font-mono text-[8px] leading-relaxed text-gray-400">
                {terminalLogs.length > 0 ? (
                  terminalLogs.map((log, li) => (
                    <div 
                      key={li} 
                      className={`p-1.5 bg-black/50 border border-white/[0.02] rounded-lg break-all ${
                        log.includes("ANOMALY") || log.includes("anomalies")
                          ? "text-rose-400 bg-red-950/5 border-red-500/10"
                          : log.includes("FOCUS") 
                            ? "text-cyan-400" 
                            : "text-gray-400"
                      }`}
                    >
                      {log}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 italic">Waiting for incoming Redis Streams cycle triggers...</p>
                )}
             </div>
          </div>

        </div>

      </div>

    </div>
  );
}
