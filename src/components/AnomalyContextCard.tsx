import React from 'react';
import { X } from 'lucide-react';

export function AnomalyContextCard({ anomaly, onClose }: { anomaly: any; onClose: () => void }) {
  return (
    <div id="anomaly-context-card" className="absolute top-20 right-10 w-80 bg-black/80 backdrop-blur-md border border-cyan-500/30 p-5 rounded-xl z-20 shadow-2xl pointer-events-auto">
      <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-white transition-colors">
        <X size={18} />
      </button>
      <h4 className="text-cyan-400 font-bold text-sm tracking-wide uppercase">Quantum Anomaly {anomaly.id}</h4>
      <div className="text-gray-400 text-[10px] mt-1 font-mono uppercase tracking-widest">Detected: {new Date().toLocaleTimeString()}</div>
      <p className="text-gray-300 text-xs mt-4 leading-relaxed">{anomaly.description || "Quantum fluctuation detected in sector 7-A. No immediate risk, monitoring for stabilization."}</p>
      
      <div className="mt-4 pt-4 border-t border-cyan-500/20 flex justify-between items-center text-[10px] font-mono text-cyan-900">
        <span>STABILITY: {((Math.random() * 0.5) + 0.5).toFixed(2)}</span>
        <span className="text-cyan-500">PROBABILITY: HIGH</span>
      </div>
    </div>
  );
}
