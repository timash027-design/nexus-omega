import React from 'react';
import { Shield, TrendingUp, Cpu, Database, Zap, Binary } from 'lucide-react';
import { historicalMetrics } from '../core/v6/intelligenceIndex';

export default function IntelligenceCapitalView() {
  return (
    <div className="p-8 bg-zinc-950 text-white min-h-screen space-y-8 font-sans">
      <div className="flex justify-between items-end border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">INTELLIGENCE CAPITAL</h1>
          <p className="text-zinc-500 font-mono text-sm">OMEGA ASSET REGISTRY v1.0 // CAPITAL ACCUMULATION LAYER</p>
        </div>
        <div className="flex gap-6">
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest">System OII-X Score</div>
              <div className="text-2xl font-bold text-emerald-400">96.8</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Asset Distribution */}
        <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
           <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Asset Inventory</h3>
              <button className="text-[10px] bg-zinc-800 px-3 py-1 rounded text-zinc-300">Convert Proofs to Assets</button>
           </div>
           
           <div className="grid grid-cols-1 gap-4">
              {[
                { id: 'AST-992', name: 'Logistics Optimization Strat', type: 'DECISION', impact: '$42M', roi: '+12.4%', trust: 0.99 },
                { id: 'AST-441', name: 'Causal Risk Predictor', type: 'PREDICTION', impact: '$18M', roi: '+8.2%', trust: 0.98 },
                { id: 'AST-112', name: 'Neural Grid Arbiter', type: 'AGENT', impact: '$12M', roi: '+15.1%', trust: 0.96 },
              ].map(asset => (
                <div key={asset.id} className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl flex items-center justify-between group hover:border-zinc-600 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-900 rounded-lg flex items-center justify-center">
                      <Database className="text-zinc-500" size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{asset.name}</div>
                      <div className="text-[10px] text-zinc-500 font-mono uppercase">{asset.id} // TYPE: {asset.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-[10px] text-zinc-500 uppercase">Impact</div>
                      <div className="text-xs font-bold text-amber-500">{asset.impact}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] text-zinc-500 uppercase">Trust</div>
                      <div className="text-xs font-bold text-emerald-500">{(asset.trust * 100).toFixed(0)}%</div>
                    </div>
                    <button className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                      <TrendingUp size={16} className="text-zinc-500" />
                    </button>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Global OII-X Components */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-8">
           <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">OII-X Benchmark</h3>
           <div className="space-y-6">
              {[
                { label: 'Reasoning', value: 98.2, color: 'bg-blue-500' },
                { label: 'Simulation', value: 96.4, color: 'bg-purple-500' },
                { label: 'Execution', value: 94.1, color: 'bg-emerald-500' },
                { label: 'Proof Density', value: 99.2, color: 'bg-amber-500' },
                { label: 'Trust Score', value: 98.8, color: 'bg-red-500' },
                { label: 'Adaptation', value: 92.5, color: 'bg-pink-500' },
              ].map(metric => (
                <div key={metric.label} className="space-y-2">
                   <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-widest">
                      <span className="text-zinc-500">{metric.label}</span>
                      <span>{metric.value}</span>
                   </div>
                   <div className="w-full h-1 bg-zinc-950 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.value}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full ${metric.color}`}
                      />
                   </div>
                </div>
              ))}
           </div>
           
           <div className="pt-6 border-t border-zinc-800 text-center">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2 font-bold italic">Standard Certification Active</div>
              <Shield className="mx-auto text-emerald-500/50" size={24} />
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Experience Memory Summary */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
           <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
              <Binary size={18} /> Experience Memory Flow
           </h3>
           <div className="h-48 flex items-end justify-between gap-2 px-2">
              {[65, 42, 78, 92, 54, 88, 76, 95, 44, 67, 82, 91].map((val, i) => (
                <div key={i} className="flex-1 space-y-2 group cursor-pointer">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    className="w-full bg-zinc-800 group-hover:bg-amber-500 transition-colors rounded-t-sm"
                  />
                  <div className="text-[8px] text-zinc-600 font-mono text-center group-hover:text-zinc-300">0{i}</div>
                </div>
              ))}
           </div>
           <p className="text-[10px] text-zinc-500 uppercase tracking-widest text-center">Cross-Domain Intelligence Transfer // Real-Time Update</p>
        </div>

        {/* Evolution Metrics */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6">
           <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400">Evolution Vector</h3>
              <Zap className="text-amber-500" size={16} />
           </div>
           <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                 <div className="text-xs font-bold uppercase text-zinc-400">Learning Velocity</div>
                 <div className="text-emerald-400 font-mono">+1.24%/hr</div>
              </div>
              <div className="flex justify-between items-center p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                 <div className="text-xs font-bold uppercase text-zinc-400">Strategy Reuse</div>
                 <div className="text-blue-400 font-mono">82%</div>
              </div>
              <div className="flex justify-between items-center p-4 bg-zinc-950 border border-zinc-800 rounded-2xl">
                 <div className="text-xs font-bold uppercase text-zinc-400">Asset Resilience</div>
                 <div className="text-purple-400 font-mono">High</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

import { motion } from 'motion/react';
