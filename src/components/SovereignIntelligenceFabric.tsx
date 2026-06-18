import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Network, Activity, Cpu, Database, Zap, 
  ShieldCheck, Infinity as InfinityIcon, Share2, 
  Binary, GitBranch, Search, FlaskConical, Boxes, Eye, TrendingUp, Landmark, Brain
} from 'lucide-react';

export default function SovereignIntelligenceFabric() {
  const [activeTab, setActiveTab] = useState<'REASONING' | 'CAUSAL' | 'COUNTERFACTUAL' | 'DISCOVERY'>('REASONING');
  
  const [osiData] = useState({
    reasoning: 98.4,
    discovery: 96.2,
    causality: 94.8,
    simulation: 97.1,
    proof: 99.2,
    execution: 95.5,
    economicImpact: 98.9
  });

  const compositeScore = (Object.values(osiData).reduce((a, b) => a + b, 0) / 7).toFixed(1);

  return (
    <div className="p-8 bg-zinc-950 text-white min-h-screen space-y-8 font-sans selection:bg-amber-500/30">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-8">
        <div className="space-y-1">
          <h1 className="text-5xl font-black uppercase tracking-tighter bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
            SOVEREIGN FABRIC v9.0
          </h1>
          <p className="text-zinc-500 font-mono text-sm tracking-[0.2em]">INTELLIGENCE OPERATING SYSTEM // OMEGA CLASS INFRASTRUCTURE</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="text-right">
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Composite OSI Index</div>
            <div className="text-4xl font-black text-amber-500">{compositeScore}</div>
          </div>
          <div className="h-12 w-[2px] bg-zinc-800" />
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-zinc-950 shadow-xl overflow-hidden bg-zinc-900 flex items-center justify-center">
                 <Cpu size={14} className="text-zinc-500" />
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-zinc-950 bg-amber-500 flex items-center justify-center text-[10px] font-black text-black">
              +12
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-4">
        {Object.entries(osiData).map(([key, value]) => (
          <div key={key} className="bg-zinc-900/50 border border-zinc-800/50 p-4 rounded-xl border-b-2 hover:border-b-amber-500 transition-all group">
            <div className="text-[8px] text-zinc-500 uppercase tracking-widest mb-1 group-hover:text-amber-500 transition-colors font-bold">{key}</div>
            <div className="text-xl font-bold font-mono tracking-tighter">{value}%</div>
            <div className="w-full h-1 bg-zinc-950 mt-2 rounded-full overflow-hidden">
               <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }} 
                className="h-full bg-zinc-700 group-hover:bg-amber-500 transition-colors"
               />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-zinc-600 mb-4 px-2">Navigation Layers</h3>
          {[
            { id: 'REASONING', label: 'Meta-Reasoning', icon: Brain, color: 'text-blue-400' },
            { id: 'CAUSAL', label: 'Causal Graph', icon: GitBranch, color: 'text-purple-400' },
            { id: 'COUNTERFACTUAL', label: 'Counterfactual', icon: Boxes, color: 'text-emerald-400' },
            { id: 'DISCOVERY', label: 'Discovery Fabric', icon: Search, color: 'text-amber-400' },
          ].map((layer) => (
            <button
              key={layer.id}
              onClick={() => setActiveTab(layer.id as any)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                activeTab === layer.id 
                ? 'bg-zinc-900 border-zinc-700 shadow-2xl text-white' 
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <div className={`p-2 rounded-xl bg-zinc-950 border border-zinc-800 ${activeTab === layer.id ? 'shadow-[0_0_15px_rgba(0,0,0,0.5)]' : ''}`}>
                <layer.icon size={20} className={activeTab === layer.id ? layer.color : ''} />
              </div>
              <span className="font-bold text-sm uppercase tracking-tight">{layer.label}</span>
            </button>
          ))}
          
          <div className="pt-8 px-2 space-y-6">
             <div className="space-y-4 p-6 bg-zinc-900 rounded-3xl border border-zinc-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <ShieldCheck size={40} />
                </div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Autonomous R&D Loop</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  System currently exploring <span className="text-white font-bold italic">Solar Yield Inefficiency</span> mechanism in sub-sector 42.
                </p>
                <div className="flex gap-2">
                   <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                   <div className="text-[10px] font-mono text-emerald-500 uppercase">Discovering Patterns...</div>
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
             {activeTab === 'REASONING' && <ReasoningLayer key="reasoning" />}
             {activeTab === 'CAUSAL' && <CausalLayer key="causal" />}
             {activeTab === 'COUNTERFACTUAL' && <CounterfactualLayer key="counterfactual" />}
             {activeTab === 'DISCOVERY' && <DiscoveryLayer key="discovery" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ReasoningLayer() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">Meta-Reasoning Evaluation</h2>
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-900/20 border border-blue-800/50 rounded-full">
            <Activity size={14} className="text-blue-400" />
            <span className="text-[10px] font-black text-blue-400 uppercase">Live Trace</span>
          </div>
        </div>
        
        <div className="space-y-4">
          {[
            { q: "Optimal capital allocation for Project Phoenix v2?", paths: 3, strategy: "Risk-Adjusted Causal Parity", confidence: 99.1 },
            { q: "Supply chain bottleneck mitigation for sector 12?", paths: 5, strategy: "Redundant Path Synthesis", confidence: 97.4 },
          ].map((trace, i) => (
            <div key={i} className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors space-y-4">
               <div className="flex justify-between items-start">
                  <div className="space-y-1">
                     <div className="text-lg font-bold text-zinc-100">{trace.q}</div>
                     <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">{trace.paths} Candidate Reasoning Paths Evaluated</div>
                  </div>
                  <div className="text-right">
                     <div className="text-xl font-black text-blue-400">{trace.confidence}%</div>
                     <div className="text-[10px] text-zinc-500 uppercase">Confidence</div>
                  </div>
               </div>
               <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800 border-l-4 border-l-blue-500">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest mb-2">Selected Reasoning Mechanism</div>
                  <div className="text-sm font-bold text-blue-300">{trace.strategy}</div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function CausalLayer() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">Causal Intelligence Graph</h2>
          <div className="text-[10px] text-zinc-500 font-mono">152,442 VERTICES // 4.2M EDGES</div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {[
             { cause: "Market Volatility", effect: "Liquidity Drain", mechanism: "Neural Arbitrage Lag", prob: 0.94 },
             { cause: "Inventory Delay", effect: "Production Halt", mechanism: "JIT Fragility", prob: 0.88 },
             { cause: "Energy Nexus Spike", effect: "Margin Compression", mechanism: "Static Contract Inertia", prob: 0.96 },
             { cause: "Worker Turnover", effect: "Knowledge Loss", mechanism: "Implicit Pattern Erosion", prob: 0.82 },
           ].map((edge, i) => (
             <div key={i} className="p-6 bg-zinc-950 rounded-2xl border border-zinc-800 space-y-4">
                <div className="flex items-center gap-4">
                   <div className="text-xs font-black uppercase tracking-widest text-zinc-500">{edge.cause}</div>
                   <div className="flex-1 h-[1px] bg-zinc-800 relative">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-950 px-2 text-[10px] font-mono text-purple-400">{(edge.prob * 100).toFixed(0)}%</div>
                   </div>
                   <div className="text-xs font-black uppercase tracking-widest text-zinc-200">{edge.effect}</div>
                </div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-[0.2em]">Mechanism: <span className="text-zinc-300 italic">{edge.mechanism}</span></div>
             </div>
           ))}
        </div>
      </div>
    </motion.div>
  );
}

function CounterfactualLayer() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-8">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter">Counterfactual Analysis Universe</h2>
        
        <div className="grid grid-cols-3 gap-6">
           <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-2">
              <div className="text-[10px] text-zinc-500 uppercase">Actual Outcome</div>
              <div className="text-2xl font-black text-zinc-100">-$1.2M</div>
              <div className="text-[8px] text-zinc-600 font-mono uppercase tracking-[0.2em]">Historical Baseline</div>
           </div>
           <div className="bg-emerald-900/10 p-6 rounded-2xl border border-emerald-900/30 space-y-2">
              <div className="text-[10px] text-emerald-500 uppercase font-bold">Counterfactual Best</div>
              <div className="text-2xl font-black text-emerald-400">+$3.4M</div>
              <div className="text-[8px] text-emerald-600 font-mono uppercase tracking-[0.2em]">Strategy Hybrid v2</div>
           </div>
           <div className="bg-amber-900/10 p-6 rounded-2xl border border-amber-900/30 space-y-2">
              <div className="text-[10px] text-amber-500 uppercase font-bold">Avoidable Risk</div>
              <div className="text-2xl font-black text-amber-400">+$4.6M</div>
              <div className="text-[8px] text-amber-600 font-mono uppercase tracking-[0.2em]">Catastrophe Prevention</div>
           </div>
        </div>

        <div className="p-8 bg-zinc-950 rounded-3xl border border-zinc-800 space-y-4">
           <div className="text-sm font-bold uppercase tracking-widest text-zinc-400">Decision Delta Intelligence</div>
           <p className="text-xs text-zinc-500 leading-normal">
             The deviation from optimal strategy in <span className="text-white">Batch-992</span> was caused by <span className="text-amber-500">Static Reasoning Penalty</span>. Implementing v9 counterfactual learning would have recovered <span className="text-emerald-500 font-bold">$2.8M</span> in real-time efficiency.
           </p>
           <button className="text-[10px] font-black uppercase text-blue-400 tracking-widest border-b border-blue-900 hover:border-blue-400 transition-all">Feed into Strategy Genome</button>
        </div>
      </div>
    </motion.div>
  );
}

function DiscoveryLayer() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">Autonomous Discovery Fabric</h2>
          <button className="bg-white text-black px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-colors">Start Experiment</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           {[
             { target: "Energy Grid Phase Shift", value: "$8.5M", status: "EXPLORING", complexity: "HIGH" },
             { target: "Causal Loop in Fleet Logistics", value: "$2.1M", status: "RESOLVED", complexity: "MEDIUM" },
             { target: "Neural Pattern Degeneracy", value: "$12M", status: "QUEUED", complexity: "EXTREME" },
             { target: "Strategic Inventory Buffering", value: "$4.2M", status: "EXPLORING", complexity: "LOW" },
           ].map((item, i) => (
             <div key={i} className="p-6 bg-zinc-950 rounded-2xl border border-zinc-800 group hover:border-zinc-600 transition-all cursor-crosshair">
                <div className="flex justify-between items-start mb-4">
                   <div className={`text-[8px] font-black px-2 py-1 rounded ${
                     item.status === 'RESOLVED' ? 'bg-emerald-900/20 text-emerald-400' : 
                     item.status === 'EXPLORING' ? 'bg-blue-900/20 text-blue-400' :
                     'bg-zinc-900 text-zinc-500'
                   }`}>
                      {item.status}
                   </div>
                   <div className="text-[10px] text-zinc-600 font-mono">COMPLEXITY: {item.complexity}</div>
                </div>
                <div className="text-lg font-bold mb-1 group-hover:text-amber-500 transition-colors">{item.target}</div>
                <div className="text-xl font-black text-zinc-300">EST. VALUE: {item.value}</div>
             </div>
           ))}
        </div>
      </div>
    </motion.div>
  );
}

