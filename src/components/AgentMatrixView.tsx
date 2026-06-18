import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import AgentRuntimeAuditor from "./AgentRuntimeAuditor";
import { 
  Search, 
  Globe, 
  Cpu, 
  Database, 
  Shield, 
  TrendingUp, 
  Zap, 
  Palette, 
  Brain, 
  Plus, 
  Play, 
  CheckCircle2, 
  Clock, 
  Volume2, 
  AlertTriangle,
  RefreshCw,
  Gauge
} from "lucide-react";
import { api } from "../lib/api";

interface Agent {
  id: string;
  name: string;
  role: string;
  status: "ACTIVE" | "IDLE" | "MAINTENANCE" | "DEGRADED";
  capabilities: string[];
  latencyMs: number;
  successRate: number;
  costRate: number;
  lastHeartbeat?: any;
}

interface OrchestratedTask {
  id: string;
  title: string;
  instructions: string;
  assignedAgentId: string | null;
  status: "PENDING" | "PLANNING" | "DISPATCHED" | "EXECUTING" | "VALIDATING" | "COMPLETED" | "FAILED";
  priority: "LOW" | "NORMAL" | "HIGH" | "CRITICAL";
  validationScore: number;
  result: string | null;
  executionTimeMs: number;
  createdAt: any;
}

