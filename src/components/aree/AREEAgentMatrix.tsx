import React from "react";
import { motion } from "motion/react";
import { 
  Brain, 
  Code, 
  Search, 
  ShieldCheck, 
  Cpu, 
  Database,
  Activity
} from "lucide-react";

const ROLE_ICONS: Record<string, any> = {
  REASONING: Brain,
  CODING: Code,
  RESEARCH: Search,
  CRITIC: ShieldCheck,
  OPTIMIZER: Cpu,
  MEMORY: Database
};

const MODE_COLORS: Record<string, string> = {
  IDLE: "text-gray-500",
  THINKING: "text-purple-400",
  EXECUTING: "text-[#00f0ff]",
  EVALUATING: "text-emerald-400",
  OPTIMIZING: "text-yellow-400"
};

export default function AREEAgentMatrix({ agents }: { agents: any[] }) {
  return (
    <div className="h-full flex flex-col">
      <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400 mb-6 flex items-center gap-2">
        <Activity size={14} className="text-[#00f0ff]" />
        Agent_Matrix_Swarm
      </h2>
      
      <div className="flex-1 overflow-auto space-y-3 pr-2 scrollbar-hide">
        {agents.map((agent) => {
          const Icon = ROLE_ICONS[agent.role] || Activity;
          const statusColor = MODE_COLORS[agent.status] || "text-gray-500";
          
          return (
            <div key={agent.id} className="p-3 bg-white/5 rounded-xl border border-white/5 group hover:border-[#00f0ff]/20 transition-all flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-black/40 border border-white/5 ${statusColor} group-hover:scale-110 transition-transform`}>
                <Icon size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-black text-white truncate">{agent.name}</span>
                  <span className={`text-[7px] font-black tracking-widest uppercase ${statusColor}`}>{agent.status}</span>
                </div>
                <div className="flex gap-1">
                  {agent.capabilities.slice(0, 2).map((cap: string, i: number) => (
                    <span key={i} className="text-[7px] bg-white/5 text-gray-500 px-1 py-0.5 rounded uppercase">
                      {cap.replace("_", " ")}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/5 flex gap-2">
         <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
               className="h-full bg-[#00f0ff]" 
               animate={{ width: `${(agents.filter(a => a.status !== "IDLE").length / agents.length) * 100}%` }}
            />
         </div>
         <span className="text-[8px] font-mono text-gray-500 uppercase">Swarm_Load</span>
      </div>
    </div>
  );
}
