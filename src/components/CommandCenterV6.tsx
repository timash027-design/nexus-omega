
import React from 'react';
import { Network, Brain, ShoppingBag, Radio, Award } from 'lucide-react';

export default function CommandCenterV6() {
  return (
    <div className="p-6 bg-zinc-950 text-white rounded-xl border border-zinc-900 space-y-6">
      <div className="flex justify-between items-center">
          <h1 className="text-2xl font-black uppercase tracking-tighter">NEXUS OMEGA v6.0</h1>
          <div className='flex gap-2 text-xs font-mono bg-zinc-900 border border-zinc-800 p-2 rounded'>
              <span className='text-emerald-400'>● ENTERPRISE NETWORK ACTIVE</span>
          </div>
      </div>
      
      <div className="grid grid-cols-5 gap-4">
        {[
            { name: "INDUSTRY PACKS", icon: Brain, color: "text-blue-400" },
            { name: "KNOWLEDGE EXCH", icon: Network, color: "text-purple-400" },
            { name: "AGENT MARKET", icon: ShoppingBag, color: "text-indigo-400" },
            { name: "AUTONOMY PLAN", icon: Radio, color: "text-emerald-400" },
            { name: "CERTIFICATION", icon: Award, color: "text-amber-400" },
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
