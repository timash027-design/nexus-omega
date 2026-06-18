import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  Trash2, 
  UserCheck, 
  Activity, 
  Cpu, 
  AlertTriangle, 
  ShieldAlert, 
  Plus, 
  RefreshCw, 
  Terminal, 
  Sliders, 
  CheckCircle2, 
  Clock,
  XCircle
} from "lucide-react";
import { api } from "../lib/api";

interface AuditorEvent {
  id: string;
  timestamp: string;
  type: "SPAWN" | "TERMINATE" | "DELEGATE" | "AUDIT" | "RETRY" | "ESCALATE";
  agentName: string;
  details: string;
  status: "SUCCESS" | "WARNING" | "CRITICAL";
}

interface SimulatedAgentHealth {
  id: string;
  name: string;
  role: string;
  health: number; // 0 - 100
  cpuLoad: number; // %
  memoryPct: number; // %
  activeTasks: number;
}

export default function AgentRuntimeAuditor({ 
  agents = [], 
  onRefresh = () => {} 
}: { 
  agents?: any[]; 
  onRefresh?: () => void;
}) {
  const [events, setEvents] = useState<AuditorEvent[]>([
    { id: "e1", timestamp: "13:16:21", type: "SPAWN", agentName: "Supreme Supervisor", details: "Core parent OS container booted under L7 protocol guidelines.", status: "SUCCESS" },
    { id: "e2", timestamp: "13:17:05", type: "DELEGATE", agentName: "Planner Agent", details: "Assigned [Task GDPR Compliance Audit] with normal priority.", status: "SUCCESS" },
    { id: "e3", timestamp: "13:18:40", type: "SPAWN", agentName: "Research Agent", details: "Launched episodic contextual thread pool.", status: "SUCCESS" },
    { id: "e4", timestamp: "13:19:12", type: "ESCALATE", agentName: "Analyst Agent", details: "Unusual thermal oscillation in Montreal grid triggered policy upgrade.", status: "WARNING" },
    { id: "e5", timestamp: "13:20:01", type: "TERMINATE", agentName: "Executor Agent", details: "Graceful power down of obsolete thread-pool instance #42.", status: "SUCCESS" }
  ]);

  const [activeAuditorTab, setActiveAuditorTab] = useState<"LIVE" | "LOGS" | "SETTINGS">("LIVE");
  const [governanceGrade, setGovernanceGrade] = useState("A+");
  const [spawnName, setSpawnName] = useState("");
  const [spawnRole, setSpawnRole] = useState("Planner");
  const [actionLoading, setActionLoading] = useState(false);

  // Health and parameters mapping
  const [healhMetrics, setHealthMetrics] = useState<SimulatedAgentHealth[]>([
    { id: "A-01", name: "Supreme Supervisor", role: "Supervisor", health: 100, cpuLoad: 24, memoryPct: 41, activeTasks: 3 },
    { id: "A-02", name: "Planner Agent", role: "Planner", health: 98, cpuLoad: 52, memoryPct: 60, activeTasks: 1 },
    { id: "A-03", name: "Research Agent", role: "Research", health: 95, cpuLoad: 78, memoryPct: 75, activeTasks: 4 },
    { id: "A-04", name: "Builder Agent", role: "Builder", health: 100, cpuLoad: 12, memoryPct: 30, activeTasks: 0 },
    { id: "A-05", name: "Executor Agent", role: "Executor", health: 91, cpuLoad: 88, memoryPct: 82, activeTasks: 5 },
    { id: "A-06", name: "Security Agent", role: "Security", health: 100, cpuLoad: 5, memoryPct: 15, activeTasks: 1 },
    { id: "A-07", name: "Analyst Agent", role: "Analyst", health: 96, cpuLoad: 35, memoryPct: 50, activeTasks: 2 }
  ]);

  // Handle spawn trigger simulation
  const handleSimulateSpawn = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const name = spawnName.trim() || `Agent-${Math.floor(Math.random() * 1000)}`;
    const roleId = `A-${Math.floor(Math.random() * 900) + 100}`;
    
    // Create new event
    const newEvent: AuditorEvent = {
      id: "spawn-" + Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      type: "SPAWN",
      agentName: name,
      details: `Spawned dynamic ${spawnRole} container securely on simulated Node cluster.`,
      status: "SUCCESS"
    };

    // Update active health metrics with spawned agent
    const newAgent: SimulatedAgentHealth = {
      id: roleId,
      name: name,
      role: spawnRole,
      health: 100,
      cpuLoad: Math.floor(Math.random() * 20) + 5,
      memoryPct: Math.floor(Math.random() * 30) + 15,
      activeTasks: 0
    };

    setEvents(prev => [newEvent, ...prev]);
    setHealthMetrics(prev => [...prev, newAgent]);
    setSpawnName("");
    
    api.logAction(`Agent Runtime Auditor: spawned ${name} [${spawnRole}]`, "SUCCESS").catch(() => {});
  };

  // Handle terminate trigger simulation
  const handleSimulateTerminate = (agentId: string, name: string) => {
    const newEvent: AuditorEvent = {
      id: "term-" + Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      type: "TERMINATE",
      agentName: name,
      details: `Terminated active subprocess container gracefully and wiped vector registers.`,
      status: "WARNING"
    };

    setEvents(prev => [newEvent, ...prev]);
    setHealthMetrics(prev => prev.filter(a => a.id !== agentId));
    
    api.logAction(`Agent Runtime Auditor: terminated agent ${name} (${agentId})`, "WARNING").catch(() => {});
  };

  // Handle delegate trigger simulation
  const handleSimulateDelegate = (agentId: string, name: string) => {
    const randomTasks = [
      "Analyze subgrid leakage anomalies",
      "Wipe redundant episodic context files",
      "Regulate thermal pipeline output",
      "Compile NXL rules validation charter",
      "Synthesize Canadian relief statistics"
    ];
    const taskChosen = randomTasks[Math.floor(Math.random() * randomTasks.length)];

    const newEvent: AuditorEvent = {
      id: "del-" + Date.now(),
      timestamp: new Date().toLocaleTimeString(),
      type: "DELEGATE",
      agentName: name,
      details: `Delegated task: [${taskChosen}] to agent registry node.`,
      status: "SUCCESS"
    };

    setEvents(prev => [newEvent, ...prev]);
    setHealthMetrics(prev => prev.map(a => {
      if (a.id === agentId) {
        return {
          ...a,
          activeTasks: a.activeTasks + 1,
          cpuLoad: Math.min(99, a.cpuLoad + 12)
        };
      }
      return a;
    }));

    api.logAction(`Agent Runtime Auditor: delegated tasks to ${name}`, "SUCCESS").catch(() => {});
  };

  // Simulate self-healing
  useEffect(() => {
    const timer = setInterval(() => {
      // randomly fluctuate loads or heal agents slightly
      setHealthMetrics(prev => prev.map(a => {
        let loadDelta = Math.floor(Math.random() * 11) - 5;
        let newLoad = Math.max(5, Math.min(98, a.cpuLoad + loadDelta));
        let newHealth = a.health;
        if (a.health < 100 && Math.random() > 0.7) {
          newHealth = Math.min(100, a.health + 1);
        }
        return {
          ...a,
          cpuLoad: newLoad,
          health: newHealth
        };
      }));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="panel-container bg-black/60 border border-white/5 rounded-2xl p-5 space-y-4 flex flex-col relative z-10 w-full min-h-[450px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-4 gap-2">
        <div className="flex items-center gap-2">
          <Activity className="text-[#00f0ff] animate-pulse" size={16} />
          <div>
            <h3 className="text-xs font-black tracking-widest text-white uppercase">ROLE-BASED AGENT RUNTIME AUDITOR</h3>
            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-wider block mt-0.5">Real-time Container Monitor for Supreme, Planner, Executor Agents</span>
          </div>
        </div>

        {/* Auditor Tabs */}
        <div className="flex gap-1.5 font-mono">
          {(["LIVE", "LOGS"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveAuditorTab(tab)}
              className={`text-[8.5px] font-black px-2.5 py-1.5 border rounded-lg transition-all cursor-pointer ${activeAuditorTab === tab ? "border-[#00f0ff]/50 bg-[#00f0ff]/15 text-[#00f0ff]" : "border-white/5 text-gray-400 hover:text-white"}`}
            >
              {tab === "LIVE" ? "ACTIVE OS RUNTIME" : "HISTORICAL OS LOGS"}
            </button>
          ))}
        </div>
      </div>

      {activeAuditorTab === "LIVE" ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch h-full">
          {/* Main Monitor List */}
          <div className="xl:col-span-8 flex flex-col gap-3">
            <div className="text-[8.5px] font-black text-gray-500 uppercase tracking-widest mb-1 flex justify-between items-center bg-black/30 p-2 border border-white/5 rounded-lg select-none">
              <span>Node Identity & Role Type</span>
              <div className="flex gap-4">
                <span>CPU Load</span>
                <span>Active Work</span>
                <span>Interactive Ops</span>
              </div>
            </div>

            <div className="space-y-2 h-[260px] overflow-y-auto custom-scrollbar pr-1.5">
              <AnimatePresence>
                {healhMetrics.map((agentVal) => (
                  <motion.div
                    key={agentVal.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-3 bg-black/60 border border-white/5 rounded-xl hover:border-[#00f0ff]/20 transition-all flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-[#00f0ff]">
                        <Cpu size={14} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white uppercase tracking-tight">{agentVal.name}</span>
                          <span className="text-[7.5px] font-mono bg-white/5 border border-white/5 text-gray-400 px-1.5 py-0.5 rounded uppercase">{agentVal.id}</span>
                        </div>
                        <span className="text-[8.5px] font-mono text-gray-500 uppercase block mt-0.5">{agentVal.role} AGENT MODEL</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 font-mono text-right select-none shrink-0">
                      <div>
                        <span className="text-[10px] text-gray-400 font-extrabold">{agentVal.cpuLoad}%</span>
                        <div className="w-14 h-1.5 bg-white/5 rounded-full overflow-hidden mt-1 p-[0.5px]">
                          <div className={`h-full rounded-full ${agentVal.cpuLoad > 80 ? "bg-red-500" : agentVal.cpuLoad > 55 ? "bg-amber-400" : "bg-[#00f0ff]"}`} style={{ width: `${agentVal.cpuLoad}%` }} />
                        </div>
                      </div>

                      <div className="text-center min-w-[50px]">
                        <span className="text-[10px] text-white font-extrabold">{agentVal.activeTasks} Tasks</span>
                        <span className="text-[7px] text-gray-500 uppercase block mt-0.5">ASSIGNED</span>
                      </div>

                      {/* Manual controls */}
                      <div className="flex items-center gap-1.5">
                        <button
                          title="Delegate Task"
                          onClick={() => handleSimulateDelegate(agentVal.id, agentVal.name)}
                          className="p-1 px-2 border border-[#00f0ff]/20 hover:border-[#00f0ff] hover:bg-[#00f0ff]/10 text-[#00f0ff] text-[8px] font-black uppercase rounded cursor-pointer transition-all"
                        >
                          DELEGATE
                        </button>
                        <button
                          title="Graceful Shutdown"
                          onClick={() => handleSimulateTerminate(agentVal.id, agentVal.name)}
                          className="p-1 text-red-400 hover:text-white hover:bg-red-500/10 border border-red-500/10 hover:border-red-500 rounded cursor-pointer transition-all"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Spawn Panel */}
          <div className="xl:col-span-4 bg-white/[0.01] border border-white/5 rounded-2xl p-4 flex flex-col justify-between space-y-4">
            <div>
              <div className="text-[9px] font-black text-gray-400 uppercase tracking-widest border-b border-white/5 pb-2 mb-3">
                SPAWN NEW AGENT MODEL
              </div>
              <form onSubmit={handleSimulateSpawn} className="space-y-4">
                <div>
                  <label className="block text-[7.5px] font-black uppercase text-gray-500 mb-1">Agent Human Label</label>
                  <input
                    type="text"
                    required
                    placeholder="E.G., CYBER_SENTINEL_2"
                    value={spawnName}
                    onChange={e => setSpawnName(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#00f0ff]"
                  />
                </div>

                <div>
                  <label className="block text-[7.5px] font-black uppercase text-gray-500 mb-1 font-mono">Cognitive Role</label>
                  <select
                    value={spawnRole}
                    onChange={e => setSpawnRole(e.target.value)}
                    className="w-full bg-black border border-white/5 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#00f0ff]"
                  >
                    {["Planner", "Research", "Builder", "Analyst", "Security", "Executor"].map(role => (
                      <option key={role} value={role}>{role} AGENT</option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-blue-600 to-[#00f0ff] hover:from-[#00f0ff] hover:to-white text-black font-black uppercase tracking-widest text-[8.5px] rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.1)] transition-all"
                >
                  <Plus size={12} />
                  <span>SPAWN COGNITIVE CORE</span>
                </button>
              </form>
            </div>

            <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[7.5px] text-gray-500 font-mono tracking-wide leading-relaxed uppercase">
              <span className="text-[#00f0ff] font-bold block mb-0.5">COMPLIANCE METRIC</span>
              Dynamic spawning and garbage collection routines strictly conform with Sandbox isolation standards (GDPR Article 89.2 ex-post).
            </div>
          </div>
        </div>
      ) : (
        /* Event Audit Logs */
        <div className="space-y-3 flex flex-col justify-between h-full">
          <div className="divide-y divide-white/[0.03] space-y-2 max-h-[290px] overflow-y-auto custom-scrollbar pr-1">
            {events.map((ev, i) => (
              <div key={ev.id} className="grid grid-cols-[80px_100px_1fr_90px] gap-3 px-3 py-2 items-center hover:bg-white/[0.01] transition-all">
                <span className="text-[8.5px] font-mono text-gray-600 font-bold">{ev.timestamp}</span>
                
                <div className="flex items-center gap-1.5">
                  <span className={`px-1.5 py-0.5 border text-[7px] font-black rounded font-mono uppercase ${
                    ev.type === "SPAWN" ? "text-cyan-400 border-cyan-400/20 bg-cyan-400/5" :
                    ev.type === "TERMINATE" ? "text-red-400 border-red-400/20 bg-red-400/5" :
                    ev.type === "DELEGATE" ? "text-yellow-400 border-yellow-400/20 bg-yellow-400/5" :
                    "text-purple-400 border-purple-400/20 bg-purple-400/5"
                  }`}>
                    {ev.type}
                  </span>
                </div>

                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white uppercase tracking-tight">{ev.agentName}</span>
                  </div>
                  <span className="text-[9.5px] font-mono text-gray-400 block truncate mt-0.5">{ev.details}</span>
                </div>

                <div className="text-right select-none">
                  <span className={`text-[7.5px] font-mono font-black border rounded-md px-1 py-0.5 uppercase ${
                    ev.status === "SUCCESS" ? "text-emerald-400 border-emerald-500/20 bg-emerald-500/5" : 
                    ev.status === "WARNING" ? "text-amber-400 border-amber-500/20 bg-amber-500/5" :
                    "text-rose-400 border-rose-500/20 bg-rose-500/5"
                  }`}>
                    {ev.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-[7.5px] text-gray-500 font-mono flex items-center justify-between uppercase">
            <span>Audit traces maintain historical telemetry records for continuous self-learning optimization.</span>
            <button
              onClick={() => setEvents([
                { id: "e" + Date.now(), timestamp: new Date().toLocaleTimeString(), type: "AUDIT", agentName: "Supervisor", details: "Manual system coherence check executed.", status: "SUCCESS" },
                ...events
              ])}
              className="text-[#00f0ff] border border-[#00f0ff]/20 hover:border-[#00f0ff] hover:bg-[#00f0ff]/10 text-[7px] font-bold px-2 py-0.5 rounded cursor-pointer"
            >
              RUN COMPREHENSIVE RE-AUDIT
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