export default function AgentMatrixView({ telemetry: propTelemetry }: { telemetry?: any }) {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [tasks, setTasks] = useState<OrchestratedTask[]>([]);
  const [alignStats, setAlignStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [taskSubmitting, setTaskSubmitting] = useState(false);

  // New task form state
  const [taskTitle, setTaskTitle] = useState("");
  const [taskInstructions, setTaskInstructions] = useState("");
  const [taskPriority, setTaskPriority] = useState<"LOW" | "NORMAL" | "HIGH" | "CRITICAL">("NORMAL");

  // Selected agent for manual overrides
  const [executingTaskId, setExecutingTaskId] = useState<string | null>(null);

  const fetchFabricData = async () => {
    setLoading(true);
    try {
      const [agentsRes, tasksRes, telemetryRes] = await Promise.all([
        api.getCoordinationAgents(),
        api.getCoordinationTasks(),
        api.getCoordinationTelemetry()
      ]);

      if (agentsRes.success) setAgents(agentsRes.agents);
      if (tasksRes.success) setTasks(tasksRes.tasks);
      if (telemetryRes.success) setAlignStats(telemetryRes.metrics);
    } catch (err) {
      console.error("Failed to load agent fabric state:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFabricData();
    // Poll every 10 seconds to sync queue statuses and execution telemetry
    const interval = setInterval(fetchFabricData, 10000);
    return () => clearInterval(interval);
  }, []);

  // Handle task submission
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskInstructions.trim()) return;

    setTaskSubmitting(true);
    try {
      const res = await api.submitCoordinationTask({
        title: taskTitle,
        instructions: taskInstructions,
        priority: taskPriority
      });

      if (res.success) {
        setTaskTitle("");
        setTaskInstructions("");
        setTaskPriority("NORMAL");
        fetchFabricData();
        await api.logAction(`Submitted orchestration directive [${res.task.title}] to priority queue.`, "SUCCESS");
      }
    } catch (err) {
      console.error("Task submission error:", err);
    } finally {
      setTaskSubmitting(false);
    }
  };

  // Dispatch execution and audit
  const handleExecuteTask = async (taskId: string, agentId: string) => {
    setExecutingTaskId(taskId);
    try {
      const res = await api.executeCoordinationTask(taskId, agentId);
      if (res.success) {
        fetchFabricData();
        await api.logAction(`Completed target orchestration taskId [${taskId}] utilizing agent [${agentId}].`, "SUCCESS");
      }
    } catch (err) {
      console.error("Execution failed:", err);
    } finally {
      setExecutingTaskId(null);
    }
  };

  const getAgentIcon = (role: string) => {
    const r = role.toLowerCase();
    if (r.includes("strategic") || r.includes("planner")) return Shield;
    if (r.includes("graph") || r.includes("inference")) return RefreshCw;
    if (r.includes("security") || r.includes("validator")) return Shield;
    if (r.includes("memory") || r.includes("consolidation")) return Database;
    return Brain;
  };

  const getPriorityColor = (p: string) => {
    if (p === "CRITICAL") return "text-red-500 border-red-500/20 bg-red-500/5";
    if (p === "HIGH") return "text-amber-500 border-amber-500/20 bg-amber-500/5";
    if (p === "NORMAL") return "text-[#00f0ff] border-[#00f0ff]/20 bg-[#00f0ff]/5";
    return "text-gray-400 border-white/5 bg-white/5";
  };

  const getStatusIconAndColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return { icon: CheckCircle2, class: "text-emerald-500" };
      case "EXECUTING":
      case "VALIDATING":
        return { icon: RefreshCw, class: "text-[#00f0ff] animate-spin" };
      case "FAILED":
        return { icon: AlertTriangle, class: "text-red-500" };
      default:
        return { icon: Clock, class: "text-gray-500" };
    }
  };

  // Safe fallback metrics
  const displayMetrics = alignStats || {
    agentLatency: 110,
    taskSuccessRate: 0.985,
    memoryHitRate: 0.914,
    consensusAccuracy: 0.978,
    costPerTask: 0.042,
    executionThroughput: tasks.filter(t => t.status === "COMPLETED").length || 32
  };

  return (
    <div className="flex-1 flex flex-col gap-6 p-6 overflow-y-auto custom-scrollbar bg-black/40 backdrop-blur-3xl rounded-3xl border border-white/5 mx-4 mb-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(0,240,255,0.02)_0%,transparent_50%)] pointer-events-none" />

      {/* Real-time Agent Crosstalk Overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {agents.filter(a => a.status === 'ACTIVE').map((agent, i) => (
          <motion.div
            key={`msg-${agent.id}`}
            className="absolute h-[1px] bg-[#00f0ff]/30 rounded-full"
            initial={{ width: 0, x: Math.random() * 800, y: Math.random() * 600, opacity: 0 }}
            animate={{ 
              width: [0, 50, 0],
              opacity: [0, 1, 0],
              x: [Math.random() * 800, Math.random() * 800],
              y: [Math.random() * 600, Math.random() * 600]
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </div>

      {/* Header telemetry strips */}
      <header className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-white/5 pb-6 gap-4">
        <div>
          <h2 className="text-[14px] font-black tracking-[0.5em] text-white glow-text uppercase">AGENT_COORDINATION_FABRIC</h2>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em] mt-1">Multi-Agent Task Queuing & Consensus Validation Runtime</p>
        </div>
        <button 
          onClick={fetchFabricData}
          className="p-2 sm:px-4 bg-white/5 hover:bg-[#00f0ff]/10 hover:text-[#00f0ff] text-white border border-white/5 hover:border-[#00f0ff]/40 rounded-xl text-xs font-mono uppercase tracking-widest flex items-center gap-2 cursor-pointer self-start lg:self-center transition-all"
        >
          <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          <span>REALIGN_NODES</span>
        </button>
      </header>

      {/* Telemetry Dashboard HUD Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 relative z-10 select-none">
        {[
          { label: "Execution Latency", val: `${displayMetrics.agentLatency}ms`, sub: "Avg speed", p: (100 - (displayMetrics.agentLatency / 3)) },
          { label: "Dispatch Success", val: `${(displayMetrics.taskSuccessRate * 100).toFixed(1)}%`, sub: "Operational SLA", p: displayMetrics.taskSuccessRate * 100 },
          { label: "Consensus Agreement", val: `${(displayMetrics.consensusAccuracy * 100).toFixed(1)}%`, sub: "Multi-vote stability", p: displayMetrics.consensusAccuracy * 100 },
          { label: "Throughput", val: `${displayMetrics.executionThroughput} Tasks`, sub: "Consolidated cycles", p: 75 },
          { label: "Node Cycle Cost", val: `$${displayMetrics.costPerTask.toFixed(3)}`, sub: "Estimated per task", p: 90 }
        ].map((met, i) => (
          <div key={i} className="panel-container p-4 bg-black/60 border border-white/5 rounded-2xl relative overflow-hidden group">
            <div className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">{met.label}</div>
            <div className="text-xl font-black text-white leading-none mb-2">{met.val}</div>
            <div className="text-[8px] font-mono text-gray-400 uppercase leading-none">{met.sub}</div>
            <div className="absolute bottom-0 left-0 h-[2px] bg-white/5 w-full">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-[#00f0ff]" 
                style={{ width: `${Math.max(10, Math.min(100, met.p))}%` }} 
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start relative z-10 min-h-0">
        
        {/* Col 1 & 2: Active Agents and Task Queue */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Active Cores Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase">SYSTEM CORES IN REGISTRY</span>
              <span className="text-[9px] font-mono text-gray-500">{agents.length} AGENTS COMPILING</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {agents.map((agent, index) => {
                const IconComp = getAgentIcon(agent.role);
                return (
                  <motion.div 
                    key={agent.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-5 rounded-2xl bg-black/60 border border-white/5 hover:border-[#00f0ff]/30 transition-all flex flex-col justify-between group relative overflow-hidden"
                  >
                    <div className="absolute right-2 top-2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity scale-150 pointer-events-none">
                      <IconComp size={100} />
                    </div>

                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white/5 text-[#00f0ff] rounded-xl border border-white/5 group-hover:border-[#00f0ff]/30 transition-colors">
                          <IconComp size={18} />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-white uppercase tracking-wider">{agent.name}</h4>
                          <span className="text-[9px] font-mono text-gray-500 uppercase">{agent.role}</span>
                        </div>
                      </div>
                      <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[7px] font-mono uppercase px-1.5 py-0.5 rounded leading-none">
                        {agent.status}
                      </span>
                    </div>

                    {/* Capabilities & Stats */}
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                        <span>Success Metric:</span>
                        <span className="text-white">{(agent.successRate * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                        <span>Node Latency:</span>
                        <span className="text-white">{agent.latencyMs}ms</span>
                      </div>
                      <div className="flex justify-between items-center text-[9px] font-mono text-gray-500">
                        <span>Energy Cost Rate:</span>
                        <span className="text-amber-500">${agent.costRate.toFixed(3)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-3">
                      {agent.capabilities.slice(0, 3).map((cap, i) => (
                        <span key={i} className="bg-white/5 border border-white/5 text-[7px] font-mono text-gray-400 px-1.5 py-0.5 rounded uppercase">
                          {cap}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Task Queue Section */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase">COGNITIVE TASK QUEUE DISPATCHER</h3>
            
            <div className="panel-container bg-black/60 border border-white/5 rounded-2xl overflow-hidden flex flex-col">
              <div className="grid grid-cols-[1fr_100px_90px_100px] gap-4 px-6 py-4 border-b border-white/5 text-[9px] font-black text-gray-500 uppercase tracking-wider">
                <span>Task Description</span>
                <span>Priority</span>
                <span>State</span>
                <span className="text-right">Interactive Action</span>
              </div>

              <div className="divide-y divide-white/[0.03] max-h-[350px] overflow-y-auto custom-scrollbar">
                {tasks.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 font-mono text-[10px] uppercase">
                    No active orchestration tasks mapped in system queue.
                  </div>
                ) : (
                  tasks.map((task, i) => {
                    const StatusComp = getStatusIconAndColor(task.status);
                    return (
                      <div key={task.id} className="grid grid-cols-[1fr_100px_90px_100px] gap-4 px-6 py-4.5 items-center hover:bg-white/[0.02] transition-colors group">
                        <div className="min-w-0 pr-2">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-white uppercase tracking-tight truncate">{task.title}</span>
                            <span className="text-[8px] font-mono text-gray-600">{task.id}</span>
                          </div>
                          <p className="text-[10px] text-gray-400 line-clamp-1 mt-0.5">{task.instructions}</p>
                          {task.result && (
                            <div className="mt-2 text-[9px] bg-white/5 border border-white/5 p-2 rounded-xl text-gray-400 font-mono leading-relaxed max-h-[100px] overflow-y-auto">
                              <span className="text-[#00f0ff] block mb-1">OUTCOME:</span> {task.result}
                            </div>
                          )}
                        </div>

                        <div>
                          <span className={`px-2 py-0.5 border text-[8px] font-mono rounded uppercase leading-none ${getPriorityColor(task.priority)}`}>
                            {task.priority}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <StatusComp.icon size={12} className={StatusComp.class} />
                          <span className={`text-[9px] font-mono uppercase tracking-tight font-bold ${StatusComp.class}`}>
                            {task.status}
                          </span>
                        </div>

                        <div className="text-right">
                          {task.status === "PENDING" ? (
                            <motion.button 
                              disabled={executingTaskId !== null}
                              onClick={() => handleExecuteTask(task.id, agents[0]?.id || "A-01")}
                              whileHover={{ scale: 1.05 }}
                              className="px-3 py-1.5 bg-[#00f0ff] hover:bg-white text-black font-black uppercase text-[8px] tracking-wider rounded-lg shadow-[0_0_10px_rgba(0,240,255,0.15)] flex items-center gap-1 ml-auto cursor-pointer"
                            >
                              {executingTaskId === task.id ? (
                                <RefreshCw size={10} className="animate-spin" />
                              ) : (
                                <Play size={10} />
                              )}
                              <span>DISPATCH</span>
                            </motion.button>
                          ) : (
                            <div className="text-[9px] text-gray-500 font-mono uppercase">
                              {task.executionTimeMs > 0 ? `${task.executionTimeMs}ms` : "SYNCED"}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Col 3: Task Submitter Console Form */}
        <div className="panel-container p-5 bg-black/60 border border-white/5 rounded-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-white/5 pb-3">
            <Cpu className="text-[#00f0ff]" size={16} />
            <span className="text-[11px] font-black tracking-widest text-white uppercase">TASK DIRECTIVE INPUT</span>
          </div>

          <form onSubmit={handleAddTask} className="space-y-4">
            <div>
              <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">TASK DIRECTIVE TITLE *</label>
              <input 
                type="text"
                placeholder="E.G., STRENGTHEN SHIELDING VECTORS"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                className="w-full bg-black/80 border border-white/5 rounded-xl px-3 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                required
              />
            </div>

            <div>
              <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1">PRIORITY PRIORITY GATES</label>
              <div className="grid grid-cols-4 gap-2">
                {(["LOW", "NORMAL", "HIGH", "CRITICAL"] as const).map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setTaskPriority(p)}
                    className={`p-2 border text-[8px] font-black rounded-lg cursor-pointer transition-all ${taskPriority === p ? 'bg-[#00f0ff] text-black border-[#00f0ff]' : 'bg-black/60 border-white/5 text-gray-500 hover:text-white'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[8px] font-black uppercase tracking-wider text-gray-500 mb-1 font-mono">SPECIFIC AGENT INSTRUCTIONS *</label>
              <textarea 
                rows={5}
                placeholder="PROVIDE LOGICAL DIRECTIVES TO PASS DOWN TO INDIVIDUAL COGNITIVE INSTANCES..."
                value={taskInstructions}
                onChange={(e) => setTaskInstructions(e.target.value)}
                className="w-full bg-black/80 border border-white/5 rounded-xl p-3 text-xs text-white outline-none focus:border-[#00f0ff] resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={taskSubmitting}
              className="w-full h-11 bg-gradient-to-r from-blue-500 to-[#00f0ff] hover:from-[#00f0ff] hover:to-white text-black font-black uppercase tracking-widest text-[9px] rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.2)] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {taskSubmitting ? (
                <RefreshCw size={12} className="animate-spin" />
              ) : (
                <Plus size={12} />
              )}
              <span>QUEUE_ORCHESTRATION_TASK</span>
            </button>
          </form>

          <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-[9px] text-gray-500 font-mono tracking-wide leading-relaxed">
            <span className="text-[#00f0ff] block mb-1 font-mono">FABRIC_STATUS: RUNNING</span>
            Automatic job processor checks task queue every 1500ms to pair open entries with highest scoring healthy registry nodes.
          </div>
        </div>

      </div>

      {/* Role-Based Agent Runtime Auditor Section */}
      <AgentRuntimeAuditor agents={agents} onRefresh={fetchFabricData} />
    </div>
  );
}
