import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Activity, Cpu, TrendingUp, FastForward, ShieldCheck, Database, ListChecks, Brain, Layers, Terminal as TerminalIcon, Globe, Server, Network, Play, Fingerprint, Box, Wind } from "lucide-react";
import { api } from "../lib/api";
import { orchestrator, AutonomousTask, SystemUpgrade } from "../lib/orchestrator";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import BreakthroughSynthesis from "./BreakthroughSynthesis";
import EIEControlCenter from "./EIEControlCenter";
import PearlOmegaEngine from "./PearlOmegaEngine";
import AdvancedCognitionEngine from "./AdvancedCognitionEngine";

export default function EvolutionEngineView({ telemetry }: { telemetry?: any }) {
  const [acceleration, setAcceleration] = useState(1);
  const [history, setHistory] = useState<{ time: string, throughput: number }[]>([]);
  const [tasks, setTasks] = useState<AutonomousTask[]>([]);
  const [upgrades, setUpgrades] = useState<SystemUpgrade[]>([]);
  const [viewMode, setViewMode] = useState<"BREAKTHROUGHS" | "REASONING" | "ADVANCED_COGNITION">("ADVANCED_COGNITION");

  useEffect(() => {
    const unsubscribeTasks = orchestrator.subscribe(setTasks);
    const unsubscribeUpgrades = orchestrator.subscribeUpgrades(setUpgrades);
    
    if (telemetry) {
        setHistory(prev => {
            const next = [...prev, { 
                time: new Date().toLocaleTimeString().split(' ')[0], 
                throughput: parseFloat(telemetry?.telemetry?.throughput_obs || "0")
            }];
            if (next.length > 20) return next.slice(1);
            return next;
        });
        setAcceleration(telemetry?.telemetry?.acceleration_factor || 1);
    }

    return () => {
        unsubscribeTasks();
        unsubscribeUpgrades();
    };
  }, [telemetry]);

  const handleAccelerate = async (factor: number) => {
    await api.accelerateSystem(factor);
    setAcceleration(factor);
  };

  const formatMetric = (val: any) => {
    const num = parseFloat(val);
    if (isNaN(num)) return val;
    if (num >= 1e24) return (num / 1e24).toFixed(3) + "Y";
    if (num >= 1e21) return (num / 1e21).toFixed(3) + "Z";
    if (num >= 1e18) return (num / 1e18).toFixed(3) + "E";
    if (num >= 1e15) return (num / 1e15).toFixed(3) + "P";
    if (num >= 1e12) return (num / 1e12).toFixed(2) + "T";
    if (num >= 1e9) return (num / 1e9).toFixed(2) + "G";
    if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
    return num.toLocaleString(undefined, { maximumFractionDigits: 2 });
  };

  const t = telemetry?.telemetry;

  return (
    <div className="flex-1 flex flex-col gap-4 overflow-y-auto lg:overflow-hidden p-6 custom-scrollbar relative bg-black/60 backdrop-blur-3xl rounded-3xl border border-white/5 mx-4 mb-4">
      {/* Infrastructure Top Bar - Tactical Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 flex-none z-10">
          <TacticalMetric icon={Cpu} label="NCRE_RUNTIME" value={t?.ncre_status || "ACTIVE"} sub={`v${t?.nxl_compiler_v || "2.1"}`} color="#00f0ff" />
          <TacticalMetric icon={Database} label="MEMORY_COHERENCY" value={`${((t?.memory_os?.health || 0.999) * 100).toFixed(3)}%`} sub="EPISODIC_SYNC" color="#a855f7" />
          <TacticalMetric icon={Network} label="MESH_BANDWIDTH" value={formatMetric(t?.event_mesh_load || 0)} sub="FLUX_CAPACITY" color="#10b981" />
          <TacticalMetric icon={Activity} label="ENGINE_THRUST" value={`${formatMetric(t?.throughput_obs || 0)}/s`} sub="X10000_SCALE" color="#0ea5e9" />
          <TacticalMetric icon={Fingerprint} label="SEC_CLEARANCE" value={t?.governance_clearance || "SUPREME"} sub="L4_MASTER" color="#eab308" />
          <TacticalMetric icon={ShieldCheck} label="STABILITY_INDEX" value={`${((t?.stability || 1.0) * 100).toFixed(2)}%`} sub="NO_ANOMALIES" color="#f43f5e" />
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 overflow-hidden">
          {/* Main Strategic Center */}
          <div className="lg:col-span-8 flex flex-col gap-4 overflow-hidden">
              
              {/* Strategic Deck Mode Switcher */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                <div className="flex bg-black/40 border border-white/5 p-1 rounded-2xl gap-1 self-start z-10 flex-wrap">
                    <button 
                        onClick={() => setViewMode("ADVANCED_COGNITION")}
                        className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                            viewMode === "ADVANCED_COGNITION" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "text-gray-500 hover:text-white"
                        }`}
                    >
                        Next-Gen_Cognition_Engine
                    </button>
                    <button 
                        onClick={() => setViewMode("BREAKTHROUGHS")}
                        className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                            viewMode === "BREAKTHROUGHS" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-gray-500 hover:text-white"
                        }`}
                    >
                        10_ASI_Breakthroughs_Sandbox
                    </button>
                    <button 
                        onClick={() => setViewMode("REASONING")}
                        className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                            viewMode === "REASONING" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" : "text-gray-500 hover:text-white"
                        }`}
                    >
                        ToT_Reasoning_Graph
                    </button>
                </div>
                {viewMode !== "ADVANCED_COGNITION" && <EIEControlCenter />}
                {viewMode !== "ADVANCED_COGNITION" && <PearlOmegaEngine systemHealth={(t?.stability || 1.0) * 100} />}
              </div>

              <AnimatePresence mode="wait">
                  {viewMode === "ADVANCED_COGNITION" ? (
                      <motion.div 
                          key="advanced_cognition"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex-1 overflow-y-auto custom-scrollbar"
                      >
                          <AdvancedCognitionEngine />
                      </motion.div>
                  ) : viewMode === "BREAKTHROUGHS" ? (
                      <motion.div 
                          key="breakthroughs"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex-1 overflow-hidden"
                      >
                          <BreakthroughSynthesis />
                      </motion.div>
                  ) : (
                      <motion.div 
                          key="reasoning"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex flex-col gap-4 flex-1 overflow-hidden"
                      >
                          {/* Central Observation Deck - Recursive Reasoning Graph */}
                          <div className="panel-container flex-1 rounded-3xl bg-black/20 border border-white/5 p-8 relative overflow-hidden group">
                              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.05)_0%,transparent_70%)] pointer-events-none" />
                              
                              <div className="flex justify-between items-center mb-8 relative z-10">
                                  <div className="flex flex-col">
                                      <h2 className="text-[12px] font-black tracking-[0.5em] text-white glow-text uppercase mb-1">Recursive_Reasoning_Graph_Matrix</h2>
                                      <p className="text-[9px] text-gray-500 font-bold uppercase tracking-[0.2em]">Tree-of-Thoughts [ToT] + MCTS Lookahead Visualization</p>
                                  </div>
                                  <div className="flex gap-4">
                                      <button onClick={() => api.optimizeSystem()} className="px-4 py-2 bg-purple-500/10 hover:bg-purple-500 text-purple-400 hover:text-black border border-purple-500/30 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(168,85,247,0.1)]">
                                          Trigger_Recursive_Scan
                                      </button>
                                  </div>
                              </div>

                              <div className="h-[250px] w-full bg-black/40 rounded-2xl border border-white/5 p-4 relative flex items-center justify-center overflow-hidden">
                                  {/* Placeholder for complex ToT graph or enhanced chart */}
                                  <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="relative w-full h-full">
                                          {/* Central Node */}
                                          <motion.div 
                                            animate={{ scale: [1, 1.1, 1] }} 
                                            transition={{ duration: 4, repeat: Infinity }}
                                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-2 border-purple-500 bg-purple-500/10 flex items-center justify-center z-10"
                                          >
                                              <Brain size={24} className="text-purple-400" />
                                          </motion.div>

                                          {/* Branching Nodes */}
                                          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                                            <motion.div 
                                                key={i}
                                                animate={{ 
                                                    x: [Math.cos(angle * Math.PI / 180) * 100, Math.cos(angle * Math.PI / 180) * 120, Math.cos(angle * Math.PI / 180) * 100],
                                                    y: [Math.sin(angle * Math.PI / 180) * 100, Math.sin(angle * Math.PI / 180) * 120, Math.sin(angle * Math.PI / 180) * 100]
                                                }}
                                                transition={{ duration: 3, delay: i * 0.2, repeat: Infinity }}
                                                className="absolute left-1/2 top-1/2 w-8 h-8 rounded-lg border border-white/10 bg-black/60 flex items-center justify-center"
                                                style={{ transform: `translate(-50%, -50%)` }}
                                            >
                                                <div className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
                                            </motion.div>
                                          ))}
                                      </div>
                                  </div>

                                  <ResponsiveContainer width="100%" height="100%">
                                      <AreaChart data={history}>
                                          <defs>
                                              <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                                                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                                                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                                              </linearGradient>
                                          </defs>
                                          <Area type="monotone" dataKey="throughput" stroke="#a855f7" fillOpacity={1} fill="url(#colorThroughput)" strokeWidth={2} dot={false} />
                                      </AreaChart>
                                  </ResponsiveContainer>
                                  
                                  <div className="absolute top-6 left-10 pointer-events-none">
                                      <span className="text-[10px] font-mono font-black text-white/40 tracking-widest uppercase">Self-Improvement_Rate_X-Scale</span>
                                  </div>
                              </div>

                              {/* Adaptive Sub-Matrix Status */}
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                                   <SubMatrixStatus label="PROCESS_SUPERVISION" value="ACTIVE" status="OPTIMAL" />
                                   <SubMatrixStatus label="SELF_CONSISTENCY" value="99.992%" status="VERIFIED" />
                                   <SubMatrixStatus label="ONTOLOGY_DRIFT" value="0.0004%" status="LOCKED" />
                                   <SubMatrixStatus label="AGENT_DEBATE_RESULT" value="CONVERGED" status="SYNK" />
                              </div>
                          </div>

                          {/* ROLA Optimization Monitor */}
                          <div className="panel-container rounded-3xl bg-black/40 border border-[#00f0ff]/10 p-6 flex flex-col gap-4">
                              <div className="flex justify-between items-center">
                                   <div className="flex items-center gap-3">
                                       <div className="p-2 bg-[#00f0ff]/20 rounded-xl text-[#00f0ff]">
                                           <Zap size={18} />
                                       </div>
                                       <h3 className="text-[11px] font-black text-white uppercase tracking-[0.3em]">ROLA_Regenerative_Optim_Loop</h3>
                                   </div>
                                   <div className="text-[9px] font-mono text-emerald-400">CYCLE_ACTIVE_SYNC</div>
                              </div>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                  <RolaMetric label="EXEC_TIME" value={`${telemetry?.rola_metrics?.execution_time.toFixed(2)}s`} delta="-5.2%" />
                                  <RolaMetric label="COST_UNIT" value={`$${telemetry?.rola_metrics?.cost_per_task.toFixed(2)}`} delta="-12.1%" />
                                  <RolaMetric label="QUALITY" value={`${telemetry?.rola_metrics?.quality_score.toFixed(1)}/5`} delta="+0.4%" />
                                  <RolaMetric label="OPTIM_COUNT" value={telemetry?.rola_metrics?.optimization_count || 0} delta="AUTO" />
                              </div>

                              <div className="flex-1 min-h-[100px] bg-white/5 rounded-2xl p-4 overflow-y-auto custom-scrollbar">
                                  <h4 className="text-[8px] font-black text-gray-600 uppercase tracking-widest mb-3">Optimization_History</h4>
                                  <div className="space-y-2">
                                      {(telemetry?.rola_history || []).slice(-3).reverse().map((h: any, i: number) => (
                                          <div key={i} className="flex justify-between items-center text-[9px] border-b border-white/5 pb-2 last:border-0">
                                              <span className="text-gray-400 font-mono italic">{h.improvement.reason}</span>
                                              <span className="text-[#00f0ff] font-black uppercase">Applied {h.improvement.value} optimization</span>
                                          </div>
                                      ))}
                                  </div>
                              </div>
                          </div>
                      </motion.div>
                  )}
              </AnimatePresence>

              {/* Execution Pipeline */}
              <div className="h-1/3 panel-container rounded-3xl bg-black/20 border border-white/5 p-6 overflow-hidden flex flex-col">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="text-[10px] font-black tracking-[0.3em] text-gray-500 uppercase flex items-center gap-2">
                          <Wind size={14} className="text-emerald-400" />
                          Distributed_Execution_DAG
                      </h3>
                      <div className="text-[9px] font-mono text-emerald-400 animate-pulse">MESH_SYNC_PENDING</div>
                  </div>
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-y-auto custom-scrollbar">
                      {tasks.map(task => (
                          <div key={task.id} className="p-4 bg-white/5 border border-white/5 rounded-2xl hover:border-[#00f0ff]/30 transition-all group overflow-hidden relative">
                              <div className="absolute inset-0 bg-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                              <div className="flex justify-between items-center mb-3 relative z-10">
                                  <div className="text-[10px] font-black text-white glow-text uppercase truncate max-w-[120px]">{task.title}</div>
                                  <div className="text-[8px] font-mono text-emerald-400">{task.id}</div>
                              </div>
                              <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden relative z-10">
                                  <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${task.progress}%` }}
                                    className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
                                  />
                              </div>
                              <div className="flex justify-between mt-2 text-[8px] font-bold text-gray-500 relative z-10">
                                  <span className="uppercase">Runtime_State</span>
                                  <span className="text-white font-mono">{task.progress}%</span>
                              </div>
                          </div>
                      ))}
                      {tasks.length === 0 && Array.from({ length: 3 }).map((_, i) => (
                           <div key={i} className="p-4 bg-white/2 border border-white/2 rounded-2xl animate-pulse flex flex-col gap-3">
                               <div className="h-2 w-20 bg-white/5 rounded" />
                               <div className="h-1 w-full bg-white/5 rounded" />
                           </div>
                      ))}
                  </div>
              </div>
          </div>

          {/* Tactical Overlay Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-4 overflow-hidden">
              <div className="panel-container flex-1 rounded-3xl bg-black/40 border border-white/5 p-6 overflow-hidden flex flex-col gap-6">
                  <div>
                      <h3 className="text-[10px] font-black tracking-[0.4em] text-[#00f0ff] uppercase mb-4 flex items-center gap-2">
                         <Brain size={16} />
                         Intelligence_Overlay
                      </h3>
                      <div className="space-y-4">
                          <IntelligenceMetric label="Cognitive_Depth" value="124.2 PHp" progress={85} color="#00f0ff" />
                          <IntelligenceMetric label="Recursive_Learning" value="FAST_FORWARD" progress={42} color="#a855f7" />
                          <IntelligenceMetric label="Neural_Expansion" value="OMEGA_CLASS" progress={98} color="#10b981" />
                      </div>
                  </div>

                  <div className="flex-1 overflow-hidden flex flex-col">
                      <h3 className="text-[10px] font-black tracking-[0.4em] text-gray-500 uppercase mb-4 border-b border-white/5 pb-2">Swarm_Authority_Matrix</h3>
                      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-2">
           {t?.agent_swarm && Object.entries(t.agent_swarm).map(([id, val]: [string, any]) => (
                               <div key={id} className="p-3 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center group hover:bg-white/10 transition-all">
                                   <div className="flex flex-col">
                                       <span className="text-[10px] font-black text-white/80 uppercase mb-0.5">{id}</span>
                                       <span className="text-[7px] text-gray-500 font-mono">ACTIVE_INSTANCE</span>
                                   </div>
                                   <div className="flex items-center gap-3">
                                       <span className="text-lg font-black text-[#00f0ff] glow-text">{val}</span>
                                       <div className="w-1.5 h-1.5 bg-[#00f0ff] rounded-full animate-pulse shadow-[0_0_8px_#00f0ff]" />
                                   </div>
                               </div>
                           ))}
                      </div>
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl flex items-center gap-4">
                      <div className="p-2 bg-emerald-500 rounded-xl text-black">
                         <ShieldCheck size={20} />
                      </div>
                      <div className="flex flex-col">
                          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Master_Governance</span>
                          <span className="text-[8px] text-gray-400 font-mono">All Core Systems Verified Optimal</span>
                      </div>
                  </div>
              </div>

              {/* Infrastructure Adapters Mini Rack */}
              <div className="panel-container h-1/4 rounded-3xl bg-black/40 border border-white/5 p-6 overflow-hidden flex flex-col">
                 <h3 className="text-[10px] font-black tracking-[0.4em] text-gray-500 uppercase mb-4 title-critical">Simulation d'infrastructure critique (énergie, logistique, défense)</h3>
                 <div className="grid grid-cols-2 gap-2 overflow-y-auto custom-scrollbar pr-1">
                     {t?.infrastructure ? Object.keys(t.infrastructure).map(id => (
                          <div key={id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2">
                              <div className="flex justify-between items-center">
                                  <span className="text-[8px] font-black text-white/40 uppercase">{id}</span>
                                  <div className="w-1 h-1 bg-emerald-500 rounded-full" />
                              </div>
                              <div className="text-[11px] font-black text-[#00f0ff] glow-text">{(t.infrastructure[id].load * 100).toFixed(1)}%</div>
                          </div>
                      )) : (
                          <>
                              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2">
                                  <div className="flex justify-between items-center">
                                      <span className="text-[8px] font-black text-white/40 uppercase cursor-pointer">ÉNERGIE</span>
                                      <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                                  </div>
                                  <div className="text-[11px] font-black text-[#00f0ff] glow-text">99.1%</div>
                              </div>
                              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2">
                                  <div className="flex justify-between items-center">
                                      <span className="text-[8px] font-black text-white/40 uppercase cursor-pointer">LOGISTIQUE</span>
                                      <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                                  </div>
                                  <div className="text-[11px] font-black text-[#00f0ff] glow-text">84.2%</div>
                              </div>
                              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2">
                                  <div className="flex justify-between items-center">
                                      <span className="text-[8px] font-black text-white/40 uppercase cursor-pointer">DÉFENSE</span>
                                      <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse" />
                                  </div>
                                  <div className="text-[11px] font-black text-[#00f0ff] glow-text">100%</div>
                              </div>
                          </>
                      )}
                 </div>
              </div>

               {/* Tool Integration Layer */}
               <div className="panel-container h-1/4 mt-4 rounded-3xl bg-black/40 border border-white/5 p-6 overflow-hidden flex flex-col">
                 <h3 className="text-[10px] font-black tracking-[0.4em] text-gray-500 uppercase mb-4">Tool Integration Layer</h3>
                 <div className="grid grid-cols-1 gap-2 overflow-y-auto custom-scrollbar">
                      <div className="flex justify-between text-[10px] items-center p-2 bg-white/5 rounded-xl text-white font-mono uppercase cursor-crosshair hover:text-[#00f0ff] transition-colors"><span className="flex items-center gap-2"><Globe size={12}/> Tavily Data Mesh</span> <span className="text-emerald-400">ACTIVE</span></div>
                      <div className="flex justify-between text-[10px] items-center p-2 bg-white/5 rounded-xl text-white font-mono uppercase cursor-crosshair hover:text-[#00f0ff] transition-colors"><span className="flex items-center gap-2"><Globe size={12}/> Playwright Automator</span> <span className="text-emerald-400">ACTIVE</span></div>
                      <div className="flex justify-between text-[10px] items-center p-2 bg-white/5 rounded-xl text-white font-mono uppercase cursor-crosshair hover:text-[#00f0ff] transition-colors"><span className="flex items-center gap-2"><TerminalIcon size={12}/> Code Interpreter</span> <span className="text-emerald-400">ACTIVE</span></div>
                 </div>
              </div>
          </div>
      </div>
    </div>
  );
}

