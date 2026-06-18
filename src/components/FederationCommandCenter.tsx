import React, { useState } from 'react';
import { Network, Shield, Landmark, Globe, Activity } from 'lucide-react';

export default function FederationCommandCenter() {
  const [activeNodes] = useState([
    { id: 'NODE-1', domain: 'Defense', status: 'SYNCHRONIZED', trust: 0.99 },
    { id: 'NODE-2', domain: 'Finance', status: 'VALIDATING', trust: 0.97 },
    { id: 'NODE-3', domain: 'Health', status: 'PENDING', trust: 0.94 },
  ]);

  return (
    <div className="p-8 bg-zinc-950 text-white min-h-screen space-y-8 font-sans">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">NEXUS OMEGA™ FEDERATION</h1>
          <p className="text-zinc-500 font-mono text-sm">INTELLIGENCE SOVEREIGNTY LAYER v1.0 // FEDERATION CLASS</p>
        </div>
        <div className="flex items-center gap-4 bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl">
          <div className="text-right">
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Federation Status</div>
            <div className="text-emerald-400 font-bold">STABLE // MULTI-DOMAIN ACTIVE</div>
          </div>
          <Activity className="text-emerald-400 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Domains Linked', value: '1,242', icon: Globe, color: 'text-blue-400' },
          { label: 'Shared Patterns', value: '8.4M', icon: Network, color: 'text-purple-400' },
          { label: 'Consensus Rate', value: '99.4%', icon: Shield, color: 'text-emerald-400' },
          { label: 'Gov Council', value: 'ACTIVE', icon: Landmark, color: 'text-amber-400' },
        ].map((stat) => (
          <div key={stat.label} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl space-y-2">
            <div className="flex justify-between items-center">
              <stat.icon className={stat.color} size={20} />
              <div className="text-[10px] text-zinc-500 font-mono">0xFE</div>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
           <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Federated Intelligence Ledger</h3>
           <div className="space-y-4">
              {activeNodes.map(node => (
                <div key={node.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center border border-zinc-800 group-hover:border-zinc-600">
                      <Network size={18} className="text-zinc-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{node.domain} Domain Node</div>
                      <div className="text-[10px] text-zinc-500 font-mono">{node.id} // TRUST: {node.trust}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className={`text-[10px] font-bold px-2 py-1 rounded border ${
                      node.status === 'SYNCHRONIZED' ? 'bg-emerald-900/20 text-emerald-400 border-emerald-900/50' : 
                      node.status === 'VALIDATING' ? 'bg-amber-900/20 text-amber-400 border-amber-900/50' :
                      'bg-zinc-900 text-zinc-500 border-zinc-800'
                    }`}>
                      {node.status}
                    </div>
                    <button className="text-[10px] font-bold text-zinc-500 hover:text-white uppercase tracking-widest underline decoration-zinc-700 underline-offset-4">Decrypt Metadata</button>
                  </div>
                </div>
              ))}
           </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Civilization Memory</h3>
          <div className="space-y-6">
             <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                <div className="flex justify-between items-center mb-4">
                   <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Global Pattern Density</span>
                   <span className="text-[10px] text-emerald-400 font-mono">+12.4% / HR</span>
                </div>
                <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                   <div className="h-full bg-emerald-500" style={{ width: '78%' }}></div>
                </div>
             </div>

             <div className="space-y-2">
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2 font-bold">Validated Strategies</div>
                {['Supply Chain Resilience', 'Causal Fraud Detection', 'Energy Nexus Optimization'].map(strategy => (
                  <div key={strategy} className="flex items-center gap-2 text-xs text-zinc-300">
                    <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
                    {strategy}
                  </div>
                ))}
             </div>

             <div className="pt-4 border-t border-zinc-800">
                <button className="w-full bg-white text-black text-xs font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors uppercase tracking-widest">Launch Consensus Protocol</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
