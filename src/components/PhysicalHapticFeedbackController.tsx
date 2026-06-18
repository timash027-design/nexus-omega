import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Wifi, ShieldCheck, Zap, Activity, HelpCircle, Smartphone, AlertTriangle } from "lucide-react";
import { getHapticFeedbackController } from "../lib/PhysicalHapticFeedbackController";

export default function PhysicalHapticFeedbackController() {
  const [isSupported, setIsSupported] = useState(false);
  const [history, setHistory] = useState<{ id: string; time: string; label: string; pattern: string }[]>([]);
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  useEffect(() => {
    const controller = getHapticFeedbackController();
    setIsSupported(controller.checkSupport());

    // Register listener to update history dashboard
    controller.registerChangeListener((label, pattern) => {
      setLastTriggered(label);
      setHistory(prev => [
        {
          id: Math.random().toString(36).substr(2, 9),
          time: new Date().toLocaleTimeString(),
          label,
          pattern: `[${pattern.join(", ")}] ms`
        },
        ...prev.slice(0, 4)
      ]);
      
      // Reset indicator
      setTimeout(() => setLastTriggered(null), 1000);
    });
  }, []);

  const handleTestPulse = (type: "success" | "warning" | "critical" | "anomaly") => {
    const controller = getHapticFeedbackController();
    if (type === "success") controller.triggerSuccessPulse();
    if (type === "warning") controller.triggerWarningPulse();
    if (type === "critical") controller.triggerCriticalAlertPulse();
    if (type === "anomaly") controller.triggerAnomalyPulse();
  };

  return (
    <div className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col gap-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 to-rose-500/5 pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Smartphone className="text-pink-400 animate-pulse" size={15} />
          <span className="text-[10px] font-mono font-black text-pink-400 uppercase tracking-widest">
            Haptic Alert Feedback Dispatcher [Physical Safety]
          </span>
        </div>
        <span className={`px-2.5 py-1 rounded font-mono text-[8px] uppercase font-black ${
          isSupported ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-zinc-800 text-gray-500 border border-white/5"
        }`}>
          {isSupported ? "Vibration API Supported" : "Simulating Desktop Mode"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 relative z-10 text-gray-300">
        
        {/* Mobile simulator warning */}
        <div className="md:col-span-5 bg-white/2 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block">
              Situational Awareness Engine
            </span>
            <p className="text-[9px] text-gray-400 leading-relaxed font-semibold">
              Translating digital cyber threats and sandbox peak anomalies into physical mechanical force, ensuring field technicians maintain immediate awareness.
            </p>
          </div>

          <div className="flex gap-2.5">
            <div className="flex-grow bg-black/40 border border-white/5 rounded-xl p-3 text-center">
              <span className="text-[7px] text-gray-500 font-bold block uppercase mb-1">Last Haptic Response</span>
              <span className="text-xs font-black font-mono text-pink-400">
                {lastTriggered ? lastTriggered : "STANDBY"}
              </span>
            </div>
          </div>
        </div>

        {/* Buttons grid */}
        <div className="md:col-span-7 bg-black/50 border border-white/5 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase block mb-3.5">
              Trigger Interactive Haptic Sequences
            </span>
            
            <div className="grid grid-cols-2 gap-3.5">
              <button
                onClick={() => handleTestPulse("success")}
                className="p-3 bg-emerald-500/10 hover:bg-emerald-500 hover:text-black border border-emerald-500/20 hover:border-emerald-505 rounded-xl text-[9px] font-mono font-black uppercase text-emerald-400 transition-all cursor-pointer flex flex-col gap-1 items-center justify-center text-center"
              >
                <span>Success Confirmation</span>
                <span className="text-[7.5px] text-gray-500 font-normal">[60ms]</span>
              </button>

              <button
                onClick={() => handleTestPulse("warning")}
                className="p-3 bg-amber-500/10 hover:bg-amber-500 hover:text-black border border-amber-500/20 hover:border-amber-505 rounded-xl text-[9px] font-mono font-black uppercase text-amber-500 transition-all cursor-pointer flex flex-col gap-1 items-center justify-center text-center"
              >
                <span>Peak Load warning</span>
                <span className="text-[7.5px] text-gray-500 font-normal">[100ms, 80ms, 120ms]</span>
              </button>

              <button
                onClick={() => handleTestPulse("critical")}
                className="p-3 bg-rose-500/10 hover:bg-rose-500 hover:text-black border border-rose-500/20 hover:border-[#f43f5e] rounded-xl text-[9px] font-mono font-black uppercase text-[#f43f5e] transition-all cursor-pointer flex flex-col gap-1 items-center justify-center text-center col-span-1"
              >
                <span>Anomalous Breakout</span>
                <span className="text-[7.5px] text-gray-500 font-normal">Complex alert pulse</span>
              </button>

              <button
                onClick={() => handleTestPulse("anomaly")}
                className="p-3 bg-purple-500/10 hover:bg-purple-500 hover:text-black border border-purple-500/20 hover:border-purple-505 rounded-xl text-[9px] font-mono font-black uppercase text-purple-400 transition-all cursor-pointer flex flex-col gap-1 items-center justify-center text-center col-span-1"
              >
                <span>Grid instability</span>
                <span className="text-[7.5px] text-gray-500 font-normal">High priority flickers</span>
              </button>
            </div>
          </div>

          {/* Test haptic logs */}
          <div className="mt-4 border-t border-white/5 pt-3">
            <span className="text-[7.5px] text-gray-500 font-black tracking-widest block uppercase mb-1">
              Haptic Dispatch Logs
            </span>
            <div className="space-y-1 font-mono text-[7.5px] text-gray-400 max-h-[60px] overflow-y-auto">
              {history.map((h) => (
                <div key={h.id} className="flex justify-between border-b border-white/[0.02] pb-0.5 last:border-0 last:pb-0">
                  <span className="text-pink-400 font-bold">[{h.time}] {h.label}</span>
                  <span className="text-gray-500">{h.pattern}</span>
                </div>
              ))}
              {history.length === 0 && (
                <div className="text-gray-600 italic">No haptic triggers mapped yet. Press components to verify.</div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
