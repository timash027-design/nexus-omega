import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Network, Tag, Brain, HelpCircle, Server, Activity, Sliders, Zap } from "lucide-react";

// --- Node & Link Definitions ---
export interface SemanticNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  type: "task" | "insight" | "agent" | "gate";
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
  value?: number;
  details?: string;
  timestamp: number;
}

export interface SemanticLink extends d3.SimulationLinkDatum<SemanticNode> {
  source: string | SemanticNode;
  target: string | SemanticNode;
  relation: string;
  weight: number;
}

export default function SemanticMemoryGraph({ telemetry = [] }: { telemetry?: any[] }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<SemanticNode | null>(null);
  const [activeTheme, setActiveTheme] = useState<"cosmic" | "aurora">("cosmic");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // D3 simulation ref for update
  const simRef = useRef<d3.Simulation<SemanticNode, SemanticLink> | null>(null);

  // Multi-modal knowledge seeds
  const initialNodes: SemanticNode[] = [
    { id: "task-01", label: "GDPR L10 Sandbox Cleanse", type: "task", value: 16, details: "Wiped all residual session state in strict compliance with Article 89.2 ex-post safety bounds.", timestamp: Date.now() - 3600000 },
    { id: "task-02", label: "ToT Pathway Exploration", type: "task", value: 18, details: "Explored branches for organic polymer synthesis under high-molecular catenation model.", timestamp: Date.now() - 1800000 },
    { id: "task-03", label: "Dynamic Grid Mitigation", type: "task", value: 14, details: "Calibrated peak loading scenarios for Munich and Montreal subgrid power structures.", timestamp: Date.now() - 900000 },
    { id: "insight-01", label: "SSM Linear context stability", type: "insight", value: 24, details: "Established context stability with linear temporal scaling over standard quadratic attention overhead.", timestamp: Date.now() - 300000 },
    { id: "insight-02", label: "MCTS heuristic convergence", type: "insight", value: 20, details: "Inference search converged with optimal reward threshold of 0.88 on Conjugated Double Bonds branch.", timestamp: Date.now() - 120000 },
    { id: "insight-03", label: "RLAIF safety score: 99.4%", type: "insight", value: 22, details: "Constitutional audit flagged and auto-aligned unpermitted container breakout attempt inputs.", timestamp: Date.now() - 60000 },
    { id: "agent-planner", label: "Executive Planner-L7", type: "agent", value: 28, details: "Highest priority logical orchestrator allocating tokens across active tasks.", timestamp: Date.now() },
    { id: "agent-coder", label: "Sovereign Coder-SSM", type: "agent", value: 26, details: "Mamba-driven autonomous code formulator.", timestamp: Date.now() },
    { id: "agent-critic", label: "Constitutional Expert", type: "agent", value: 24, details: "Feedback auditor enforcing security charters.", timestamp: Date.now() },
    { id: "gate-vector", label: "Durable Semantic Store", type: "gate", value: 20, details: "Long-term vector database maintaining historical stability state mappings.", timestamp: Date.now() }
  ];

  // Search/Filter logic for nodes
  const filteredNodes = [...initialNodes, ...telemetry].filter(n => 
    n.label.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.details?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const initialLinks: SemanticLink[] = [
    { source: "agent-planner", target: "task-02", relation: "dispatched", weight: 0.9 },
    { source: "agent-planner", target: "task-03", relation: "dispatched", weight: 0.8 },
    { source: "agent-coder", target: "task-01", relation: "evaluates", weight: 0.95 },
    { source: "agent-coder", target: "task-02", relation: "synthesizes", weight: 0.85 },
    { source: "task-02", target: "insight-02", relation: "yielded", weight: 0.9 },
    { source: "task-01", target: "insight-03", relation: "verifiedBy", weight: 0.99 },
    { source: "task-03", target: "insight-01", relation: "optimizedWith", weight: 0.75 },
    { source: "agent-critic", target: "insight-03", relation: "enforces", weight: 0.98 },
    { source: "insight-02", target: "gate-vector", relation: "persistedTo", weight: 0.8 },
    { source: "insight-01", target: "gate-vector", relation: "persistedTo", weight: 0.85 }
  ];

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 600;
    const height = 340;

    // Clear previous elements
    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height);
    
    svg.selectAll("*").remove();

    // Create main svg group for zoom/pan
    const g = svg.append("g");

    // Add marker definitions for link arrows
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 22) // Space from actual target center
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "rgba(255, 255, 255, 0.25)");

    // Clone data
    const nodes: SemanticNode[] = JSON.parse(JSON.stringify(filteredNodes));
    const links: SemanticLink[] = JSON.parse(JSON.stringify(initialLinks)).filter((l: SemanticLink) => 
      nodes.find(n => n.id === (l.source as SemanticNode).id || n.id === (l.source as string)) &&
      nodes.find(n => n.id === (l.target as SemanticNode).id || n.id === (l.target as string))
    );

    // Force simulation setup
    const simulation = d3.forceSimulation<SemanticNode>(nodes)
      .force("link", d3.forceLink<SemanticNode, SemanticLink>(links)
        .id(d => d.id)
        .distance(50)
      )
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(25))
      // Clustering force
      .force("typeX", d3.forceX((d: SemanticNode) => {
        if (d.type === "agent") return width * 0.2;
        if (d.type === "task") return width * 0.8;
        return width / 2;
      }).strength(0.05))
      .force("typeY", d3.forceY((d: SemanticNode) => {
        if (d.type === "insight") return height * 0.8;
        return height * 0.5;
      }).strength(0.05));

    // Draw link lines
    const linkGroup = g.append("g")
      .selectAll("line")
      .data(links)
      .enter().append("line")
      .attr("stroke", "rgba(255, 255, 255, 0.08)")
      .attr("stroke-width", d => Math.max(1, d.weight * 2.5))
      .attr("marker-end", "url(#arrowhead)");

    // Draw link label paths
    const linkLabelGroup = g.append("g")
      .selectAll("text")
      .data(links)
      .enter().append("text")
      .attr("font-size", "7.5px")
      .attr("font-family", "monospace")
      .attr("fill", "rgba(255, 255, 255, 0.25)")
      .attr("text-anchor", "middle")
      .text(d => d.relation);

    // Draggable behavior
    const drag = (sim: d3.Simulation<SemanticNode, undefined>) => {
      function dragstarted(event: any, d: SemanticNode) {
        if (!event.active) sim.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      }
      function dragged(event: any, d: SemanticNode) {
        d.fx = event.x;
        d.fy = event.y;
      }
      function dragended(event: any, d: SemanticNode) {
        if (!event.active) sim.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      }
      return d3.drag<SVGGElement, SemanticNode>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    };

    // Draw node containers
    const nodeGroup = g.append("g")
      .selectAll("g")
      .data(nodes)
      .enter().append("g")
      .attr("class", "node-group")
      .style("cursor", "crosshair")
      .attr("opacity", d => Math.max(0.1, Math.min(1, 1 - (Date.now() - d.timestamp) / 3600000))) // FADE IN BASED ON TIMESTAMP
      .call(drag(simulation) as any)
      .on("click", (event: any, d: SemanticNode) => {
        setSelectedNode(d);
        // Highlight active connections
        nodeGroup.selectAll("circle")
          .attr("stroke", (n: any) => n.id === d.id ? "#00f0ff" : "rgba(255,255,255,0.1)")
          .attr("stroke-width", (n: any) => n.id === d.id ? 2 : 1);
      });

    // Node glyph properties
    const getNodeStyles = (type: string) => {
      switch (type) {
        case "agent": return { color: "#a855f7", glow: "rgba(168,85,247,0.3)" };
        case "task": return { color: "#00f0ff", glow: "rgba(0,240,255,0.3)" };
        case "insight": return { color: "#10b981", glow: "rgba(16,185,129,0.3)" };
        case "gate": return { color: "#3b82f6", glow: "rgba(59,130,246,0.3)" };
        default: return { color: "#6b7280", glow: "none" };
      }
    };

    // Draw glow circles background
    nodeGroup.append("circle")
      .attr("r", d => (d.value || 15) + 4)
      .attr("fill", "transparent")
      .attr("stroke", d => getNodeStyles(d.type).color)
      .attr("stroke-opacity", 0.3)
      .attr("stroke-width", 1.5);

    // Draw main solid node circle
    nodeGroup.append("circle")
      .attr("r", d => d.value || 15)
      .attr("fill", "#05050c")
      .attr("stroke", d => getNodeStyles(d.type).color)
      .attr("stroke-width", 1);

    // Draw inner status indicator
    nodeGroup.append("circle")
      .attr("r", 3)
      .attr("fill", d => getNodeStyles(d.type).color);

    // Add labels text
    nodeGroup.append("text")
      .attr("dy", d => (d.value || 15) + 14)
      .attr("text-anchor", "middle")
      .attr("font-size", "8px")
      .attr("font-family", "monospace")
      .attr("font-weight", "bold")
      .attr("fill", "#e5e7eb")
      .text(d => d.label);

    // Simulation updates on tick
    simulation.on("tick", () => {
      // Filtering effect
      const query = searchQuery.toLowerCase();
      nodeGroup.attr("opacity", (n: SemanticNode) => {
        if (!query) return Math.max(0.1, Math.min(1, 1 - (Date.now() - n.timestamp) / 3600000));
        return n.label.toLowerCase().includes(query) || n.details?.toLowerCase().includes(query) ? 1 : 0.1;
      });
      linkGroup
        .attr("x1", d => (d.source as SemanticNode).x ?? 0)
        .attr("y1", d => (d.source as SemanticNode).y ?? 0)
        .attr("x2", d => (d.target as SemanticNode).x ?? 0)
        .attr("y2", d => (d.target as SemanticNode).y ?? 0)
        .attr("opacity", d => {
          if (!query) return 1;
          const s = d.source as SemanticNode;
          const t = d.target as SemanticNode;
          return (s.label.toLowerCase().includes(query) || s.details?.toLowerCase().includes(query)) && 
                 (t.label.toLowerCase().includes(query) || t.details?.toLowerCase().includes(query)) ? 1 : 0.05;
        });

      linkLabelGroup
        .attr("x", d => {
          const s = d.source as SemanticNode;
          const t = d.target as SemanticNode;
          return ((s.x ?? 0) + (t.x ?? 0)) / 2;
        })
        .attr("y", d => {
          const s = d.source as SemanticNode;
          const t = d.target as SemanticNode;
          return ((s.y ?? 0) + (t.y ?? 0)) / 2 - 4;
        })
        .attr("opacity", d => {
            if (!query) return 1;
            const s = d.source as SemanticNode;
            const t = d.target as SemanticNode;
            return (s.label.toLowerCase().includes(query) || s.details?.toLowerCase().includes(query)) && 
                   (t.label.toLowerCase().includes(query) || t.details?.toLowerCase().includes(query)) ? 1 : 0.05;
        });
      nodeGroup
        .attr("transform", d => `translate(${d.x ?? 0}, ${d.y ?? 0})`);
    });

    return () => {
      simulation.stop();
    };
  }, [activeTheme, telemetry]);

  return (
    <div className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 flex flex-col gap-4" ref={containerRef}>
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Network className="text-emerald-400" size={15} />
          <span className="text-[9.5px] font-mono font-black text-emerald-400 uppercase tracking-widest">
            Semantic Memory Graph [Processed Tasks / Agent Insights]
          </span>
          {/* Search Bar */}
          <input 
            type="text"
            placeholder="FILTER NODES..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ml-4 px-2 py-0.5 bg-black/50 border border-white/5 rounded text-[8px] text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-emerald-500/50"
          />
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTheme(activeTheme === "cosmic" ? "aurora" : "cosmic")} 
            className="px-2 py-1 bg-white/5 border border-white/5 hover:border-emerald-500/20 rounded font-mono text-[7px] text-gray-400 hover:text-white uppercase"
          >
            GRID: {activeTheme.toUpperCase()}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Graph rendering workspace */}
        <div className="md:col-span-8 bg-black/60 border border-white/5 rounded-xl h-[340px] relative overflow-hidden flex items-center justify-center">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          
          <svg ref={svgRef} className="w-full h-full relative z-10" />
          
          <div className="absolute bottom-2.5 right-2.5 p-2 bg-black/80 border border-white/5 rounded-lg flex flex-wrap gap-3 pointer-events-none text-[6.5px] font-mono select-none">
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff]" /> Task</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" /> Insight</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#a855f7]" /> Agent</span>
            <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]" /> Cache/Gate</span>
          </div>
        </div>

        {/* Selected element details or telemetry logs */}
        <div className="md:col-span-4 bg-white/2 border border-white/5 p-4 rounded-xl flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block border-b border-white/5 pb-1">
              Topological Metadata Readout
            </span>

            {selectedNode ? (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full`} style={{ 
                    backgroundColor: selectedNode.type === "agent" ? "#a855f7" : selectedNode.type === "task" ? "#00f0ff" : selectedNode.type === "insight" ? "#10b981" : "#3b82f6" 
                  }} />
                  <span className="text-[10px] font-mono font-black text-white uppercase">{selectedNode.label}</span>
                </div>
                <div className="bg-black/60 p-2.5 rounded border border-white/5 text-[9px] font-mono text-gray-400 space-y-1">
                  <div><span className="text-gray-500">ID:</span> {selectedNode.id}</div>
                  <div><span className="text-gray-500">TYPE:</span> <span className="uppercase text-emerald-400 font-bold">{selectedNode.type}</span></div>
                  <div><span className="text-gray-500">BOUNDS:</span> GDPR Approved ex-post</div>
                </div>
                <p className="text-[9px] text-gray-300 leading-relaxed font-semibold italic bg-black/30 p-2.5 border border-white/5 rounded">
                  "{selectedNode.details}"
                </p>
              </div>
            ) : (
              <div className="text-center py-10 text-gray-500 font-mono text-[8PX] uppercase space-y-1">
                <Brain className="text-gray-600 mx-auto mb-2 animate-pulse" size={18} />
                <span>Hover & drag nodes inside</span>
                <span>force space to retrieve telemetry.</span>
              </div>
            )}
          </div>

          <div className="border-t border-white/5 pt-3.5 space-y-2 font-mono text-[8px] text-gray-500">
            <div className="flex justify-between">
              <span>ACTIVE COHESION INDEX:</span>
              <span className="text-emerald-400 font-bold">100% SECURE</span>
            </div>
            <div className="flex justify-between">
              <span>FORCE ATTRACTIVITY G:</span>
              <span className="text-white">-280 charges</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
