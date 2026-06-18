import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { 
  Network, 
  Cpu, 
  FileText, 
  Workflow as WorkflowIcon, 
  Wrench, 
  Clipboard, 
  HelpCircle, 
  Target, 
  BookOpen, 
  Compass, 
  Sparkles,
  GitBranch,
  RefreshCw,
  FolderLock,
  Grid,
  Zap,
  Clock,
  User as UserIcon,
  Search,
  Sliders,
  CheckCircle2
} from "lucide-react";

export interface OntologyNode extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  type: "Agent" | "Task" | "Project" | "Goal" | "Memory" | "Research" | "Document" | "Workflow" | "Tool" | "Decision" | "Event" | "User";
  properties: Record<string, any>;
  x?: number;
  y?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface OntologyLink extends d3.SimulationLinkDatum<OntologyNode> {
  source: string | OntologyNode;
  target: string | OntologyNode;
  relation: string;
  weight: number;
}

export default function OntologyVisualizer() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<OntologyNode | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [gravityStrength, setGravityStrength] = useState(-300);
  const [linkDistance, setLinkDistance] = useState(80);
  const [isCharging, setIsCharging] = useState(true);

  // Native Ontology Seed Data
  const initialNodes: OntologyNode[] = [
    // Agents
    { id: "A-Planner", name: "Supreme Planner CORE", type: "Agent", properties: { status: "ACTIVE", version: "v3.2", cognitiveLoad: "32%", lastAction: "Optimized Project Triangulation" } },
    { id: "A-Research", name: "Deep Research Node", type: "Agent", properties: { status: "ACTIVE", version: "v2.8", cognitiveLoad: "64%", lastAction: "Investigating SSM Stability" } },
    { id: "A-Builder", name: "Core Builder Instance", type: "Agent", properties: { status: "ACTIVE", version: "v4.0", cognitiveLoad: "12%", lastAction: "Evolving Sandbox Shields" } },
    { id: "A-Analyst", name: "Metrics Analyst Bot", type: "Agent", properties: { status: "IDLE", version: "v1.9", cognitiveLoad: "0%", lastAction: "Calculated SLA parameters" } },
    { id: "A-Executor", name: "Direct Action Runner", type: "Agent", properties: { status: "ACTIVE", version: "v3.0", cognitiveLoad: "45%", lastAction: "Executing subgrid balance" } },
    
    // Tasks
    { id: "T-Subgrid", name: "Calibrate Montreal Subgrid", type: "Task", properties: { priority: "HIGH", state: "EXECUTING", assignedTo: "A-Executor", completion: "45%" } },
    { id: "T-GDPR", name: "GDPR Article 89.2 Compliance Audit", type: "Task", properties: { priority: "CRITICAL", state: "COMPLETED", assignedTo: "A-Planner", completion: "100%" } },
    { id: "T-SSM", name: "Synthesize SSM Loss Matrix", type: "Task", properties: { priority: "NORMAL", state: "PLANNING", assignedTo: "A-Research", completion: "10%" } },
    { id: "T-Shield", name: "Crystallize Quantum Shields", type: "Task", properties: { priority: "HIGH", state: "PENDING", assignedTo: "A-Builder", completion: "0%" } },

    // Projects
    { id: "P-Nexus", name: "NEXUS OMEGA X Core Alpha", type: "Project", properties: { budget: "infinite", owner: "Sovereign_Controller", region: "Canada-East", status: "STABLE" } },
    { id: "P-Aeon", name: "Project AEON Grid Restoration", type: "Project", properties: { budget: "850K CAD", owner: "Community_Relief", region: "Quebec", status: "ACTIVE" } },

    // Goals
    { id: "G-Relief", name: "Alleviate Local Energy Debt", type: "Goal", properties: { metric: "Thermal efficiency > 95%", targetDate: "2026-12", status: "IN_PROGRESS" } },
    { id: "G-Sovereignty", name: "Achieve Sandbox Hermetic Isolation", type: "Goal", properties: { metric: "Zero leakage threshold", targetDate: "2026-06", status: "ACKNOWLEDGED" } },

    // Memory
    { id: "M-Leakage", name: "Anomalous Phase Phase Oscidation", type: "Memory", properties: { confidence: "98.2%", age: "3.2 Hours", type: "Episodic" } },

    // Research
    { id: "R-MCTS", name: "Infinite MCTS Guided Search Optimization", type: "Research", properties: { citations: "14", confidenceRating: "97.4%", status: "COMPLETED" } },

    // Document
    { id: "D-Policy", name: "GDPR L7 Sovereign Policy Charter", type: "Document", properties: { lastUpdated: "2026-06-16", section: "Article 89.2 ex-post" } },

    // Workflow
    { id: "W-Evolve", name: "Systemic Self-Optimizing Evolution", type: "Workflow", properties: { stepCount: 12, trigger: "Audit_Coherence_Failure", lastSuccess: "2.4m ago" } },

    // Tool
    { id: "X-D3", name: "D3 High-DPI Topology Mapper", type: "Tool", properties: { runtime: "V8-Native", type: "Vector Canvas" } },

    // Decision
    { id: "C-Trigger", name: "Isolate Segment B10", type: "Decision", properties: { reason: "Phase Oscillation drift", approvalLevel: "Supervisor_L4" } },

    // Event
    { id: "E-Heartbeat", name: "System-Wide Real-Time Synchronization", type: "Event", properties: { publisher: "Event_Bus", rate: "1500ms" } },

    // User
    { id: "U-Controller", name: "timash027@gmail.com (You)", type: "User", properties: { privilege: "Super_Controller", country: "Canada" } },
  ];

  const initialLinks: OntologyLink[] = [
    { source: "A-Executor", target: "T-Subgrid", relation: "executes", weight: 0.95 },
    { source: "A-Planner", target: "T-GDPR", relation: "executes", weight: 0.99 },
    { source: "A-Research", target: "T-SSM", relation: "executes", weight: 0.8 },
    { source: "A-Builder", target: "T-Shield", relation: "executes", weight: 0.9 },

    { source: "T-Subgrid", target: "G-Relief", relation: "supports", weight: 0.85 },
    { source: "T-Shield", target: "G-Sovereignty", relation: "supports", weight: 0.98 },
    { source: "T-GDPR", target: "G-Sovereignty", relation: "supports", weight: 0.95 },

    { source: "G-Relief", target: "P-Aeon", relation: "belongs", weight: 0.9 },
    { source: "G-Sovereignty", target: "P-Nexus", relation: "belongs", weight: 0.95 },

    { source: "P-Nexus", target: "E-Heartbeat", relation: "creates", weight: 0.75 },
    { source: "P-Aeon", target: "E-Heartbeat", relation: "creates", weight: 0.75 },

    { source: "M-Leakage", target: "R-MCTS", relation: "triggers", weight: 0.88 },
    { source: "C-Trigger", target: "W-Evolve", relation: "schedules", weight: 0.9 },
    { source: "D-Policy", target: "E-Heartbeat", relation: "defines", weight: 0.85 },

    { source: "U-Controller", target: "P-Nexus", relation: "administers", weight: 0.99 },
    { source: "A-Builder", target: "X-D3", relation: "utilizes", weight: 0.9 }
  ];

  // Helper colors based on node type
  const getTypeColor = (type: string) => {
    switch (type) {
      case "Agent": return "#00f0ff"; // neon cyan
      case "Task": return "#f59e0b"; // amber
      case "Project": return "#a855f7"; // purple
      case "Goal": return "#10b981"; // emerald
      case "Memory": return "#ec4899"; // pink
      case "Research": return "#6366f1"; // indigo
      case "Document": return "#0ea5e9"; // sky
      case "Workflow": return "#f97316"; // orange
      case "Tool": return "#8b5cf6"; // violet
      case "Decision": return "#ef4444"; // red/slate
      case "Event": return "#f43f5e"; // rose
      case "User": return "#3b82f6"; // blue
      default: return "#9ca3af";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Agent": return Cpu;
      case "Task": return Clipboard;
      case "Project": return Grid;
      case "Goal": return Target;
      case "Memory": return Sparkles;
      case "Research": return Compass;
      case "Document": return FileText;
      case "Workflow": return WorkflowIcon;
      case "Tool": return Wrench;
      case "Decision": return GitBranch;
      case "Event": return Zap;
      case "User": return UserIcon;
      default: return HelpCircle;
    }
  };

  // Filter & Search logic
  const filteredNodes = initialNodes.filter(node => {
    const matchesSearch = node.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          node.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          node.type.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === "ALL") return matchesSearch;
    if (activeFilter === "COGNITIVE") return ["Agent", "Task", "Project"].includes(node.type) && matchesSearch;
    return node.type.toUpperCase() === activeFilter && matchesSearch;
  });

  const nodeIds = new Set(filteredNodes.map(n => n.id));
  const filteredLinks = initialLinks.filter(l => {
    const sId = typeof l.source === "string" ? l.source : l.source.id;
    const tId = typeof l.target === "string" ? l.target : l.target.id;
    return nodeIds.has(sId) && nodeIds.has(tId);
  });

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth || 800;
    const height = 450;

    const svg = d3.select(svgRef.current)
      .attr("width", "100%")
      .attr("height", height);

    svg.selectAll("*").remove();

    // Arrow marker definition
    svg.append("defs").append("marker")
      .attr("id", "ontology-arrow")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 26) // custom clearance for circles
      .attr("refY", 0)
      .attr("markerWidth", 8)
      .attr("markerHeight", 8)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-4L9,0L0,4")
      .attr("fill", "rgba(255, 255, 255, 0.15)");

    const mainGroup = svg.append("g");

    // Enable Zoom & Pan Behavior
    const zoomBehavior = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.3, 3])
      .on("zoom", (event) => {
        mainGroup.attr("transform", event.transform);
      });

    svg.call(zoomBehavior);

    // Copy arrays for simulation input to avoid mutability issues
    const simNodes: OntologyNode[] = JSON.parse(JSON.stringify(filteredNodes));
    const simLinks: OntologyLink[] = JSON.parse(JSON.stringify(filteredLinks)).map((link: any) => ({
      source: link.source,
      target: link.target,
      relation: link.relation,
      weight: link.weight
    }));

    const simulation = d3.forceSimulation<OntologyNode>(simNodes)
      .force("link", d3.forceLink<OntologyNode, OntologyLink>(simLinks)
        .id(d => d.id)
        .distance(linkDistance)
      )
      .force("charge", d3.forceManyBody().strength(gravityStrength))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(28));

    // Links lines
    const link = mainGroup.append("g")
      .selectAll("line")
      .data(simLinks)
      .enter().append("line")
      .attr("stroke", "rgba(255, 255, 255, 0.08)")
      .attr("stroke-width", d => Math.max(1, d.weight * 2.5))
      .attr("stroke-dasharray", d => d.weight > 0.9 ? "none" : "3 3")
      .attr("marker-end", "url(#ontology-arrow)");

    // Link label annotations
    const linkText = mainGroup.append("g")
      .selectAll("text")
      .data(simLinks)
      .enter().append("text")
      .attr("font-size", "7.5px")
      .attr("font-family", "monospace")
      .attr("fill", "rgba(0, 240, 255, 0.35)")
      .attr("text-anchor", "middle")
      .text(d => d.relation);

    // Draggable behaviors
    const dragStarted = (event: any, d: OntologyNode) => {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    };

    const dragged = (event: any, d: OntologyNode) => {
      d.fx = event.x;
      d.fy = event.y;
    };

    const dragEnded = (event: any, d: OntologyNode) => {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    };

    const dragBehavior = d3.drag<SVGGElement, OntologyNode>()
      .on("start", dragStarted)
      .on("drag", dragged)
      .on("end", dragEnded);

    // Node container group
    const node = mainGroup.append("g")
      .selectAll(".node-group")
      .data(simNodes)
      .enter().append("g")
      .attr("class", "node-group")
      .call(dragBehavior as any)
      .on("click", (event, d) => {
        setSelectedNode(d);
        event.stopPropagation();
      });

    // Outer glow circles
    node.append("circle")
      .attr("r", 20)
      .attr("fill", d => getTypeColor(d.type))
      .attr("opacity", 0.05)
      .attr("class", "pulse-glow")
      .style("filter", "blur(4px)");

    // Main base circles
    node.append("circle")
      .attr("r", 15)
      .attr("fill", "#090d16")
      .attr("stroke", d => getTypeColor(d.type))
      .attr("stroke-width", 1.8)
      .attr("class", "node-base");

    // Render little icons / glyphs represented as text
    node.append("text")
      .attr("font-family", "system-ui")
      .attr("font-size", "14px")
      .attr("text-anchor", "middle")
      .attr("dy", "4px")
      .attr("fill", d => getTypeColor(d.type))
      .text(d => {
        // Simple letter representation for high durability
        return d.type.charAt(0);
      });

    // Label on bottom
    node.append("text")
      .attr("font-family", "monospace")
      .attr("font-size", "8.5px")
      .attr("fill", "rgba(255, 255, 255, 0.7)")
      .attr("text-anchor", "middle")
      .attr("dy", "28px")
      .text(d => d.name.length > 15 ? d.name.substring(0, 12) + "..." : d.name);

    // Simulation updates
    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as OntologyNode).x || 0)
        .attr("y1", d => (d.source as OntologyNode).y || 0)
        .attr("x2", d => (d.target as OntologyNode).x || 0)
        .attr("y2", d => (d.target as OntologyNode).y || 0);

      linkText
        .attr("x", d => (((d.source as OntologyNode).x || 0) + ((d.target as OntologyNode).x || 0)) / 2)
        .attr("y", d => (((d.source as OntologyNode).y || 0) + ((d.target as OntologyNode).y || 0)) / 2 - 4);

      node.attr("transform", d => `translate(${d.x || 0}, ${d.y || 0})`);
    });

    // Trigger cleanup
    return () => {
      simulation.stop();
    };
  }, [filteredNodes.length, filteredLinks.length, gravityStrength, linkDistance]);

  const SelectedIcon = selectedNode ? getTypeIcon(selectedNode.type) : HelpCircle;

  return (
    <div className="flex-1 flex flex-col gap-4 overflow-hidden relative">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 bg-black/40 border border-white/5 p-4 rounded-xl relative z-10">
        <div>
          <h3 className="text-sm font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-2">
            <Network size={15} />
            ONTOLOGY ENGINE VISUALIZER v3.0
          </h3>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1">
            Force-Directed Knowledge Graph connecting Core Agents, Tasks, and Project Entities
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Active Preset Tab filters */}
          {["ALL", "COGNITIVE", "AGENT", "TASK", "PROJECT", "GOAL", "MEMORY"].map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 border text-[8px] font-mono rounded-lg transition-all cursor-pointer font-extrabold uppercase ${activeFilter === f ? "border-[#00f0ff] bg-[#00f0ff]/10 text-[#00f0ff]" : "border-white/5 text-gray-400 hover:text-white"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 flex-1 min-h-[350px] overflow-hidden">
        
        {/* Graph Canvas */}
        <div 
          ref={containerRef}
          className="lg:col-span-3 panel-container bg-black/60 border border-white/5 rounded-2xl relative overflow-hidden flex flex-col items-stretch min-h-[350px]"
        >
          <div className="absolute top-3 left-3 bg-black/70 border border-white/5 px-2 py-1.5 rounded-lg text-[8px] font-mono text-gray-500 flex items-center gap-1.5 z-10 uppercase select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            <span>Topological nodes: {filteredNodes.length}</span>
            <span className="text-gray-700">|</span>
            <span>Active relations: {filteredLinks.length}</span>
          </div>

          {/* D3 Simulation Parameter Controllers */}
          <div className="absolute top-3 right-3 bg-black/70 border border-white/5 p-2 rounded-xl text-[8px] font-mono text-gray-400 flex flex-col gap-2 z-10 w-44 select-none">
            <div className="flex justify-between items-center text-[7px] text-gray-500 uppercase font-black">
              <span>PHYSICS REGULATION</span>
              <Sliders size={10} className="text-[#00f0ff]" />
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between text-[7px]">
                <span>LINK DISTANCE:</span>
                <span className="text-white">{linkDistance}px</span>
              </div>
              <input 
                type="range" 
                min={40} 
                max={150} 
                value={linkDistance} 
                onChange={e => setLinkDistance(Number(e.target.value))}
                className="w-full accent-[#00f0ff] h-1" 
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[7px]">
                <span>GRAVITY STRENGTH:</span>
                <span className="text-white">{gravityStrength}</span>
              </div>
              <input 
                type="range" 
                min={-600} 
                max={-100} 
                value={gravityStrength} 
                onChange={e => setGravityStrength(Number(e.target.value))}
                className="w-full accent-[#00f0ff] h-1" 
              />
            </div>
          </div>

          {/* Canvas SVG */}
          <svg ref={svgRef} className="flex-1 cursor-grab active:cursor-grabbing w-full h-full bg-[#03060f]/60 rounded-2xl" />

          {/* Quick instructions HUD code footer */}
          <div className="p-3 bg-black/30 border-t border-white/5 text-[8px] font-mono text-gray-500 flex items-center justify-between uppercase">
            <span>Scroll wheel zooms. Click & drag nodes to mutate physical projection.</span>
            <div className="flex items-center gap-2">
              <span className="text-[#00f0ff]">● Agent</span>
              <span className="text-[#f59e0b]">● Task</span>
              <span className="text-[#a855f7]">● Project</span>
              <span className="text-[#10b981]">● Goal</span>
            </div>
          </div>
        </div>

        {/* Selected Entity Inspector Panel */}
        <div className="panel-container bg-black/60 border border-white/5 rounded-2xl p-5 space-y-4 flex flex-col overflow-y-auto custom-scrollbar">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Search size={14} className="text-[#00f0ff]" />
            <span className="text-[10px] font-black tracking-widest text-white uppercase">ENTITY SEARCH & INSPECTOR</span>
          </div>

          <div className="relative">
            <input 
              type="text"
              placeholder="SEARCH TOPOLOGY..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 outline-none focus:border-[#00f0ff]"
            />
          </div>

          {selectedNode ? (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-xl flex items-center gap-3">
                  <div className="p-2.5 bg-black border rounded-lg" style={{ color: getTypeColor(selectedNode.type), borderColor: getTypeColor(selectedNode.type) + "30" }}>
                    <SelectedIcon size={18} />
                  </div>
                  <div>
                    <span className="text-[7.5px] font-mono uppercase font-black px-1.5 py-0.5 border rounded-md" style={{ color: getTypeColor(selectedNode.type), borderColor: getTypeColor(selectedNode.type) + "30", backgroundColor: getTypeColor(selectedNode.type) + "10" }}>
                      {selectedNode.type}
                    </span>
                    <h4 className="text-xs font-black text-white mt-1 uppercase tracking-wider">{selectedNode.name}</h4>
                    <span className="text-[8px] font-mono text-gray-500 block mt-0.5">{selectedNode.id}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[8px] font-black uppercase tracking-wider text-gray-500 block">PROPERTIES / META DATA:</span>
                  <div className="bg-black/80 border border-white/5 rounded-xl p-3 divide-y divide-white/[0.05] text-[9.5px] font-mono select-text">
                    {Object.entries(selectedNode.properties).map(([key, val]) => (
                      <div key={key} className="flex justify-between py-1.5 first:pt-0 last:pb-0">
                        <span className="text-gray-500 uppercase">{key}:</span>
                        <span className="text-white font-extrabold text-right truncate max-w-[150px]">{String(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                <button 
                  onClick={() => {
                    const desc = `Inspected and traced connections for ${selectedNode.name} (${selectedNode.id}).`;
                    fetch("/api/system/log", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ message: desc, level: "SUCCESS" })
                    }).catch(() => {});
                  }}
                  className="w-full py-2.5 bg-[#00f0ff] hover:bg-white text-black text-[9px] font-black uppercase tracking-widest rounded-xl transition-all shadow-[0_0_10px_rgba(0,240,255,0.1)]"
                >
                  AUDIT ENTITY LINEAGE
                </button>
                <button 
                  onClick={() => setSelectedNode(null)}
                  className="w-full py-2 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white text-[8px] font-mono uppercase tracking-widest rounded-lg transition-all"
                >
                  DESELECT NODE
                </button>
              </div>

            </div>
          ) : (
            <div className="flex-grow flex flex-col justify-center items-center text-center p-6 border border-dashed border-white/5 rounded-2xl bg-black/10">
              <Compass size={24} className="text-gray-600 animate-spin-slow mb-2" />
              <div className="text-[9px] font-black uppercase text-gray-400">INSPECTION PENDING</div>
              <p className="text-[8px] text-gray-600 uppercase mt-1 leading-normal max-w-[160px]">
                Click any active node in the force layout graph to drill down into structural parameters.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
