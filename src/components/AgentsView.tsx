import React from "react";
import { motion } from "motion/react";
import { Users, Bot, Zap, Activity, Terminal, Power, Cpu, Database, Shield, Workflow, Search, Globe, Brain } from "lucide-react";
import { AGENT_MATRIX } from "../lib/orchestrator";

const AGENT_ICONS: Record<string, any> = {
    "META_PLANNER": Bot,
    "CODE_SOVEREIGN": Cpu,
    "DATA_MASTER": Database,
    "NEURO_SYMBOLIC_CRITIC": Shield,
    "HYPER_GRAPH_INTEGRATOR": Workflow,
    "RECURSIVE_EVOLVER": Zap,
    "CAUSAL_STRATEGIST": Activity,
    "SECURITY_GUARDIAN": Shield,
    "OMNISCIENT_ORACLE": Search,
    "SYNTHESIS_INTEGRATOR": Globe,
    "QUANTUM_RELATIVITY_AGENT": Brain,
    "SWARM_COLLECTIVE": Users,
    "LANGGRAPH_ORCHESTRATOR": Workflow,
};

const AGENT_COLORS: Record<string, string> = {
    "META_PLANNER": "text-[#00f0ff]",
    "CODE_SOVEREIGN": "text-blue-400",
    "DATA_MASTER": "text-emerald-400",
    "NEURO_SYMBOLIC_CRITIC": "text-red-400",
    "HYPER_GRAPH_INTEGRATOR": "text-amber-400",
    "RECURSIVE_EVOLVER": "text-purple-400",
    "CAUSAL_STRATEGIST": "text-indigo-400",
    "SECURITY_GUARDIAN": "text-red-500",
    "OMNISCIENT_ORACLE": "text-teal-400",
    "SYNTHESIS_INTEGRATOR": "text-purple-500",
    "QUANTUM_RELATIVITY_AGENT": "text-pink-400",
    "SWARM_COLLECTIVE": "text-orange-400",
    "LANGGRAPH_ORCHESTRATOR": "text-cyan-400",
};

export default function AgentsView() {
  const agents = Object.entries(AGENT_MATRIX);

  return (
    <div className="flex-1 flex flex-col gap-4 overflow-hidden p-6 custom-scrollbar overflow-y-auto">
      <div className="flex items-center justify-between mb-2">
          <div className="flex flex-col">
              <h2 className="text-2xl font-black text-white uppercase tracking-[0.3em]">Agent_Matrix_Sovereignty</h2>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Active Neural Substrate: v3.0.4 [ASCENSION_READY]</p>
          </div>
          <div className="flex gap-4">
              <div className="flex flex-col items-end">
                  <span className="text-[8px] text-gray-600 font-black uppercase">Consensus_Stability</span>
                  <span className="text-sm font-mono font-black text-emerald-400 uppercase">99.999%</span>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {agents.map(([id, agent], i) => {
              const Icon = AGENT_ICONS[id] || Bot;
              const color = AGENT_COLORS[id] || "text-white";
              
              return (
                  <motion.div 
                    key={id}
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="p-6 bg-white/[0.02] border border-white/5 rounded-3xl flex flex-col gap-6 relative group overflow-hidden hover:border-purple-500/40 transition-all shadow-xl"
                  >
                      <div className={`absolute top-0 left-0 w-1 h-full ${agent.status === 'OPTIMIZING' ? 'bg-amber-500' : agent.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-blue-500'} opacity-40 group-hover:opacity-100 transition-opacity`} />
                      
                      <div className="flex items-start justify-between">
                          <div className="flex items-center gap-4">
                              <div className={`p-3 rounded-2xl bg-black/40 border border-white/5 transition-all group-hover:scale-110 group-hover:bg-purple-500/10 ${color}`}>
                                  <Icon size={24} />
                              </div>
                              <div className="flex flex-col">
                                  <h3 className="text-[12px] font-black text-white uppercase tracking-wider">{id.replace(/_/g, ' ')}</h3>
                                  <span className={`text-[8px] font-black tracking-widest uppercase opacity-60 ${color}`}>{agent.role}</span>
                              </div>
                          </div>
                          <div className={`text-[7px] font-black tracking-[0.2em] px-2 py-0.5 rounded-lg border uppercase ${agent.status === 'ACTIVE' || agent.status === 'STABLE' ? 'border-emerald-500/30 text-emerald-400' : 'border-amber-500/30 text-amber-500'}`}>
                              {agent.status}
                          </div>
                      </div>

                      <p className="text-[10px] text-gray-500 italic leading-relaxed line-clamp-2 mix-blend-screen group-hover:text-gray-300 transition-colors">
                          "{agent.backstory}"
                      </p>

                      <div className="space-y-2">
                        <span className="text-[7px] font-black text-gray-700 uppercase tracking-widest">Capabilities_Set</span>
                        <div className="flex flex-wrap gap-1">
                            {agent.tools.map(tool => (
                                <span key={tool} className="px-2 py-0.5 bg-white/5 rounded text-[7px] font-mono text-gray-400 border border-white/5 group-hover:border-purple-500/20 transition-all">
                                    {tool}
                                </span>
                            ))}
                        </div>
                      </div>

                      <div className="flex-1 min-h-[60px] bg-black/40 rounded-2xl border border-white/5 p-3 font-mono text-[8px] text-gray-600 overflow-hidden group-hover:border-purple-500/20 transition-all">
                          <div className="flex items-center gap-2 mb-2 opacity-40">
                              <Terminal size={10} />
                              <span>LIVE_TRACE</span>
                          </div>
                          <div className="space-y-1">
                              <div className="flex gap-2">
                                 <span className="text-purple-500/40">CALC</span>
                                 <span>{agent.status === 'STABLE' ? 'IDLE_OPTIMIZING' : 'PROCESSING_HGVA_DIRECTIVE'}</span>
                              </div>
                              <div className="flex gap-2 text-emerald-400/40">
                                 <span className="text-gray-800">OK</span>
                                 <span>HEALTH_CHECK_PASSED</span>
                              </div>
                          </div>
                      </div>

                      <div className="flex gap-2">
                          <button className="flex-1 bg-white/5 hover:bg-purple-500 text-white hover:text-black border border-white/10 hover:border-transparent text-[8px] font-black py-2 rounded-xl uppercase tracking-widest transition-all">Access_Neural_Port</button>
                      </div>
                  </motion.div>
              );
          })}
      </div>
    </div>
  );
}
