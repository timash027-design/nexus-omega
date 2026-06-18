import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Dna, Database, ShieldCheck, 
  ArrowUpRight, AlertCircle, RefreshCw, BarChart3, 
  Layers, Zap, Search, Brain, Activity, Target
} from 'lucide-react';
import { IntelligenceAsset, EvolutionProposal, FailureMemory } from '../types/v9_sovereign';

export default function IntelligenceEconomy() {
  const [activeTab, setActiveTab] = useState<'CAPITAL' | 'EVOLUTION' | 'FAILURES'>('CAPITAL');
  
  const [assets] = useState<IntelligenceAsset[]>([
    {
      id: 'ASSET-PRED-MAINT',
      type: 'STRATEGY',
      domain: 'Manufacturing',
      origin: { proofIds: ['P-101', 'P-202'], experiences: ['EXP-99'], lineage: [] },
      intelligence: { strategyLogic: 'Causal Chain Optimization', constraints: [] },
      performance: { successRate: 0.978, confidence: 0.99, reuseCount: 850, transferability: 0.88 },
      value: { verifiedImpact: 620000000, estimatedValue: 850000000, generatedROI: 18.4 },
      lifecycle: { version: '1.2.0', status: 'STANDARDIZED', mutations: [], createdAt: Date.now() - 10000000 }
    },
    {
      id: 'ASSET-ENRG-GRID',
      type: 'DECISION',
      domain: 'Energy',
      origin: { proofIds: ['P-882'], experiences: [], lineage: [] },
      intelligence: { strategyLogic: 'Dynamic Load Balancing', constraints: [] },
      performance: { successRate: 0.942, confidence: 0.95, reuseCount: 120, transferability: 0.72 },
      value: { verifiedImpact: 140000000, estimatedValue: 220000000, generatedROI: 14.1 },
      lifecycle: { version: '1.0.4', status: 'OPTIMIZED', mutations: [], createdAt: Date.now() - 5000000 }
    }
  ]);

  const [proposals] = useState<EvolutionProposal[]>([
    {
      id: 'EVO-ACC-V2',
      sourceAssetId: 'ASSET-PRED-MAINT',
      weaknessDetected: 'High-latency sensor drift',
      hypothesis: 'Jitter-aware Kalman synthesis',
      proposedChange: 'Update observer logic v2.1',
      expectedGain: 12.4,
      simulationEvidenceHash: '0x88f2...a1',
      riskScore: 0.08,
      status: 'APPROVED'
    }
  ]);

  const totalVerifiedValue = assets.reduce((acc, curr) => acc + curr.value.verifiedImpact, 0);

  return (
    <div className="p-8 bg-zinc-950 text-white min-h-screen space-y-8 font-sans selection:bg-indigo-500/30">
      <div className="flex justify-between items-center border-b border-zinc-800 pb-8">
        <div>
          <h1 className="text-5xl font-black uppercase tracking-tighter italic">Intelligence Economy</h1>
          <p className="text-zinc-500 font-mono text-sm tracking-[0.2em] mt-1 underline decoration-zinc-800">ASSET CAPITALIZATION // SOVEREIGN EVOLUTION ENGINE</p>
        </div>
        
        <div className="flex gap-8">
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-black">Total Verified Capital</div>
              <div className="text-3xl font-black text-emerald-400">${(totalVerifiedValue / 1e6).toFixed(0)}M</div>
           </div>
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-black">Evolution Velocity</div>
              <div className="text-3xl font-black text-indigo-400">+18.2% <span className="text-xs text-zinc-600 font-mono italic">/ mo</span></div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-3">
          {[
            { id: 'CAPITAL', label: 'Intelligence Assets', icon: Database, color: 'text-emerald-400' },
            { id: 'EVOLUTION', label: 'Evolution Backlog', icon: Dna, color: 'text-indigo-400' },
            { id: 'FAILURES', label: 'Failure Memory', icon: AlertCircle, color: 'text-amber-400' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-4 p-5 rounded-3xl border transition-all ${
                activeTab === tab.id 
                ? 'bg-zinc-900 border-zinc-700 shadow-xl' 
                : 'bg-transparent border-transparent text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <tab.icon size={20} className={activeTab === tab.id ? tab.color : ''} />
              <span className="font-black uppercase tracking-widest text-xs">{tab.label}</span>
              {activeTab === tab.id && <motion.div layoutId="activeDot" className="ml-auto w-2 h-2 rounded-full bg-white animate-pulse" />}
            </button>
          ))}
          
          <div className="pt-8 space-y-6">
             <div className="p-6 bg-zinc-900/50 rounded-3xl border border-zinc-800/50 space-y-4">
                <div className="flex items-center gap-2 text-[10px] uppercase font-black text-zinc-500 tracking-widest">
                   <Target size={14} className="text-amber-500" /> Goal Optimization
                </div>
                <div className="text-xl font-bold italic tracking-tighter">ECONOMIC_IMPACT</div>
                <div className="text-[10px] text-zinc-600 leading-relaxed font-mono">
                  Currently prioritizing assets with high transferability and ROI potential in the Manufacturing domain.
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
             {activeTab === 'CAPITAL' && <AssetGrid key="assets" assets={assets} />}
             {activeTab === 'EVOLUTION' && <EvolutionList key="evo" proposals={proposals} />}
             {activeTab === 'FAILURES' && <FailureHistory key="fail" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function AssetGrid({ assets }: { assets: IntelligenceAsset[] }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
       {assets.map(asset => (
         <div key={asset.id} className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-8 space-y-6 hover:border-zinc-700 transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Database size={100} />
            </div>
            <div className="flex justify-between items-start relative z-10">
               <div>
                  <div className="text-[10px] text-emerald-400 font-black uppercase tracking-widest mb-1 underline underline-offset-4 decoration-emerald-900">{asset.domain}</div>
                  <h3 className="text-xl font-black italic tracking-tighter uppercase">{asset.id}</h3>
               </div>
               <div className="text-right">
                  <div className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold">Ver. Impact</div>
                  <div className="text-xl font-black text-white">${(asset.value.verifiedImpact / 1e6).toFixed(1)}M</div>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-800 relative z-10">
               <MetricItem label="Success Rate" val={`${(asset.performance.successRate * 100).toFixed(1)}%`} />
               <MetricItem label="Status" val={asset.lifecycle.status} highlight="text-indigo-400" />
            </div>

            <div className="space-y-2 relative z-10">
               <div className="flex justify-between text-[10px] uppercase font-black text-zinc-500 tracking-widest">
                  <span>Transferability</span>
                  <span>{(asset.performance.transferability * 100).toFixed(0)}%</span>
               </div>
               <div className="w-full h-1 bg-black rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${asset.performance.transferability * 100}%` }} className="h-full bg-emerald-500/50" />
               </div>
            </div>
            
            <div className="flex justify-between items-center pt-2 relative z-10">
               <div className="text-[8px] font-mono text-zinc-500 uppercase">Ver {asset.lifecycle.version}</div>
               <button className="text-[10px] font-black text-emerald-500 uppercase tracking-widest hover:underline decoration-2">Inspect lineage</button>
            </div>
         </div>
       ))}
    </motion.div>
  );
}

function EvolutionList({ proposals }: { proposals: EvolutionProposal[] }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
       <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 space-y-8">
          <h2 className="text-2xl font-black italic tracking-tight uppercase">Mutation Propositions</h2>
          <div className="space-y-4">
             {proposals.map(prop => (
               <div key={prop.id} className="p-8 bg-zinc-950 border border-zinc-800 rounded-3xl space-y-6 group hover:border-indigo-500/50 transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 p-opacity-5">
                    <RefreshCw size={80} className="text-indigo-500 animate-spin-slow opacity-10" />
                  </div>
                  <div className="flex justify-between items-start">
                     <div className="space-y-1">
                        <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">Target Asset: <span className="text-white">{prop.sourceAssetId}</span></div>
                        <h4 className="text-xl font-bold tracking-tight text-white">{prop.hypothesis}</h4>
                     </div>
                     <div className="px-4 py-1 bg-indigo-900/30 border border-indigo-800/50 rounded-full text-[10px] font-black text-indigo-400 uppercase tracking-widest">{prop.status}</div>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-4 border-y border-zinc-800/50">
                     <MetricItem label="Exp. Gain" val={`+${prop.expectedGain}%`} highlight="text-emerald-400" />
                     <MetricItem label="Risk Score" val={prop.riskScore.toFixed(2)} />
                     <MetricItem label="Simulation" val="VERIFIED" highlight="text-blue-400" />
                     <MetricItem label="Draft" val="v2.1.0" />
                  </div>

                  <div className="flex justify-between items-center pt-2">
                     <p className="text-xs text-zinc-500 italic">"Resolves bottleneck in high-throughput pattern matching by introducing jitter-aware Kalman filters."</p>
                     <div className="flex gap-4">
                        <button className="text-[10px] font-black text-indigo-400 uppercase tracking-widest underline decoration-indigo-900 hover:decoration-indigo-400">View Proof</button>
                        <button className="text-[10px] font-black text-white bg-indigo-600 px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors uppercase tracking-widest">Implement</button>
                     </div>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </motion.div>
  );
}

function FailureHistory() {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
       <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] p-10 space-y-8">
          <h2 className="text-2xl font-black italic tracking-tight uppercase">Cognitive Failure Registry</h2>
          <div className="grid grid-cols-1 gap-4">
             {[
               { id: 'F-001', cause: 'Semantic Drift', dev: 0.18, rule: 'Periodic Re-Alignment' },
               { id: 'F-002', cause: 'Data Incoherence', dev: 0.42, rule: 'Source Verification Layer' },
             ].map(fail => (
               <div key={fail.id} className="p-6 bg-zinc-950 border border-zinc-800 rounded-[32px] flex justify-between items-center group hover:bg-zinc-900 transition-colors">
                  <div className="flex items-center gap-6">
                     <div className="p-3 bg-amber-900/20 border border-amber-800 rounded-2xl">
                        <AlertCircle size={20} className="text-amber-500" />
                     </div>
                     <div>
                        <div className="text-lg font-bold text-zinc-100">{fail.cause}</div>
                        <div className="text-[10px] text-zinc-500 font-mono">DEVIATION INDEX: {fail.dev}</div>
                     </div>
                  </div>
                  <div className="text-right">
                     <div className="text-[8px] text-zinc-600 uppercase font-black tracking-widest">Correction Authority</div>
                     <div className="text-xs font-bold text-amber-500 uppercase italic">Adaptive {fail.rule}</div>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </motion.div>
  );
}

function MetricItem({ label, val, highlight = 'text-zinc-300' }: { label: string, val: string, highlight?: string }) {
  return (
    <div className="space-y-1">
      <div className="text-[8px] text-zinc-500 uppercase tracking-widest font-black">{label}</div>
      <div className={`text-sm font-black italic ${highlight} uppercase tracking-tight`}>{val}</div>
    </div>
  );
}
