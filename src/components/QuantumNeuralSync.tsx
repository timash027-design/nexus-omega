import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, Cpu, Sliders, Activity, AlertOctagon, RefreshCw, Layers, CheckCircle2, Server } from "lucide-react";
import { getHapticFeedbackController } from "../lib/PhysicalHapticFeedbackController";

export default function QuantumNeuralSync() {
  const [allocationMode, setAllocationMode] = useState<"equilibrium" | "overdrive" | "focused">("equilibrium");
  const [plannerAllocation, setPlannerAllocation] = useState(35);
  const [coderAllocation, setCoderAllocation] = useState(35);
  const [criticAllocation, setCriticAllocation] = useState(30);

  const [simulatedOverlap, setSimulatedOverlap] = useState(0.42); // latent space similarity overlap
  const [bottleneckRisk, setBottleneckRisk] = useState(12); // % bottleneck risk
  const [tokenSyncEfficiency, setTokenSyncEfficiency] = useState(94.2);

  // Trigger brief haptic pulse on change for critical alignment or user awareness
  const handleAllocationChange = (type: "planner" | "coder" | "critic", val: number) => {
    if (type === "planner") setPlannerAllocation(val);
    if (type === "coder") setCoderAllocation(val);
    if (type === "critic") setCriticAllocation(val);

    // Provide soft vibration feedback confirming sync
    getHapticFeedbackController().triggerSuccessPulse();
  };

  // Re-calculate mock cross-agent metrics based on token distribution
  useEffect(() => {
    const total = plannerAllocation + coderAllocation + criticAllocation;
    // Standard deviations or disparities increases bottleneck risk
    const mean = total / 3;
    const variance = (
      Math.pow(plannerAllocation - mean, 2) + 
      Math.pow(coderAllocation - mean, 2) + 
      Math.pow(criticAllocation - mean, 2)
    ) / 3;
    
    // Higher variance (imbalance) can trigger bottleneck states
    const computedLeak = Math.max(5, Math.min(95, parseFloat((10 + variance * 0.45).toFixed(1))));
    setBottleneckRisk(computedLeak);

    // Optimal sync when coder/critic are balanced with planner
    const syncQuality = Math.max(45, Math.min(99.9, parseFloat((100 - (variance * 0.2) - (computedLeak * 0.1)).toFixed(1))));
    setTokenSyncEfficiency(syncQuality);

    // Latent space alignment factor
    setSimulatedOverlap(parseFloat((0.2 + (total / 180) - (variance * 0.002)).toFixed(2)));

    // If bottleneck risk spikes beyond 45%, trigger warning haptics automatically
    if (computedLeak > 45) {
      getHapticFeedbackController().triggerCriticalAlertPulse();
    }
  }, [plannerAllocation, coderAllocation, criticAllocation]);

  return (
    <div className="w-full bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col gap-5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-indigo-500/5 pointer-events-none" />

      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <Layers className="text-purple-400" size={15} />
          <span className="text-[10px] font-mono font-black text-purple-400 uppercase tracking-widest">
            Quantum Neural Sync [Latent Bottleneck Optimizer]
          </span>
        </div>
        <span className="px-2.5 py-1 bg-purple-500/10 border border-purple-500/20 rounded font-mono text-[8px] text-purple-400 uppercase font-black">
          L7 Latent alignment
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 z-10 relative">
        {/* Metric Overview Row */}
        <div className="md:col-span-4 bg-white/2 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest block">
              Latent Space Analytics
            </span>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-black/40 p-2.5 rounded border border-white/5 font-mono">
                <span className="text-[7.5px] text-gray-500 font-bold uppercase">MUTUAL INFORMATION OVERLAP:</span>
                <span className="text-sm font-black text-white">{(simulatedOverlap * 100).toFixed(0)}%</span>
              </div>

              <div className="flex justify-between items-center bg-black/40 p-2.5 rounded border border-white/5 font-mono">
                <span className="text-[7.5px] text-gray-500 font-bold uppercase">COMMUNICATION BOTTLENECK:</span>
                <span className={`text-sm font-black ${bottleneckRisk > 45 ? "text-red-400" : "text-white"}`}>
                  {bottleneckRisk}%
                </span>
              </div>

              <div className="flex justify-between items-center bg-black/40 p-2.5 rounded border border-white/5 font-mono">
                <span className="text-[7.5px] text-gray-500 font-bold uppercase">TOKEN SYNC EFFICIENCY:</span>
                <span className="text-sm font-black text-purple-400">{tokenSyncEfficiency}%</span>
              </div>
            </div>
          </div>

          <div className="p-3 bg-purple-500/5 border border-purple-500/10 rounded-lg text-[8px] text-gray-400 leading-normal font-mono">
            <p className="text-purple-300 font-black mb-1 uppercase text-[8.5px]">Latent Bottleneck Warning:</p>
            <p>Significant imbalances (high variance) in token allocation skew semantic density, triggering network routing delays up to 140ms.</p>
          </div>
        </div>

        {/* Adjusting Token Allocation */}
        <div className="md:col-span-8 bg-black/35 rounded-xl border border-white/5 p-4 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase block">
              Agent Token Allocation Balancing Weights
            </span>

            <div className="space-y-3">
              {/* Planner Sliders */}
              <div className="space-y-1 bg-black/20 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-[8px] font-mono font-bold">
                  <span className="text-white">META-PLANNER TOKEN LIMIT</span>
                  <span className="text-purple-400">{plannerAllocation}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={plannerAllocation}
                  onChange={(e) => handleAllocationChange("planner", Number(e.target.value))}
                  className="w-full accent-purple-400 cursor-crosshair"
                />
              </div>

              {/* Coder Sliders */}
              <div className="space-y-1 bg-black/20 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-[8px] font-mono font-bold">
                  <span className="text-white">SOVEREIGN CODER TOKEN LIMIT</span>
                  <span className="text-[#00f0ff]">{coderAllocation}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={coderAllocation}
                  onChange={(e) => handleAllocationChange("coder", Number(e.target.value))}
                  className="w-full accent-[#00f0ff] cursor-crosshair"
                />
              </div>

              {/* Critic Sliders */}
              <div className="space-y-1 bg-black/20 p-3 rounded-xl border border-white/5">
                <div className="flex justify-between items-center text-[8px] font-mono font-bold">
                  <span className="text-white">CONSTITUTIONAL AUDITOR LIMIT</span>
                  <span className="text-emerald-400">{criticAllocation}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={criticAllocation}
                  onChange={(e) => handleAllocationChange("critic", Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-crosshair"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center border-t border-white/5 pt-3.5 mt-4 text-[8px] font-semibold text-gray-500 font-mono">
            <span>MUTUAL OVERLAP TARGET: 0.1-0.9</span>
            <span>GDPR COMPLIANT LOCAL COMPUTE MATRIX</span>
          </div>
        </div>
      </div>
    </div>
  );
}
