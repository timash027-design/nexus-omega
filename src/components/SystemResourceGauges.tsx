import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ResponsiveContainer, AreaChart, Area } from "recharts";
import { Zap, Cpu, Activity, Repeat, Layers } from "lucide-react";

interface SystemResourceGaugesProps {
  telemetry?: any;
}

export default function SystemResourceGauges({ telemetry }: SystemResourceGaugesProps) {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    if (telemetry && telemetry.telemetry) {
        setHistory(prev => {
            const next = [...prev, {
                cpu: parseFloat(telemetry.telemetry.cpu_load_pct || "0"),
                gpu: parseFloat(telemetry.telemetry.gpu_tensor_load_pct || "0"),
                ram: parseFloat(telemetry.telemetry.memory_pct || "0"),
                velocity: parseFloat(telemetry.telemetry.execution_velocity || "0"),
                time: Date.now()
            }];
            if (next.length > 20) return next.slice(1);
            return next;
        });
    }
  }, [telemetry]);

  const cpu = telemetry?.telemetry?.cpu_load_pct || "32";
  const gpu = telemetry?.telemetry?.gpu_tensor_load_pct || "87";
  const ram = telemetry?.telemetry?.memory_pct || "61";
  const accel = telemetry?.telemetry?.acceleration_factor || 1;

  return (
    <div className="panel-container flex flex-col h-full rounded-2xl border border-white/5 bg-[#050505] overflow-hidden">
      <div className="panel-header bg-[#0A0A0A]/50 border-b border-white/5 py-3 flex justify-between items-center px-4">
        <span className="font-mono tracking-[0.3em] font-black text-[10px] sm:text-xs">SYSTEM RESOURCES</span>
        {accel >= 10 && (
            <motion.div 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 0.5, repeat: Infinity }}
                className="text-[8px] bg-[#00f0ff] text-black px-2 py-0.5 rounded font-black tracking-widest"
            >
                SINGULARITY_LINK_ACTIVE
            </motion.div>
        )}
      </div>
      <div className="flex-1 p-3 xl:p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 xl:gap-6 items-center">
        {/* CPU */}
        <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col justify-center gap-2 relative bg-white/[0.02] p-3 rounded-xl border border-white/5 shadow-inner group cursor-pointer hover:bg-white/5">
            <div className="flex justify-between items-end mb-1">
                <div className="flex items-center gap-2">
                    <Activity size={10} className="text-cyan-500" />
                    <span className="text-[9px] font-black text-cyan-500 uppercase tracking-widest">CPU // MESH</span>
                </div>
                <span className="text-xl font-black text-white drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]">{cpu}<span className="text-xs text-cyan-500">%</span></span>
            </div>
            <div className="h-10 xl:h-14 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Area isAnimationActive={true} animationDuration={300} type="monotone" dataKey="cpu" stroke="#00f0ff" fillOpacity={1} fill="url(#colorCpu)" dot={false} strokeWidth={1.5} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
             <div className="flex justify-between text-[8px] text-gray-500 uppercase mt-1">
                <span>Cognitive Flow</span>
                <span className="text-white font-mono">{Math.floor(128 * (accel * 0.2 + 1))}</span>
            </div>
        </motion.div>

        {/* GPU */}
        <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col justify-center gap-2 relative bg-white/[0.02] p-3 rounded-xl border border-white/5 shadow-inner cursor-pointer hover:bg-white/5">
            <div className="flex justify-between items-end mb-1">
                <div className="flex items-center gap-2">
                    <Zap size={10} className="text-green-400" />
                    <span className="text-[9px] font-black text-green-400 uppercase tracking-widest">TENSOR // ROLA</span>
                </div>
                <span className="text-xl font-black text-white drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">{gpu}<span className="text-xs text-green-400">%</span></span>
            </div>
            <div className="h-10 xl:h-14 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorGpu" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Area isAnimationActive={true} animationDuration={300} type="monotone" dataKey="gpu" stroke="#4ade80" fillOpacity={1} fill="url(#colorGpu)" dot={false} strokeWidth={1.5} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
             <div className="flex justify-between text-[8px] text-gray-500 uppercase mt-1">
                <span>Self-Improv Loop</span>
                <span className="text-white font-bold text-[#4ade80]">{telemetry?.telemetry?.neural_throughput_tflops || "493"} T</span>
            </div>
        </motion.div>

        {/* RAM */}
        <motion.div whileHover={{ scale: 1.05 }} className="flex flex-col justify-center gap-2 relative bg-white/[0.02] p-3 rounded-xl border border-white/5 shadow-inner cursor-pointer hover:bg-white/5">
            <div className="flex justify-between items-end mb-1">
                <div className="flex items-center gap-2">
                    <Layers size={10} className="text-purple-400" />
                    <span className="text-[9px] font-black text-purple-400 uppercase tracking-widest">MEMORY GRAPH</span>
                </div>
                <span className="text-xl font-black text-white drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]">{ram}<span className="text-xs text-purple-400">%</span></span>
            </div>
            <div className="h-10 xl:h-14 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={history}>
                        <defs>
                            <linearGradient id="colorRam" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Area isAnimationActive={true} animationDuration={300} type="monotone" dataKey="ram" stroke="#a855f7" fillOpacity={1} fill="url(#colorRam)" dot={false} strokeWidth={1.5} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-[8px] text-gray-500 uppercase mt-1">
                <span>Pinecone Nodes</span>
                <span className="text-white font-bold">{telemetry?.telemetry?.cognitive_depth || "1.00"} CD</span>
            </div>
        </motion.div>
      </div>
      <div className="bg-white/5 border-t border-white/5 flex items-center justify-between px-4 py-1.5 text-[10px] font-bold tracking-widest">
        <span className="flex items-center gap-2"><Repeat size={10} /> PRODUCTION_YIELD</span>
        <div className="flex gap-4">
             <span className="text-[#00f0ff] flex items-center gap-1 font-mono uppercase">SYNT: {Math.floor(24 * accel)} UNITS/s</span>
             <span className="text-emerald-400 flex items-center gap-1 font-mono uppercase">EXEC: {telemetry?.telemetry?.execution_velocity || "120"} OP/s</span>
        </div>
      </div>
    </div>
  );
}
