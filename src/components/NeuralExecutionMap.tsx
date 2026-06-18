import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { useSystemTelemetry } from "../lib/TelemetryDataService";
import { Activity, Network, Shield, Cpu } from "lucide-react";

interface NodeItem extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  group: "agent" | "task" | "gateway";
  status: "active" | "idle" | "error";
  val: number;
}

interface LinkItem extends d3.SimulationLinkDatum<NodeItem> {
  source: string | NodeItem;
  target: string | NodeItem;
  value: number;
}

export default function NeuralExecutionMap() {
  const { telemetry } = useSystemTelemetry();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeTaskCount, setActiveTaskCount] = useState(12);

  // Default initial network topology
  const initialNodes: NodeItem[] = [
    { id: "planner", name: "Meta-Planner Agent", group: "agent", status: "active", val: 30 },
    { id: "coder", name: "Sovereign Coder", group: "agent", status: "active", val: 24 },
    { id: "critic", name: "Symbolic Critic", group: "agent", status: "active", val: 26 },
    { id: "database", name: "PostgreSQL Gateway", group: "gateway", status: "active", val: 20 },
    { id: "memory", name: "Memory Cache Sync", group: "gateway", status: "active", val: 18 },
    { id: "task-1", name: "ToT Pathway Exploration", group: "task", status: "active", val: 12 },
    { id: "task-2", name: "Consensus Agreement Loop", group: "task", status: "active", val: 14 },
    { id: "task-3", name: "GDPR Article 89.2 Audit", group: "task", status: "active", val: 16 },
    { id: "task-4", name: "Embedding Matching", group: "task", status: "idle", val: 10 },
  ];

  const initialLinks: LinkItem[] = [
    { source: "planner", target: "task-1", value: 3 },
    { source: "planner", target: "task-2", value: 4 },
    { source: "coder", target: "task-1", value: 2 },
    { source: "critic", target: "task-2", value: 3 },
    { source: "task-2", target: "database", value: 5 },
    { source: "task-1", target: "memory", value: 4 },
    { source: "task-3", target: "critic", value: 3 },
    { source: "task-4", target: "memory", value: 2 },
    { source: "database", target: "memory", value: 3 },
  ];

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 500;
    const height = containerRef.current.clientHeight || 280;
    const canvas = d3.select(canvasRef.current)
      .attr("width", width)
      .attr("height", height);

    const context = canvasRef.current.getContext("2d");
    if (!context) return;

    // Clone data to avoid mutating states
    const nodes: NodeItem[] = JSON.parse(JSON.stringify(initialNodes));
    const links: LinkItem[] = JSON.parse(JSON.stringify(initialLinks));

    // Dynamic latency, throughput factors based on live aggregated telemetry
    const latencyFactor = telemetry?.aggregated?.latency ? Math.max(0.4, 180 / telemetry.aggregated.latency) : 1;
    const throughputFactor = telemetry?.aggregated?.throughput ? Math.min(3, telemetry.aggregated.throughput / 50000) : 1;
    const errorFactor = telemetry?.aggregated?.errorRate ? telemetry.aggregated.errorRate : 0;

    // Adjust nodes according to live error rate (warning glows)
    if (errorFactor > 1.5) {
      nodes[3].status = "error"; // database fails or warn
    }
    setActiveTaskCount(Math.round(9 + throughputFactor * 5));

    // Set up D3 Force Simulation
    const simulation = d3.forceSimulation<NodeItem>(nodes)
      .force("link", d3.forceLink<NodeItem, LinkItem>(links).id(d => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-220))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(28));

    // Particles trace stream configuration
    const particles: { source: NodeItem; target: NodeItem; progress: number; speed: number; color: string }[] = [];
    
    // Periodically spawn data packet particles flowing through links
    const spawnTimer = setInterval(() => {
      if (links.length === 0) return;
      const randomLink = links[Math.floor(Math.random() * links.length)];
      const sourceNode = typeof randomLink.source === "object" ? (randomLink.source as NodeItem) : nodes.find(n => n.id === randomLink.source);
      const targetNode = typeof randomLink.target === "object" ? (randomLink.target as NodeItem) : nodes.find(n => n.id === randomLink.target);
      
      if (sourceNode && targetNode) {
        particles.push({
          source: sourceNode,
          target: targetNode,
          progress: 0,
          speed: 0.015 * latencyFactor * (0.8 + Math.random() * 0.4),
          color: sourceNode.status === "error" ? "#ef4444" : "#00f0ff"
        });
      }
    }, Math.max(120, 600 - throughputFactor * 200));

    // Animation Tick loop
    let animeId: number;
    const render = () => {
      context.clearRect(0, 0, width, height);

      // 1. Draw Links (Causal Connections Mesh)
      context.lineWidth = 1;
      links.forEach(d => {
        const s = d.source as NodeItem;
        const t = d.target as NodeItem;
        if (s.x && s.y && t.x && t.y) {
          context.beginPath();
          context.moveTo(s.x, s.y);
          context.lineTo(t.x, t.y);
          context.strokeStyle = "rgba(255, 255, 255, 0.04)";
          context.stroke();
        }
      });

      // 2. Animate and Draw Flow Particles along Links
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.progress += p.speed;
        if (p.progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        if (p.source.x && p.source.y && p.target.x && p.target.y) {
          const x = p.source.x + (p.target.x - p.source.x) * p.progress;
          const y = p.source.y + (p.target.y - p.source.y) * p.progress;

          // Glowing pulse particle
          context.beginPath();
          context.arc(x, y, 2.5, 0, 2 * Math.PI);
          context.fillStyle = p.color;
          context.shadowBlur = 8;
          context.shadowColor = p.color;
          context.fill();
          context.shadowBlur = 0; // reset
        }
      }

      // 3. Draw Nodes (Agents and Tasks)
      nodes.forEach(d => {
        if (!d.x || !d.y) return;

        // Custom styling based on group
        let glowColor = "#a855f7"; // Agent purple
        if (d.group === "gateway") glowColor = "#3b82f6"; // blue
        else if (d.group === "task") glowColor = "#10b981"; // emerald

        if (d.status === "error") glowColor = "#ef4444"; // red

        // Draw node soft back-glow vector
        context.beginPath();
        context.arc(d.x, d.y, 16, 0, 2 * Math.PI);
        context.fillStyle = "rgba(0, 0, 0, 0.6)";
        context.fill();
        context.strokeStyle = "rgba(255, 255, 255, 0.08)";
        context.stroke();

        // Node center core
        context.beginPath();
        context.arc(d.x, d.y, 4, 0, 2 * Math.PI);
        context.fillStyle = glowColor;
        context.shadowBlur = 10;
        context.shadowColor = glowColor;
        context.fill();
        context.shadowBlur = 0; // reset

        // Label details below
        context.font = "8px monospace";
        context.fillStyle = "#9ca3af";
        context.textAlign = "center";
        context.fillText(d.name, d.x, d.y + 16);
      });

      animeId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animeId);
      clearInterval(spawnTimer);
      simulation.stop();
    };

  }, [telemetry]);

  return (
    <div className="bg-black/30 border border-white/5 rounded-xl p-4 flex flex-col justify-between h-[300px] relative overflow-hidden" ref={containerRef}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f0ff]/5 blur-2xl pointer-events-none" />
      
      <div className="flex justify-between items-center mb-1 relative z-10 shrink-0">
        <span className="text-[8.5px] font-black tracking-widest text-cyan-400 uppercase flex items-center gap-1.5">
          <Network size={11} />
          NEURAL_EXECUTION_FLOW_MAP
        </span>
        <span className="text-[7.5px] px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 font-mono font-bold uppercase">
          Dynamic Particle Mesh
        </span>
      </div>
      
      <p className="text-[10px] text-gray-400 mb-2 relative z-10 shrink-0">
        Trace active consensus voting threads and sub-tasks propagation mapped dynamically to aggregate network latency.
      </p>

      {/* D3 Canvas container */}
      <div className="flex-1 min-h-[160px] bg-black/50 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full" />
        
        {/* Real-time statisticsOverlay */}
        <div className="absolute bottom-2 left-2 bg-[#050510]/95 border border-cyan-500/20 rounded-lg p-2 font-mono text-[7.5px] text-gray-400 space-y-1 select-none z-10">
          <div className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            <span>Map Latency Weight: <strong className="text-white">{telemetry?.aggregated?.latency ? `${telemetry.aggregated.latency}ms` : "PENDING..."}</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-purple-400" />
            <span>Active Worker Paths: <strong className="text-white">{activeTaskCount} channels</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-400" />
            <span>Episodic Sync Quality: <strong className="text-white">{(telemetry?.aggregated?.stability ? telemetry.aggregated.stability * 100 : 99.8).toFixed(2)}%</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
