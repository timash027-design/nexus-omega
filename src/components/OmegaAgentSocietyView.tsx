import React from 'react';
import { Users, ShieldCheck } from 'lucide-react';
import { agents } from '../core/agentSociety';

export default function OmegaAgentSocietyView() {
  return (
    <div className="bg-zinc-950 p-6 rounded-xl border border-zinc-800 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase flex items-center gap-2">
            <Users className="text-blue-400" size={16}/> Omega Agent Society™
        </h3>
        <div className="space-y-2">
            {agents.map(a => (
                <div key={a.name} className="flex justify-between items-center bg-zinc-900 p-2 rounded text-xs font-mono">
                    <span className='text-zinc-300'>{a.name}</span>
                    <span className='text-blue-400'>{a.skill}</span>
                    <span className='text-emerald-400'>{(a.trustScore * 100).toFixed(0)}%</span>
                </div>
            ))}
        </div>
    </div>
  );
}