function TacticalMetric({ icon: Icon, label, value, sub, color }: { icon: any, label: string, value: string, sub: string, color: string }) {
    return (
        <div className="panel-container p-4 rounded-3xl bg-black/40 border border-white/5 flex flex-col gap-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12 group-hover:scale-110 transition-all duration-700">
                <Icon size={40} />
            </div>
            <div className="flex items-center gap-3 relative z-10">
                <div className="p-2 rounded-xl bg-black/60 border border-white/10" style={{ color }}>
                    <Icon size={16} />
                </div>
                <div className="text-[9px] font-black text-gray-500 tracking-[0.3em] uppercase">{label}</div>
            </div>
            <div className="relative z-10">
                <div className="text-xl font-black text-white glow-text tracking-tighter truncate leading-none mb-1">{value}</div>
                <div className="text-[8px] font-mono font-black opacity-40 uppercase tracking-widest" style={{ color }}>{sub}</div>
            </div>
        </div>
    );
}

function RolaMetric({ label, value, delta }: { label: string, value: any, delta: string }) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest leading-none">{label}</span>
            <div className="flex items-end gap-2">
                <span className="text-sm font-black text-white glow-text leading-none">{value}</span>
                <span className={`text-[8px] font-bold leading-none ${delta.startsWith('+') ? 'text-emerald-500' : (delta.startsWith('-') ? 'text-emerald-500' : 'text-gray-600')}`}>{delta}</span>
            </div>
        </div>
    );
}

function SubMatrixStatus({ label, value, status }: { label: string, value: string, status: string }) {
    return (
        <div className="flex flex-col gap-1 p-3 bg-white/5 rounded-2xl border border-white/5">
            <div className="text-[7px] font-black text-gray-600 uppercase tracking-widest leading-none">{label}</div>
            <div className="text-[12px] font-mono font-black text-white tracking-widest leading-none my-1">{value}</div>
            <div className="flex items-center gap-2">
                <div className={`w-1 h-1 rounded-full ${status === 'OPTIMAL' || status === 'STABLE' ? 'bg-emerald-500' : 'bg-highlight'}`} />
                <span className="text-[7px] font-black text-gray-400 tracking-[0.1em]">{status}</span>
            </div>
        </div>
    );
}

function IntelligenceMetric({ label, value, progress, color }: { label: string, value: string, progress: number, color: string }) {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
                <span className="text-[9px] font-black text-white/60 uppercase tracking-widest">{label}</span>
                <span className="text-[10px] font-mono font-black text-white">{value}</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full"
                    style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}
                />
            </div>
        </div>
    );
}
