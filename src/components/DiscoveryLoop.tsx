import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, 
  Activity, 
  GitBranch, 
  Layers, 
  Database, 
  Cpu, 
  Play, 
  RefreshCw, 
  Trash2, 
  TrendingUp, 
  Sliders, 
  Gauge,
  HelpCircle,
  Clock,
  Award
} from "lucide-react";
import Holostage from "./Holostage";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

interface Hyperparameters {
  learning_rate: number;
  attention_heads: number;
  feedforward_dim: number;
  dropout: number;
  routing_layers: number;
  recursive_loops: number;
  temperature_coeff: number;
}

interface DiscoveryNode {
  id: string;
  title: string;
  description: string;
  connections: Array<{ targetId: string; relation: string }>;
  createdAt: string;
  score: number;
  hyperparameters: Hyperparameters | null;
  scorePrediction: number | null;
}

interface DiscoveryStats {
  totalExperiments: number;
  totalDiscoveries: number;
  bestScore: number;
  bestConfig: Hyperparameters | null;
  averageScore: number;
}

export default function DiscoveryLoop() {
  const [loading, setLoading] = useState(false);
  const [cycleCount, setCycleCount] = useState<number>(1);
  const [mutationStrategy, setMutationStrategy] = useState<"standard" | "inversion" | "additive" | "hybrid">("standard");
  const [discoveries, setDiscoveries] = useState<DiscoveryNode[]>([]);
  const [stats, setStats] = useState<DiscoveryStats>({
    totalExperiments: 0,
    totalDiscoveries: 0,
    bestScore: 0,
    bestConfig: null,
    averageScore: 0
  });
  
  const [selectedNode, setSelectedNode] = useState<DiscoveryNode | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: "info" | "success" | "warning" } | null>(null);

  // Load discoveries and stats on mount
  useEffect(() => {
    fetchHistoryAndStats();
  }, []);

  const fetchHistoryAndStats = async () => {
    try {
      const histRes = await fetch("/api/discovery/history");
      if (histRes.ok) {
        const histData = await histRes.json();
        setDiscoveries(histData.discoveries || []);
        if (histData.discoveries && histData.discoveries.length > 0) {
          setSelectedNode(histData.discoveries[histData.discoveries.length - 1]);
        }
      }

      const statsRes = await fetch("/api/discovery/stats");
      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }
    } catch (err) {
      console.error("Error loading discovery statistics", err);
    }
  };

  const triggerLoop = async () => {
    setLoading(true);
    showFeedback(`Initializing ROLA ${mutationStrategy.toUpperCase()} evolutionary algorithm for ${cycleCount} cycle(s)...`, "info");
    try {
      const res = await fetch("/api/discovery/loop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cycles: cycleCount, strategy: mutationStrategy })
      });
      
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const result = await res.json();
      
      if (result.success) {
        showFeedback(`Evolved and incorporated ${cycleCount} new architecture layers (${mutationStrategy}) successfully!`, "success");
        await fetchHistoryAndStats();
      }
    } catch (err: any) {
      showFeedback(`Discovery iteration failed: ${err.message}`, "warning");
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = async () => {
    if (!window.confirm("Are you sure you want to completely flush and reset the discoveries knowledge graph?")) {
      return;
    }
    setLoading(true);
    showFeedback("Flushing and de-allocating cybernetic nodes...", "info");
    try {
      const res = await fetch("/api/discovery/clear", { method: "POST" });
      if (res.ok) {
        showFeedback("Knowledge graph reset successfully.", "success");
        setDiscoveries([]);
        setSelectedNode(null);
        setStats({
          totalExperiments: 0,
          totalDiscoveries: 0,
          bestScore: 0,
          bestConfig: null,
          averageScore: 0
        });
      }
    } catch (err: any) {
      showFeedback(`Reset failed: ${err.message}`, "warning");
    } finally {
      setLoading(false);
    }
  };

  const showFeedback = (text: string, type: "info" | "success" | "warning") => {
    setFeedbackMsg({ text, type });
    setTimeout(() => {
      setFeedbackMsg(null);
    }, 5000);
  };

  // Recharts Chart Data Mapping
  const chartData = discoveries.map((node, index) => ({
    name: `G-${index + 1}`,
    score: node.score || 0,
    predicted: node.scorePrediction || 0,
    title: node.title
  }));

  return (
    <div className="flex flex-col gap-6 h-full max-w-[2200px] mx-auto w-full overflow-y-auto pb-12">
      {/* 1. Header and Statistics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Holostage className="p-4" allowModes={false}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Total_Experiments</span>
              <div className="text-2xl font-black text-white font-mono tracking-tight">{stats.totalExperiments}</div>
            </div>
            <Database className="text-[#00f0ff] opacity-40" size={24} />
          </div>
        </Holostage>

        <Holostage className="p-4" allowModes={false}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Discovered_Nodes</span>
              <div className="text-2xl font-black text-[#00f0ff] font-mono tracking-tight">{stats.totalDiscoveries}</div>
            </div>
            <GitBranch className="text-[#00f0ff] opacity-40" size={24} />
          </div>
        </Holostage>

        <Holostage className="p-4" allowModes={false}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Best_Fitness_Score</span>
              <div className="text-2xl font-black text-emerald-400 font-mono tracking-tight">{(stats.bestScore * 100).toFixed(2)}%</div>
            </div>
            <Award className="text-emerald-400 opacity-40" size={24} />
          </div>
        </Holostage>

        <Holostage className="p-4" allowModes={false}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Avg_Convergence</span>
              <div className="text-2xl font-black text-purple-400 font-mono tracking-tight">{(stats.averageScore * 100).toFixed(2)}%</div>
            </div>
            <Activity className="text-purple-400 opacity-40" size={24} />
          </div>
        </Holostage>

        <Holostage className="p-4" allowModes={false}>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Evolution_Status</span>
              <div className="text-[12px] font-black text-emerald-400 tracking-wider flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                SOTA_ENGAGED
              </div>
            </div>
            <Gauge className="text-emerald-400 opacity-40" size={24} />
          </div>
        </Holostage>
      </div>

      {/* Feedback Alerts */}
      <AnimatePresence>
        {feedbackMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`p-3 rounded-xl border text-xs font-semibold uppercase tracking-wider flex items-center gap-2 ${
              feedbackMsg.type === "success" 
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                : feedbackMsg.type === "warning"
                ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                : "bg-[#00f0ff]/10 border-[#00f0ff]/20 text-[#00f0ff]"
            }`}
          >
            <Zap size={14} className={feedbackMsg.type === "info" ? "animate-pulse" : ""} />
            {feedbackMsg.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Core Dashboard Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        
        {/* Left Side: Pipeline Actions & Config Settings */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-6">
          <Holostage className="p-5 flex flex-col justify-between" allowModes={false}>
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Sliders className="text-[#00f0ff]" size={16} />
                <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Loop_Controller</h3>
              </div>
              <p className="text-[10px] text-gray-500 leading-relaxed font-sans">
                Initiate self-directed agent search loops. Our SOTA Bayesian algorithm processes prior metrics and issues direct parameters mutation.
              </p>

              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase block">Mutation_Cycles</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 5].map((c) => (
                      <button 
                        key={c}
                        onClick={() => setCycleCount(c)}
                        className={`py-1.5 rounded-lg font-mono text-xs font-bold transition-all border ${
                          cycleCount === c 
                            ? "bg-[#00f0ff]/20 border-[#00f0ff]/40 text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                            : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {c}x
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black tracking-widest text-emerald-400 uppercase block">Mutation_Strategy</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(["standard", "inversion", "additive", "hybrid"] as const).map((s) => (
                      <button 
                        key={s}
                        onClick={() => setMutationStrategy(s)}
                        className={`py-1.5 rounded-lg font-mono text-[9px] font-bold transition-all border uppercase ${
                          mutationStrategy === s 
                            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.1)]"
                            : "bg-white/5 border-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 mt-6">
              <button
                onClick={triggerLoop}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] uppercase text-[10px] font-black tracking-widest border border-[#00f0ff]/30 rounded-xl disabled:opacity-40 transition-all cursor-pointer hover:shadow-[0_0_20px_rgba(0,240,255,0.15)]"
              >
                {loading ? <RefreshCw className="animate-spin text-[#00f0ff]" size={14} /> : <Play size={14} />}
                {loading ? "Evolving..." : `Initiate ${cycleCount} Cycle(s)`}
              </button>
              
              <button
                onClick={clearHistory}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2 bg-red-500/5 hover:bg-red-500/10 text-red-500 uppercase text-[9px] font-bold tracking-widest border border-red-500/10 rounded-xl disabled:opacity-40 transition-all cursor-pointer"
              >
                <Trash2 size={12} />
                Flush_Knowledge_Graph
              </button>
            </div>
          </Holostage>

          {/* Current Best Architecture Specifications */}
          <Holostage className="p-5 flex-1 min-h-[250px]" allowModes={false}>
            <div className="flex flex-col h-full justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Cpu className="text-emerald-400" size={16} />
                  <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Elite_Genome_Config</h3>
                </div>
                
                {stats.bestConfig ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-2 font-mono text-[9px]">
                      <div className="flex justify-between">
                        <span className="text-gray-500">learning_rate:</span>
                        <span className="text-emerald-400 font-bold">{stats.bestConfig.learning_rate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">attention_heads:</span>
                        <span className="text-white font-bold">{stats.bestConfig.attention_heads}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">feedforward_dim:</span>
                        <span className="text-white font-bold">{stats.bestConfig.feedforward_dim}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">dropout_rate:</span>
                        <span className="text-white font-bold">{stats.bestConfig.dropout}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">routing_layers:</span>
                        <span className="text-white font-bold">{stats.bestConfig.routing_layers}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">loops_multiplier:</span>
                        <span className="text-purple-400 font-bold">{stats.bestConfig.recursive_loops}x</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-gray-500 italic mt-6">
                    No models registered. Run optimization loop to discover elite configuration weights.
                  </p>
                )}
              </div>
              <div className="text-[8px] font-mono text-gray-600 leading-relaxed uppercase tracking-wider">
                [COGNITIVE] SOTA Hyperparameter constraints mapped index ex-post safety bounds.
              </div>
            </div>
          </Holostage>
        </div>

        {/* Center Panel: Interactive Network Graph map & Recharts Evolution Chart */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 flex-1 min-h-[400px]">
            {/* SVG Interactive Topological Knowledge Graph */}
            <Holostage className="p-5 xl:col-span-7 flex flex-col justify-between overflow-hidden" allowModes={false}>
              <div className="flex items-center justify-between mb-4 flex-none">
                <div className="flex items-center gap-2">
                  <GitBranch className="text-[#00f0ff]" size={16} />
                  <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Discovery_Topological_Graph</h3>
                </div>
                <div className="text-[8px] px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded font-mono text-[#00f0ff]">
                  {discoveries.length} NODES_STITCHED
                </div>
              </div>

              {/* Topological graph visualization */}
              <div className="flex-1 w-full bg-black/40 border border-white/5 rounded-2xl relative overflow-hidden min-h-[280px] flex items-center justify-center">
                {discoveries.length === 0 ? (
                  <div className="flex flex-col items-center gap-2 text-center p-6 select-none">
                    <GitBranch className="text-white/10 animate-pulse" size={48} />
                    <span className="text-[10px] text-gray-500 font-bold tracking-widest uppercase">KNOWLEDGE_MATRIX_EMPTY</span>
                    <span className="text-[9px] text-gray-600 max-w-xs font-sans leading-relaxed">
                      Initiate the first discovery loop to start stitching real-time findings in memory.
                    </span>
                  </div>
                ) : (
                  <div className="absolute inset-0 p-4">
                    {/* Render lightweight connected graph layout manually */}
                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      {/* Grid background decoration */}
                      <defs>
                        <pattern id="graph-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.015)" strokeWidth="0.5" />
                        </pattern>
                      </defs>
                      <rect width="100" height="100" fill="url(#graph-grid)" />

                      {/* Render SVG Edges/Connections */}
                      {discoveries.map((node, i) => {
                        // Position calculations mathematically spread out
                        const angle_a = (i / discoveries.length) * 2 * Math.PI;
                        const r_a = 34 + (i % 2 === 0 ? 6 : -6);
                        const x_a = 50 + r_a * Math.cos(angle_a);
                        const y_a = 50 + r_a * Math.sin(angle_a);

                        return (node.connections || []).map((conn, cIdx) => {
                          // Find target position
                          const targetIdx = discoveries.findIndex(d => d.id === conn.targetId);
                          if (targetIdx === -1) return null;
                          
                          const angle_b = (targetIdx / discoveries.length) * 2 * Math.PI;
                          const r_b = 34 + (targetIdx % 2 === 0 ? 6 : -6);
                          const x_b = 50 + r_b * Math.cos(angle_b);
                          const y_b = 50 + r_b * Math.sin(angle_b);

                          return (
                            <line 
                              key={`edge-${node.id}-${conn.targetId}-${cIdx}`}
                              x1={x_a} 
                              y1={y_a} 
                              x2={x_b} 
                              y2={y_b} 
                              stroke="rgba(0,240,255,0.22)" 
                              strokeWidth="0.4"
                              strokeDasharray="1,1"
                            />
                          );
                        });
                      })}

                      {/* Render SVG Nodes */}
                      {discoveries.map((node, i) => {
                        const angle = (i / discoveries.length) * 2 * Math.PI;
                        const r = 34 + (i % 2 === 0 ? 6 : -6);
                        const x = 50 + r * Math.cos(angle);
                        const y = 50 + r * Math.sin(angle);
                        const isSelected = selectedNode?.id === node.id;

                        return (
                          <g 
                            key={`node-${node.id}`} 
                            className="cursor-pointer"
                            onClick={() => setSelectedNode(node)}
                          >
                            <circle 
                              cx={x} 
                              cy={y} 
                              r={isSelected ? 3.2 : 2.0} 
                              fill={isSelected ? "#00f0ff" : `rgba(${100 + node.score * 155}, ${240 * node.score}, 255, 0.8)`}
                              className="transition-all duration-300"
                            />
                            {isSelected && (
                              <circle 
                                cx={x} 
                                cy={y} 
                                r="5.5" 
                                fill="none" 
                                stroke="#00f0ff" 
                                strokeWidth="0.2"
                                className="animate-ping"
                                style={{ transformOrigin: `${x}px ${y}px` }}
                              />
                            )}
                          </g>
                        );
                      })}
                    </svg>

                    {/* Left overlay list trigger */}
                    <div className="absolute bottom-3 left-3 bg-black/80 border border-white/5 rounded-lg p-2 max-w-[200px] pointer-events-none">
                      <div className="text-[7.5px] font-mono text-gray-500 uppercase">Interactive Node Vector</div>
                      <div className="text-[9px] font-bold text-emerald-400 mt-0.5">Click any node to extract metadata parameters</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="text-[8.5px] text-gray-500 font-mono flex items-center justify-between mt-2 flex-none">
                <span>COORD_SYSTEM: HOLOPLOT 3D</span>
                <span>|</span>
                <span>PROJECTION: ORBITAL COORDINATES</span>
              </div>
            </Holostage>

            {/* Recharts Score Evolution Curve */}
            <Holostage className="p-5 xl:col-span-5 flex flex-col justify-between" allowModes={false}>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-emerald-400" size={16} />
                <h3 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Fitness_Convergence_Curve</h3>
              </div>

              <div className="flex-1 w-full min-h-[250px] flex items-center justify-center">
                {chartData.length === 0 ? (
                  <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest italic">[WAITING_FOR_SAMPLES]</span>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                      <XAxis dataKey="name" stroke="#666" fontSize={9} />
                      <YAxis stroke="#666" fontSize={9} domain={[0.0, 1.0]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "rgba(10,10,10,0.95)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px" }}
                        labelStyle={{ color: "#00f0ff", fontSize: "10px", fontWeight: "bold" }}
                        itemStyle={{ fontSize: "10px", color: "#fff" }}
                      />
                      <Line type="monotone" dataKey="score" stroke="#00f0ff" strokeWidth={2.5} activeDot={{ r: 6 }} name="Actual Fitness" />
                      <Line type="monotone" dataKey="predicted" stroke="rgba(168,85,247,0.5)" strokeWidth={1.5} strokeDasharray="4 4" name="Target Objective" />
                    </LineChart>
                  </ResponsiveContainer>
                )}
              </div>

              <p className="text-[9.5px] mt-4 text-gray-500 font-sans leading-relaxed flex-none">
                This chart illustrates the evolutionary learning curve across generations, tracking score targets against real model improvements.
              </p>
            </Holostage>
          </div>

          {/* Details and Description panel of the selected node */}
          <Holostage className="p-5" allowModes={false}>
            {selectedNode ? (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="space-y-1">
                    <span className="text-[8px] px-2 py-0.5 bg-[#00f0ff]/10 text-[#00f0ff] font-mono border border-[#00f0ff]/20 rounded tracking-widest uppercase">突破 / DISCOVERY</span>
                    <h2 className="text-sm font-black text-white uppercase tracking-tight">{selectedNode.title}</h2>
                  </div>
                  <div className="font-mono text-right">
                    <div className="text-[9px] text-gray-500">Evaluation Fitness</div>
                    <div className="text-base font-black text-emerald-400">{(selectedNode.score * 100).toFixed(4)}%</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-8 space-y-3">
                    <h4 className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Scientific_Justification</h4>
                    <p className="text-[11px] text-gray-300 leading-relaxed font-sans">{selectedNode.description}</p>
                    
                    {selectedNode.connections && selectedNode.connections.length > 0 && (
                      <div className="mt-4 space-y-2">
                        <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase block">Constructed Edges / Graph Connections</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedNode.connections.map((c, idx) => (
                            <span key={idx} className="text-[9px] px-2.5 py-1 bg-white/5 border border-white/5 rounded-lg text-gray-300 font-medium">
                              → <span className="text-gray-500 font-black">{c.relation}</span> : <span className="text-[#00f0ff] font-bold">{c.targetId.substring(0, 8)}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-4 space-y-3 p-4 bg-white/[0.01] border border-white/5 rounded-2xl">
                    <h4 className="text-[10px] font-black tracking-widest text-gray-400 uppercase">Mutation Metrics</h4>
                    {selectedNode.hyperparameters ? (
                      <div className="space-y-1.5 font-mono text-[9px]">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Routing Layers:</span>
                          <span className="text-white font-bold">{selectedNode.hyperparameters.routing_layers}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Recursive Loops:</span>
                          <span className="text-white font-bold">{selectedNode.hyperparameters.recursive_loops}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Dropout:</span>
                          <span className="text-white font-bold">{selectedNode.hyperparameters.dropout}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Learning Rate:</span>
                          <span className="text-emerald-400 font-bold">{selectedNode.hyperparameters.learning_rate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Heads Count:</span>
                          <span className="text-white font-bold">{selectedNode.hyperparameters.attention_heads}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Feedforward Dim:</span>
                          <span className="text-white font-bold">{selectedNode.hyperparameters.feedforward_dim}</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[9px] text-gray-500 italic font-medium">No parameters recorded for this entry.</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center p-6 text-gray-500 font-mono text-[10px] uppercase">
                Select a node from the topological map to review detailed metadata parameters.
              </div>
            )}
          </Holostage>
        </div>
      </div>
    </div>
  );
}
