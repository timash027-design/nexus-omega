
import React from 'react';
import { Globe, BrainCircuit, Activity, ShieldCheck, Database, Zap, Layers } from 'lucide-react';

export default function CommandCenterV5() {
  return (
    <div className="p-6 bg-zinc-950 text-white rounded-xl border border-zinc-900 space-y-6">
      <div className="flex justify-between items-center">
          <h1 className="text-2xl font-black uppercase tracking-tighter">NEXUS OMEGA v5.0</h1>
          <div className='flex gap-2 text-xs font-mono bg-zinc-900 border border-zinc-800 p-2 rounded'>
              <span className='text-emerald-400'>● META GOVERNANCE ACTIVE</span>
          </div>
      </div>
      
      <div className="grid grid-cols-6 gap-4">
        {[
            { name: "WORLD VIEW", icon: Globe, color: "text-blue-400" },
            { name: "FUTURE MAP", icon: Layers, color: "text-purple-400" },
            { name: "STRATEGY", icon: Target, color: "text-indigo-400" },
            { name: "AGENTS", icon: Users, color: "text-emerald-400" },
            { name: "VALUE PROOFS", icon: ShieldCheck, color: "text-amber-400" },
            { name: "LEDGER", icon: Database, color: "text-rose-400" },
        ].map(item => (
            <div key={item.name} className="p-4 border border-zinc-800 rounded bg-zinc-900 flex flex-col items-center justify-center gap-2">
                <item.icon className={item.color} size={24}/>
                <div className='font-bold text-[10px]'>{item.name}</div>
            </div>
        ))}
      </div>
    </div>
  );
}
// Note: Fixed missing imports
import { Target, Users } from 'lucide-react';
