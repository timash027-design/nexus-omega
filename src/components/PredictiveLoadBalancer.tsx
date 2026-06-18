import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Server, Activity, Sliders, Play, RefreshCw, BarChart2, CheckCircle2 } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { getHapticFeedbackController } from "../lib/PhysicalHapticFeedbackController";

export default function PredictiveLoadBalancer() {
  const [requestRate, setRequestRate] = useState<any[]>([]);
  const [warmPoolSize, setWarmPoolSize] = useState(6);
  const [targetPoolSize, setTargetPoolSize] = useState(8);
  const [isPrewarming, setIsPrewarming] = useState(false);
  const [coldStartLatency, setColdStartLatency] = useState(140.2); // ms
  const [prewarmProgress, setPrewarmProgress] = useState(0);

  // Generate request rate monitoring data
  useEffect(() => {
    const rawData = [];
    const now = Date.now();
    for (let i = 10; i >= 0; i--) {
      rawData.push({
        time: new Date(now - i * 60000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        requests: Math.round(15 + Math.random() * 45),
        latency: parseFloat((140 - i * 4 - Math.random() * 8).toFixed(1))
      });
    }
    setRequestRate(rawData);
  }, []);

  // Update requests periodically with random noise
  useEffect(() => {
    const interval = setInterval(() => {
      setRequestRate(prev => {
        const next = [...prev];
        next.shift();
        const currentReq = Math.round(20 + Math.random() * 60);
        next.push({
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          requests: currentReq,
          latency: isPrewarming ? parseFloat((1.2 + Math.random() * 0.5).toFixed(1)) : parseFloat((140.2 - currentReq * 0.45 + (Math.random() - 0.5) * 5).toFixed(1))
        });
        return next;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, [isPrewarming]);

  const handlePrewarm = () => {
    setIsPrewarming(true);
    setPrewarmProgress(10);
    getHapticFeedbackController().triggerSuccessPulse();

    const interval = setInterval(() => {
      setPrewarmProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setWarmPoolSize(targetPoolSize);
          setColdStartLatency(1.4); // optimized down to local memory latency
          setIsPrewarming(false);
          getHapticFeedbackController().triggerSuccessPulse();
          return 100;
        }
        return prev + 15;
      });
    }, 400);
  };

  return (
    <div className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col gap-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Server className="text-cyan-400" size={15} />
          <span className="text-[10px] font-mono font-black text-cyan-400 uppercase tracking-widest">
            Predictive Load Balancer [Execution Sandbox Pre-Warming]
          </span>
        </div>
        <span className="px-2.5 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded font-mono text-[8px] text-cyan-400 uppercase font-black">
          L10 sandbox isolation
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 relative z-10 text-gray-300">
        
        {/* Sliders & Pre-Warm trigger */}
        <div className="md:col-span-5 bg-white/2 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block font-mono">
              Target Pool Capacity MODULATION
            </span>

            <div className="space-y-2">
              <div className="flex justify-between items-center text-[8px] font-mono font-bold">
                <span>RESERVED POOL SIZE</span>
                <span className="text-cyan-400">{targetPoolSize} units</span>
              </div>
              <input
                type="range"
                min="2"
                max="16"
                value={targetPoolSize}
                onChange={(e) => {
                  setTargetPoolSize(Number(e.target.value));
                  getHapticFeedbackController().triggerSuccessPulse();
                }}
                className="w-full accent-cyan-400 cursor-crosshair"
              />
            </div>

            <div className="space-y-1 bg-black/40 p-2.5 border border-white/5 rounded-lg text-[8.5px] font-mono">
              <div className="flex justify-between">
                <span className="text-gray-500">POOL POOL SIZE:</span>
                <span className="text-white">{warmPoolSize} / 16 warm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">SANDBOX COLD START:</span>
                <span className={`font-black ${coldStartLatency > 5 ? "text-amber-500 animate-pulse" : "text-emerald-400"}`}>
                  {coldStartLatency} ms
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={handlePrewarm}
              disabled={isPrewarming}
              className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-800 text-black font-black uppercase text-[10px] tracking-widest rounded-xl cursor-pointer flex items-center justify-center gap-1.5 transition-colors shadow-[0_4px_15px_rgba(6,182,212,0.25)]"
            >
              {isPrewarming ? (
                <>
                  <RefreshCw size={12} className="animate-spin" />
                  <span>PRE-WARMING CONTEXTS CLUSTERS ({prewarmProgress}%)</span>
                </>
              ) : (
                <>
                  <Play size={12} />
                  <span>TRIGGER PRE-WARPING SEQUENCE</span>
                </>
              )}
            </button>

            {isPrewarming && (
              <div className="w-full h-1 bg-black rounded-full overflow-hidden p-[0.5px]">
                <div className="h-full bg-cyan-400 rounded-full transition-all duration-200" style={{ width: `${prewarmProgress}%` }} />
              </div>
            )}
          </div>
        </div>

        {/* Dynamic incoming query rates and forecasts */}
        <div className="md:col-span-7 bg-black/35 rounded-xl border border-white/5 p-4 flex flex-col justify-between">
          <div className="space-y-2 flex-grow flex flex-col justify-between">
            <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase block mb-1">
              Incoming Request Volume Real-Time Telemetry
            </span>

            <div className="flex-grow min-h-[140px] h-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={requestRate}>
                  <defs>
                    <linearGradient id="reqColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={8} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={8} label={{ value: "Req/Min", angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.4)', fontSize: 7 }} />
                  <Tooltip contentStyle={{ backgroundColor: "#0b0b14", border: "1px solid rgba(255,255,255,0.1)", fontSize: "9px" }} />
                  <Area type="monotone" dataKey="requests" name="Queries Per Minute" stroke="#06b6d4" fillOpacity={1} fill="url(#reqColor)" strokeWidth={1.5} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex justify-between items-center text-[7.5px] font-semibold text-gray-500 font-mono mt-3 border-t border-white/5 pt-3">
            <span>PRE-WARM TRIGGER THRESHOLD: &gt;50 req/min</span>
            <span>GDPR COMPLIANT METRIC EXPOSURE ONLY</span>
          </div>
        </div>

      </div>
    </div>
  );
}
