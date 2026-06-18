import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Brain, 
  Activity, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Play, 
  AlertCircle,
  Code,
  Search,
  Dna,
  Layers
} from "lucide-react";
import Holostage from "../Holostage";
import { api } from "../../lib/api";
import AREEAgentMatrix from "./AREEAgentMatrix";
import AREETaskPipeline from "./AREETaskPipeline";
import AREEMemoryConsole from "./AREEMemoryConsole";
import AREEControlPanel from "./AREEControlPanel";

export default function AREEDashboard() {
  const [systemState, setSystemState] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getAREEStatus();
        setSystemState(data);
      } catch (err) {
        console.error("Failed to fetch AREE status", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  if (loading && !systemState) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Activity className="text-[#00f0ff] animate-pulse" size={48} />
          <span className="text-[10px] font-black tracking-[0.5em] text-[#00f0ff] uppercase animate-pulse">Synchronizing_AREE_Cores</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6 overflow-hidden p-6 max-w-[2200px] mx-auto w-full">
      {/* Top Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard icon={Cpu} label="Task_Throughput" value="12.4/m" sub="OPTIMAL" color="text-[#00f0ff]" />
        <MetricCard icon={ShieldCheck} label="Safety_Score" value="99.98%" sub="UNALTERED" color="text-emerald-400" />
        <MetricCard icon={Brain} label="Inference_Depth" value="L7_RECURSIVE" sub="ACTIVE" color="text-purple-400" />
        <MetricCard icon={Activity} label="System_Entropy" value="0.04" sub="LOW" color="text-yellow-400" />
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Left Column: Command & Tools */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 overflow-hidden">
          <AREEControlPanel agents={systemState?.agents || []} />
          <Holostage className="p-5 flex-1 min-h-0">
             <AREEAgentMatrix agents={systemState?.agents || []} />
          </Holostage>
        </div>

        {/* Center: Execution DAG & Memory */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-6 overflow-hidden">
          <Holostage className="flex-[2] p-6 overflow-hidden relative group">
             <AREETaskPipeline tasks={systemState?.taskHistory || []} />
          </Holostage>
          <Holostage className="flex-1 p-6 overflow-hidden">
             <AREEMemoryConsole />
          </Holostage>
        </div>

        {/* Right: Optimization & Security */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 overflow-hidden">
          <Holostage className="p-6 flex-1 overflow-hidden">
            <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400 mb-6 flex items-center gap-2">
              <Dna size={14} className="text-[#00f0ff]" />
              Loop_Optimization
            </h2>
            <div className="space-y-4">
              <OptimizationRow label="Prompt_Heuristics" delta="+4.2%" />
              <OptimizationRow label="Tool_Selection" delta="+8.1%" />
              <OptimizationRow label="Latency_P99" delta="-12ms" />
              <div className="mt-8 p-4 bg-[#00f0ff]/5 rounded-xl border border-[#00f0ff]/10">
                <div className="text-[9px] text-[#00f0ff] font-black uppercase mb-1">Current_Strategy</div>
                <div className="text-xs text-white/80 leading-relaxed font-mono">
                  Switching to BFS-MCTS hybrid for high-dimensional task spaces.
                </div>
              </div>
            </div>
          </Holostage>

          <Holostage className="p-6 h-[250px]">
            <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400 mb-6 flex items-center gap-2">
              <Layers size={14} className="text-[#00f0ff]" />
              Tool_Registry_Sandbox
            </h2>
            <div className="space-y-2 overflow-y-auto max-h-[150px] pr-2">
              {(systemState?.toolRegistry || []).map((tool: any) => (
                <div key={tool.name} className="flex justify-between items-center p-2 rounded-lg bg-white/5 border border-white/5">
                   <div className="flex flex-col">
                      <span className="text-[10px] font-black text-white">{tool.name.toUpperCase()}</span>
                      <span className="text-[7px] text-gray-500">{tool.permissions.join(", ")}</span>
                   </div>
                   <div className="text-[8px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">LOCKED</div>
                </div>
              ))}
            </div>
          </Holostage>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, sub, color }: any) {
  return (
    <Holostage className="p-4 flex items-center gap-4 group cursor-pointer" maxTilt={15}>
      <div className={`p-3 rounded-xl bg-black/60 border border-white/10 ${color} shadow-[0_0_15px_-5px_currentColor]`}>
        <Icon size={20} />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">{label}</span>
        <span className={`text-xl font-black ${color} tracking-tighter tabular-nums`}>{value}</span>
        <span className="text-[8px] font-mono text-gray-500 opacity-60">{sub}</span>
      </div>
    </Holostage>
  );
}

function OptimizationRow({ label, delta }: any) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-white/5">
      <span className="text-[9px] text-gray-400 uppercase font-black tracking-wider">{label}</span>
      <span className={`text-[10px] font-mono font-black ${delta.startsWith("+") ? "text-emerald-400" : "text-yellow-400"}`}>{delta}</span>
    </div>
  );
}
