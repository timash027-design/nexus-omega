import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GitBranch, 
  Tag, 
  Play, 
  Search, 
  Cpu, 
  Activity, 
  HelpCircle, 
  Plus, 
  AlertTriangle,
  RefreshCw,
  GitCommit,
  Network,
  Share2,
  Sliders,
  CheckCircle2,
  Compass
} from "lucide-react";
import { api } from "../lib/api";
import SemanticMemoryGraph from "./SemanticMemoryGraph";

interface GraphNode {
  id: string;
  name: string;
  type: "Agent" | "User" | "Capability" | "Task" | "Goal" | "Document" | "Decision" | "Tool" | "Service" | "Project" | "Knowledge" | "Event";
  properties: Record<string, any>;
}

interface GraphLink {
  source: string;
  target: string;
  type: string;
  weight: number;
}

export default function KnowledgeGraphExplorer() {
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [links, setLinks] = useState<GraphLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Selected Nodes for Path Travel
  const [startNodeId, setStartNodeId] = useState("");
  const [endNodeId, setEndNodeId] = useState("");
  const [traveledPaths, setTraveledPaths] = useState<any[]>([]);
  const [pathLoading, setPathLoading] = useState(false);

  // Selected Node for Cascade/Causal Impact
  const [impactNodeId, setImpactNodeId] = useState("");
  const [impactResult, setImpactResult] = useState<any>(null);
  const [impactLoading, setImpactLoading] = useState(false);

  // Form to inject a new node
  const [showAddNode, setShowAddNode] = useState(false);
  const [nodeId, setNodeId] = useState("");
  const [nodeName, setNodeName] = useState("");
  const [nodeType, setNodeType] = useState<GraphNode["type"]>("Knowledge");
  const [nodePropsStr, setNodePropsStr] = useState("");

  // Form to inject a new edge/relation
  const [showAddEdge, setShowAddEdge] = useState(false);
  const [edgeSource, setEdgeSource] = useState("");
  const [edgeTarget, setEdgeTarget] = useState("");
  const [edgeType, setEdgeType] = useState<any>("depends_on");
  const [edgeWeight, setEdgeWeight] = useState(0.8);

  const fetchGraphContext = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getGraphContext();
      if (res.success && res.graph) {
        setNodes(res.graph.nodes || []);
        setLinks(res.graph.links || []);
      }
    } catch (err) {
      console.error("Failed to load graph context:", err);
      setError("Unable to sync local topological context.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraphContext();
  }, []);

  // Sync Node
  const handleAddNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nodeId.trim() || !nodeName.trim()) return;

    try {
      let parsedProps = {};
      try {
        if (nodePropsStr.trim()) parsedProps = JSON.parse(nodePropsStr);
      } catch {
        parsedProps = { note: nodePropsStr };
      }

      const res = await api.syncGraphEntity({
        id: nodeId.toUpperCase(),
        name: nodeName,
        type: nodeType,
        properties: parsedProps
      });

      if (res.success) {
        setNodeId("");
        setNodeName("");
        setNodePropsStr("");
        setShowAddNode(false);
        fetchGraphContext();
        await api.logAction(`Topological matrix updated: Added node ${res.entity.id} [${res.entity.type}]`, "SUCCESS");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Sync Edge
  const handleAddEdge = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!edgeSource.trim() || !edgeTarget.trim()) return;

    try {
      const res = await api.syncGraphRelationship({
        fromId: edgeSource.toUpperCase(),
        toId: edgeTarget.toUpperCase(),
        type: edgeType,
        weight: Number(edgeWeight)
      });

      if (res.success) {
        setEdgeSource("");
        setEdgeTarget("");
        setShowAddEdge(false);
        fetchGraphContext();
        await api.logAction(`Topological link registered: ${edgeSource} -> ${edgeTarget} [${edgeType}]`, "SUCCESS");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Traversal Pathfinding
  const handleSearchPath = async () => {
    if (!startNodeId.trim() || !endNodeId.trim()) return;
    setPathLoading(true);
    try {
      const res = await api.getGraphPath(startNodeId.toUpperCase(), endNodeId.toUpperCase(), 3);
      if (res.success && res.paths) {
        setTraveledPaths(res.paths);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPathLoading(false);
    }
  };

  // Cascade/Causal Impact
  const handleEvaluateImpact = async () => {
    if (!impactNodeId.trim()) return;
    setImpactLoading(true);
    try {
      const res = await api.getGraphImpact(impactNodeId.toUpperCase());
      if (res.success) {
        setImpactResult(res);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setImpactLoading(false);
    }
  };

  const getNodeColor = (type: string) => {
    switch (type) {
      case "Agent": return "bg-[#00f0ff] border-[#00f0ff]/30 text-white shadow-[0_0_8px_#00f0ff]";
      case "User": return "bg-blue-500 border-blue-500/30 text-white";
      case "Task": return "bg-amber-500 border-amber-500/30 text-white";
      case "Decision": return "bg-purple-500 border-purple-500/30 text-white";
      case "Knowledge": return "bg-emerald-500 border-emerald-500/30 text-white";
      default: return "bg-gray-600 border-white/5 text-gray-300";
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-6 p-1 relative z-10 w-full min-h-0">
      
      {/* 3D Force-Directed Semantic Memory Graph */}
      <SemanticMemoryGraph />
      
      {/* Topology Map and Traversal Center splits */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start min-h-0">
        
        {/* Col 1 & 2: Local Graph Network Visualization HUD & Node inventory */}
        <div className="xl:col-span-2 space-y-6">
          <div className="panel-container p-5 bg-black/60 border border-white/5 rounded-2xl flex flex-col min-h-[300px]">
            <div className="flex justify-between items-center border-b border-white/5 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <Network className="text-[#00f0ff] animate-pulse" size={16} />
                <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase">SYSTEM TOPOLOGY GRID GRAPH</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setShowAddNode(true)}
                  className="px-3 py-1.5 bg-white/5 hover:bg-[#00f0ff]/10 text-white hover:text-[#00f0ff] border border-white/5 hover:border-[#00f0ff]/20 text-[8px] font-mono rounded-lg uppercase tracking-widest cursor-pointer"
                >
                  Sync Node
                </button>
                <button 
                  onClick={() => setShowAddEdge(true)}
                  className="px-3 py-1.5 bg-white/5 hover:bg-[#00f0ff]/10 text-white hover:text-[#00f0ff] border border-white/5 hover:border-[#00f0ff]/20 text-[8px] font-mono rounded-lg uppercase tracking-widest cursor-pointer"
                >
                  Sync Link
                </button>
              </div>
            </div>

            {/* Interactive schematic representation of current active nodes */}
            <div className="flex-1 flex flex-col gap-4">
              {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center gap-2 py-12 text-gray-500">
                  <RefreshCw className="animate-spin text-[#00f0ff]" size={20} />
                  <span className="text-[9px] font-mono">LOADING_TOPOLOGICAL_SEEDS...</span>
                </div>
              ) : nodes.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-gray-600 font-mono text-[9px] uppercase py-10">
                  Topological registry currently blank. Use forms to populate elements.
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Dynamic Nodes row */}
                  <div>
                    <span className="text-[8px] text-gray-500 font-black uppercase tracking-widest block mb-2 px-1">COMMITTED GRAPH ELEMENTS:</span>
                    <div className="flex flex-wrap gap-2.5 max-h-[160px] overflow-y-auto custom-scrollbar p-1">
                      {nodes.map(node => (
                        <div 
                          key={node.id} 
                          className={`p-2.5 rounded-xl border flex flex-col gap-1 text-[10px] max-w-[160px] cursor-help relative group bg-black/80 hover:scale-[1.03] transition-all`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <span className={`w-1.5 h-1.5 rounded-full ${getNodeColor(node.type)}`} />
                            <span className="font-extrabold text-white uppercase tracking-tight">{node.name}</span>
                          </div>
                          <span className="text-[8px] font-mono text-gray-500 uppercase">{node.id}</span>
                          <span className="text-[7px] text-gray-400 font-normal truncate mt-0.5">
                            {JSON.stringify(node.properties || {})}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active relationships list */}
                  <div className="pt-2">
                    <span className="text-[8px] text-gray-500 font-black uppercase tracking-widest block mb-1.5 px-1">STRENGTH ALIGNED EDGES:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-[120px] overflow-y-auto custom-scrollbar p-1">
                      {links.map((link, i) => (
                        <div key={i} className="p-2 border border-white/5 bg-black/20 rounded-lg text-[9px] flex items-center justify-between font-mono">
                          <span className="text-gray-400 truncate max-w-[60px]">{link.source}</span>
                          <span className="text-[#00f0ff] shrink-0 text-[8px] p-0.5 px-1 bg-[#00f0ff]/5 border border-[#00f0ff]/10 rounded font-bold uppercase mx-1">
                            -{link.type}-{(link.weight * 10).toFixed(0)}V
                          </span>
                          <span className="text-gray-400 truncate max-w-[60px]">{link.target}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* TRAVERSAL PATH Traveler console */}
          <div className="panel-container p-5 bg-black/60 border border-white/5 rounded-2xl">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
              <Compass className="text-[#00f0ff]" size={16} />
              <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase">LOGICAL PATH TRAVERSAL ROADMAP</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">STARTING KEY ID</label>
                <input 
                  type="text" 
                  placeholder="E.G., AGENT-01"
                  value={startNodeId}
                  onChange={(e) => setStartNodeId(e.target.value)}
                  className="w-full bg-black border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#00f0ff]"
                />
              </div>
              <div>
                <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">TARGET KEY ID</label>
                <input 
                  type="text" 
                  placeholder="E.G., TASK-102"
                  value={endNodeId}
                  onChange={(e) => setEndNodeId(e.target.value)}
                  className="w-full bg-black border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#00f0ff]"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleSearchPath}
                  disabled={pathLoading || !startNodeId || !endNodeId}
                  className="w-full h-10.5 bg-[#00f0ff] hover:bg-white text-black font-black uppercase text-[9px] tracking-widest rounded-xl shadow-[0_0_12px_rgba(0,240,255,0.2)] cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {pathLoading ? (
                    <RefreshCw size={12} className="animate-spin" />
                  ) : (
                    <Play size={12} />
                  )}
                  <span>TRAVERSE_topography</span>
                </button>
              </div>
            </div>

            {/* Travel Roadmap results */}
            <div className="space-y-3">
              {traveledPaths.length > 0 && (
                <div className="border border-[#00f0ff]/10 p-4 rounded-xl bg-black/40 space-y-3">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#00f0ff] block">ROUTING CONVEX PATHS DETECTED:</span>
                  {traveledPaths.map((p, idx) => (
                    <div key={idx} className="space-y-1.5 border-b border-white/5 last:border-0 pb-2.5 last:pb-0">
                      <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar py-1">
                        {p.nodes?.map((node: any, i: number) => (
                          <React.Fragment key={i}>
                            {i > 0 && <span className="text-gray-600 text-xs text-center shrink-0">→</span>}
                            <div className="bg-white/5 border border-white/5 rounded px-2 py-1 text-[9px] font-mono text-gray-300 uppercase shrink-0">
                              {node.name} ({node.id})
                            </div>
                          </React.Fragment>
                        ))}
                      </div>
                      <div className="text-[8px] font-mono text-gray-500 uppercase leading-none">
                        Hop Length: {p.length} | Linkage sequence: {p.edges?.join(", ")}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Col 3: Downstream Cascade Risk / Causal Impact analysis */}
        <div className="space-y-6">
          <div className="panel-container p-5 bg-black/60 border border-white/5 rounded-2xl relative">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
              <AlertTriangle className="text-amber-500 animate-pulse" size={16} />
              <span className="text-[10px] font-black tracking-widest text-white uppercase">CAUSAL DOWNSTREAM RISK EVALUATION</span>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">TARGET EVALUATION SOURCE NODE</label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="E.G., AGENT-01"
                    value={impactNodeId}
                    onChange={(e) => setImpactNodeId(e.target.value)}
                    className="flex-1 bg-black border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#00f0ff]"
                  />
                  <button
                    onClick={handleEvaluateImpact}
                    disabled={impactLoading || !impactNodeId}
                    className="px-4 bg-amber-500/10 hover:bg-amber-500 hover:text-black border border-amber-500/20 text-amber-500 hover:border-amber-500 text-[9px] font-black uppercase rounded-xl transition-colors cursor-pointer"
                  >
                    TEST
                  </button>
                </div>
              </div>

              {/* Impact analysis results panels */}
              {impactResult && (
                <div className="border border-amber-500/20 p-4 rounded-xl bg-black/40 space-y-4.5 font-mono">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-500 font-bold uppercase">CASCADE RATING:</span>
                    <span className={`font-black p-1 px-2 rounded ${impactResult.riskRating === 'HIGH' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                      {impactResult.riskRating}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-500 font-bold uppercase">AFFECTED MULTIPLIER:</span>
                    <span className="text-white">{(impactResult.impactScore * 100).toFixed(0)}%</span>
                  </div>

                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-500 font-bold uppercase">AFFECTED SECTOR COUNT:</span>
                    <span className="text-white underline">{impactResult.cascadeCount} units</span>
                  </div>

                  {impactResult.impactedSectors?.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[8px] text-gray-500 font-black tracking-widest block uppercase">DOWNSTREAM DEPENDENT ELEMENTS:</span>
                      <div className="space-y-1.5 max-h-[120px] overflow-y-auto custom-scrollbar">
                        {impactResult.impactedSectors.map((sector: any, idx: number) => (
                          <div key={idx} className="p-1 px-2 border border-white/5 rounded text-[8px] flex justify-between uppercase">
                            <span className="text-white truncate max-w-[100px]">{sector.name} [Type: {sector.type}]</span>
                            <span className="text-amber-500 truncate max-w-[80px]">via {sector.triggerCause}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Synergistic modal forms for node/edge creations */}
      <AnimatePresence>
        {showAddNode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="panel-container w-full max-w-md bg-black border border-white/10 p-6 rounded-2xl relative"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-[#00f0ff]">SYNC TOPOLOGICAL NODE</span>
                <button onClick={() => setShowAddNode(false)} className="text-gray-500 hover:text-white text-lg font-mono cursor-pointer">&times;</button>
              </div>

              <form onSubmit={handleAddNode} className="space-y-4">
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">NODE UNIQUE ID *</label>
                  <input 
                    type="text" 
                    placeholder="E.G., AGENT-04"
                    value={nodeId}
                    onChange={(e) => setNodeId(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-4.5 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">NODE CLASSIFICATION TYPE</label>
                  <select 
                    value={nodeType}
                    onChange={(e: any) => setNodeType(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-3 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                  >
                    {["Agent", "User", "Capability", "Task", "Goal", "Document", "Decision", "Tool", "Service", "Project", "Knowledge", "Event"].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">NODE DISPLAY NAME *</label>
                  <input 
                    type="text" 
                    placeholder="E.G., Scribe Memory Eng"
                    value={nodeName}
                    onChange={(e) => setNodeName(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-4.5 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">NODE PROPERTIES (JSON FORMAT OR SUMMARY)</label>
                  <textarea 
                    rows={3}
                    placeholder='{"status": "ACTIVE", "weight": 0.85}'
                    value={nodePropsStr}
                    onChange={(e) => setNodePropsStr(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl p-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowAddNode(false)}
                    className="px-5 py-3 border border-white/5 rounded-xl text-[10px] font-mono uppercase text-gray-500 hover:text-white cursor-pointer"
                  >
                    ABORT
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-3 bg-[#00f0ff] hover:bg-white text-black font-black uppercase text-[10px] rounded-xl cursor-pointer"
                  >
                    COMMIT NODE
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAddEdge && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="panel-container w-full max-w-md bg-black border border-white/10 p-6 rounded-2xl relative"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                <span className="text-xs font-black uppercase tracking-[0.2em] text-[#00f0ff]">SYNC RELATION EDGE</span>
                <button onClick={() => setShowAddEdge(false)} className="text-gray-500 hover:text-white text-lg font-mono cursor-pointer">&times;</button>
              </div>

              <form onSubmit={handleAddEdge} className="space-y-4">
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">SOURCE NODE ID *</label>
                  <input 
                    type="text" 
                    placeholder="E.G., AGENT-01"
                    value={edgeSource}
                    onChange={(e) => setEdgeSource(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-4.5 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">TARGET NODE ID *</label>
                  <input 
                    type="text" 
                    placeholder="E.G., TASK-102"
                    value={edgeTarget}
                    onChange={(e) => setEdgeTarget(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-4.5 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">RELATIONSHIP CATEGORY</label>
                  <select 
                    value={edgeType}
                    onChange={(e: any) => setEdgeType(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-3 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                  >
                    {["supports", "depends_on", "generates", "executes", "learned_from", "caused", "blocks", "improves", "uses", "owns", "reports_to", "belongs_to", "related_to"].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">EDGE RELIABILITY WEIGHT ({(edgeWeight * 10).toFixed(0)}V)</label>
                  <input 
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={edgeWeight}
                    onChange={(e) => setEdgeWeight(Number(e.target.value))}
                    className="w-full h-8 cursor-pointer accent-[#00f0ff] bg-transparent mt-1"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={() => setShowAddEdge(false)}
                    className="px-5 py-3 border border-white/5 rounded-xl text-[10px] font-mono uppercase text-gray-500 hover:text-white cursor-pointer"
                  >
                    ABORT
                  </button>
                  <button 
                    type="submit" 
                    className="px-6 py-3 bg-[#00f0ff] hover:bg-white text-black font-black uppercase text-[10px] rounded-xl cursor-pointer"
                  >
                    COMMIT EDGE
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
