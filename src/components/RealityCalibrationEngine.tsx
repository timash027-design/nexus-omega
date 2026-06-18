import React from 'react';
import { RefreshCw } from 'lucide-react';

export default function RealityCalibrationEngine() {
  const calibrationData = [
    { label: "Q1 Strategy", pred: 12, actual: 14.2 },
    { label: "Q2 Operations", pred: 8, actual: 7.9 },
    { label: "Q3 R&D", pred: 15, actual: 16.8 },
  ];

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center gap-3">
        <RefreshCw className="text-blue-400" />
        <h2 className="text-lg font-bold text-white uppercase tracking-wider">
          Reality Calibration Engine™
        </h2>
      </div>

      <div className="space-y-4">
        {calibrationData.map((d) => (
          <div key={d.label} className="space-y-1">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-300">{d.label}</span>
              <span className="text-[10px] text-zinc-500">Pred: {d.pred}% • Actual: {d.actual}% • Variance: <span className={d.actual >= d.pred ? 'text-emerald-400' : 'text-rose-400'}>+{(d.actual - d.pred).toFixed(1)}%</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
