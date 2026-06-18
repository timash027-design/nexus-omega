import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, Activity, Zap, Database } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#050505]/95 border border-[#00f0ff]/30 p-3 rounded-lg backdrop-blur-xl shadow-[0_0_20px_rgba(0,240,255,0.15)] font-mono">
        <p className="text-[10px] text-gray-500 mb-2 border-b border-white/5 pb-1">TIMESTAMP: {label}</p>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center justify-between gap-4 text-[11px] py-0.5">
            <span className="uppercase tracking-tighter" style={{ color: p.color }}>{p.name}</span>
            <span className="font-bold text-white">{p.value.toFixed(2)}{p.unit || ""}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function SystemGraphs() {
  const [data, setData] = useState<any[]>([]);
  const [range, setRange] = useState<number>(20);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/system/status");
        if (!res.ok) return;
        const json = await res.json();
        const newPoint = {
          time: new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
          throughput: parseFloat(json.telemetry.neural_throughput_tflops),
          cpu: parseFloat(json.telemetry.cpu_load_pct),
          mem: parseFloat(json.telemetry.memory_pct),
          latency: parseFloat(json.telemetry.latency_ms)
        };
        setData(prev => {
            const next = [...prev, newPoint];
            return next.slice(-60); // Keep last 60 points (2 mins @ 2s)
        });
      } catch (e) {}
    };

    fetchData();
    const inv = setInterval(fetchData, 2000);
    return () => clearInterval(inv);
  }, []);

  const displayData = data.slice(-range);

  return (
    <div className="h-full flex flex-col gap-4">
      {/* Main Throughput Graph */}
      <div className="flex-1 panel-container rounded-2xl bg-black/40 p-4 flex flex-col overflow-hidden group">
        <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F27D26]/10 border border-[#F27D26]/30 flex items-center justify-center">
                    <Activity size={16} className="text-[#F27D26]" />
                </div>
                <div>
                    <h3 className="text-[10px] text-[#F27D26] uppercase tracking-[0.4em] font-black leading-tight">Neural_Throughput_Vector</h3>
                    <div className="text-[8px] text-gray-600 font-mono">TFLOPS_REALTIME_STREAM</div>
                </div>
            </div>
            <div className="flex gap-2">
                {[20, 40, 60].map((r) => (
                    <button 
                        key={r}
                        onClick={() => setRange(r)}
                        className={`text-[9px] font-bold px-2 py-0.5 rounded transition-all ${range === r ? 'bg-[#F27D26] text-black shadow-[0_0_10px_rgba(242,125,38,0.4)]' : 'bg-white/5 text-gray-500 hover:bg-white/10'}`}
                    >
                        {r === 20 ? '40S' : r === 40 ? '80S' : '120S'}
                    </button>
                ))}
                <button className="p-1 hover:text-[#00f0ff] transition-colors"><Maximize2 size={12} /></button>
            </div>
        </div>

        <div className="flex-1 min-h-0 relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
                data={displayData}
                onMouseMove={(e) => e.activeTooltipIndex !== undefined ? setHoverIndex(Number(e.activeTooltipIndex)) : setHoverIndex(null)}
                onMouseLeave={() => setHoverIndex(null)}
            >
              <defs>
                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F27D26" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis 
                dataKey="time" 
                tick={{ fill: '#444', fontSize: 8 }} 
                axisLine={false} 
                tickLine={false} 
                minTickGap={30}
              />
              <YAxis 
                domain={['auto', 'auto']} 
                tick={{ fill: '#444', fontSize: 8 }} 
                axisLine={false} 
                tickLine={false}
                orientation="right"
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                name="THROUGHPUT"
                unit=" TFLOPS"
                type="monotone" 
                dataKey="throughput" 
                stroke="#F27D26" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorVal)" 
                isAnimationActive={true} 
                animationDuration={300} 
              />
              {hoverIndex !== null && (
                <ReferenceLine x={displayData[hoverIndex]?.time} stroke="#F27D26" strokeDasharray="3 3" />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sub Graphs */}
      <div className="grid grid-cols-2 h-32 gap-4">
        <div className="panel-container rounded-xl bg-black/40 p-3 flex flex-col group relative">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="text-[8px] text-cyan-400 uppercase tracking-widest font-black flex items-center gap-1">
                <Zap size={10} /> CPU_Flux_LOAD
              </h4>
              <div className="text-[12px] font-black text-white glow-text leading-tight mt-0.5">
                {displayData[displayData.length - 1]?.cpu || 0}%
              </div>
            </div>
            <div className={`w-1.5 h-1.5 rounded-full ${parseFloat(displayData[displayData.length-1]?.cpu) > 80 ? 'bg-red-500 animate-ping' : 'bg-cyan-500'}`} />
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={displayData}>
                <defs>
                   <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#00FFFF" stopOpacity={0.2}/>
                     <stop offset="95%" stopColor="#00FFFF" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <Tooltip content={<CustomTooltip />} />
                <Area 
                    name="CPU"
                    unit="%"
                    type="step" 
                    dataKey="cpu" 
                    stroke="#00FFFF" 
                    fill="url(#colorCpu)" 
                    fillOpacity={1} 
                    strokeWidth={1}
                    isAnimationActive={true} 
                    animationDuration={300} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-container rounded-xl bg-black/40 p-3 flex flex-col group">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="text-[8px] text-purple-400 uppercase tracking-widest font-black flex items-center gap-1">
                <Database size={10} /> MEM_Entropy_DIST
              </h4>
              <div className="text-[12px] font-black text-white glow-text leading-tight mt-0.5">
                {displayData[displayData.length - 1]?.mem || 0}%
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={displayData}>
                <defs>
                   <linearGradient id="colorMem" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#A855F7" stopOpacity={0.2}/>
                     <stop offset="95%" stopColor="#A855F7" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <Tooltip content={<CustomTooltip />} />
                <Area 
                    name="MEMORY"
                    unit="%"
                    type="monotone" 
                    dataKey="mem" 
                    stroke="#A855F7" 
                    fill="url(#colorMem)" 
                    fillOpacity={1} 
                    strokeWidth={1}
                    isAnimationActive={true} 
                    animationDuration={300} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
