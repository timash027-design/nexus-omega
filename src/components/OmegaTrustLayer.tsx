
import React from 'react';
import { Shield, FileText, Lock, CheckCircle2 } from 'lucide-react';
import { useOmega } from '../contexts/OmegaOrchestrator';

export default function OmegaTrustLayer() {
  const { state, verifyDecision } = useOmega();

  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
            <Shield className="text-amber-400" />
            <h2 className="text-lg font-bold text-white uppercase tracking-wider">
            Omega Trust Layer™
            </h2>
        </div>
        <div className="bg-zinc-900 px-3 py-1 rounded border border-zinc-800 text-xs font-mono text-emerald-400">
            TS: {state.trustScore.toFixed(1)}%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Identity", icon: Lock },
          { label: "Audit", icon: FileText },
          { label: "Compliance", icon: CheckCircle2 }
        ].map(item => (
          <div key={item.label} className="bg-zinc-900 p-3 rounded text-center border border-zinc-800">
            <item.icon className="mx-auto mb-2 text-zinc-500" size={16} />
            <span className="text-[10px] font-bold text-zinc-400 uppercase">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-bold text-zinc-500 uppercase">Audit Ledger</h3>
        {state.audits.map(log => (
          <div key={log.id} className="flex justify-between items-center bg-zinc-900 p-2 rounded text-[10px] font-mono text-zinc-300 border border-zinc-800">
            <span>{log.id}</span>
            <span>{log.action}</span>
            <button 
                onClick={() => verifyDecision(log.id)}
                className={`px-2 py-0.5 rounded ${log.verified ? 'bg-emerald-900 text-emerald-300' : 'bg-zinc-800 hover:bg-zinc-700'}`}
            >
                {log.verified ? 'VERIFIED' : 'VERIFY'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
