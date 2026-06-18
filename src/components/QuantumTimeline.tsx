import React from 'react';

export function QuantumTimeline({ anomalies, onSelect }: { anomalies: any[]; onSelect: (anomaly: any) => void }) {
  if (!anomalies || anomalies.length === 0) return null;

  return (
    <div id="quantum-timeline" className="absolute bottom-10 left-10 right-10 z-20 bg-black/60 backdrop-blur-sm p-4 rounded-xl border border-cyan-500/20 shadow-xl pointer-events-auto">
      <h5 className="text-[10px] text-cyan-400 font-bold mb-2 uppercase tracking-[.1em]">Temporal_Anomaly_Scrubber</h5>
      <input
        type="range"
        min="0"
        max={Math.max(0, anomalies.length - 1)}
        className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
        onChange={(e) => onSelect(anomalies[parseInt(e.target.value)])}
      />
      <div className="flex justify-between text-gray-500 text-[9px] mt-1.5 font-mono">
        <span>T-{anomalies.length}</span>
        <span>T-0</span>
      </div>
    </div>
  );
}
