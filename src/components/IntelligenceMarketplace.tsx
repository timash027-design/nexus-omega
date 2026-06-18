import React, { useState } from 'react';
import { DollarSign, Rocket, Briefcase, Zap, TrendingUp, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { MarketplaceListing } from '../types/economy';

export default function IntelligenceMarketplace() {
  const [activeTab, setActiveTab] = useState<'DECISION' | 'PREDICTION' | 'AGENT' | 'SIMULATION'>('DECISION');
  const [acquiredAssets, setAcquiredAssets] = useState<string[]>([]);
  const [acquiringId, setAcquiringId] = useState<string | null>(null);

  const mockListings: MarketplaceListing[] = [
    {
      asset: {
        id: 'ASSET-882',
        name: 'SupplyChainOptimizer v4.2',
        type: 'DECISION',
        version: '4.2',
        accuracy: 96,
        valueCreated: 42000000,
        contributors: 34,
        performanceScore: 98,
        tags: ['logistics', 'efficiency'],
        ownerId: 'node_42',
        sourceProofs: ['proof_882_1', 'proof_882_2'],
        experienceNodes: ['exp_batch_a', 'exp_batch_b'],
        lineage: ['ASSET-800', 'ASSET-850']
      },
      price: 250000,
      license: 'ENTERPRISE',
      status: 'ACTIVE'
    },
    {
      asset: {
        id: 'ASSET-102',
        name: 'QuantumRiskPredictor',
        type: 'PREDICTION',
        version: '2.1',
        accuracy: 94,
        valueCreated: 18000000,
        contributors: 12,
        performanceScore: 95,
        tags: ['finance', 'risk'],
        ownerId: 'node_12',
        sourceProofs: ['proof_102_alpha'],
        experienceNodes: ['node_77', 'node_102'],
        lineage: ['ASSET-095']
      },
      price: 125000,
      license: 'ENTERPRISE',
      status: 'ACTIVE'
    },
    {
      asset: {
        id: 'ASSET-AGENT-X',
        name: 'Nexus Strategy Agent',
        type: 'AGENT',
        version: '1.0',
        accuracy: 92,
        valueCreated: 8500000,
        contributors: 5,
        performanceScore: 91,
        tags: ['strategy', 'autonomous'],
        ownerId: 'node_01',
        sourceProofs: ['proof_agent_x_init'],
        experienceNodes: ['strategy_node_01'],
        lineage: []
      },
      price: 75000,
      license: 'ENTERPRISE',
      status: 'ACTIVE'
    }
  ];

  const handleAcquire = (id: string) => {
    setAcquiringId(id);
    setTimeout(() => {
      setAcquiredAssets(prev => [...prev, id]);
      setAcquiringId(null);
    }, 1500);
  };

  return (
    <div className="p-8 bg-zinc-950 text-white min-h-screen space-y-8 font-sans">
      <div className="flex justify-between items-end border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-tighter">OMEGA INTELLIGENCE ECONOMY</h1>
          <p className="text-zinc-500 font-mono text-sm">AGENT MARKETPLACE v2.0 // ASSET MONETIZATION LAYER</p>
        </div>
        <div className="grid grid-cols-3 gap-6">
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Total Market Value</div>
              <div className="text-xl font-bold text-amber-400">$42.0M</div>
           </div>
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Market Velocity</div>
              <div className="text-xl font-bold text-blue-400">0.85</div>
           </div>
           <div className="text-right">
              <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Active Assets</div>
              <div className="text-xl font-bold text-purple-400">1,242</div>
           </div>
        </div>
      </div>

      <div className="flex bg-zinc-900/50 p-1 rounded-xl w-fit border border-zinc-800">
        {(['DECISION', 'PREDICTION', 'AGENT', 'SIMULATION'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === tab ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockListings.filter(l => l.asset.type === activeTab).map((listing) => {
          const isAcquired = acquiredAssets.includes(listing.asset.id);
          const isAcquiring = acquiringId === listing.asset.id;
          
          return (
          <div key={listing.asset.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-6 hover:border-zinc-600 transition-all group">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-zinc-950 rounded-2xl flex items-center justify-center border border-zinc-800 group-hover:scale-110 transition-transform">
                {activeTab === 'DECISION' && <Briefcase size={20} className="text-blue-400" />}
                {activeTab === 'PREDICTION' && <TrendingUp size={20} className="text-emerald-400" />}
                {activeTab === 'AGENT' && <Zap size={20} className="text-amber-400" />}
                {activeTab === 'SIMULATION' && <Rocket size={20} className="text-purple-400" />}
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-zinc-100">${(listing.price / 1000).toFixed(0)}k</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">{listing.license} LICENSE</div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold group-hover:text-amber-400 transition-colors">{listing.asset.name}</h3>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">VER: {listing.asset.version} // ID: {listing.asset.id}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/50">
               <div>
                  <div className="text-[10px] text-zinc-500 uppercase mb-1">Value Created</div>
                  <div className="text-xs font-bold text-amber-500">${(listing.asset.valueCreated / 1000000).toFixed(1)}M</div>
               </div>
               <div>
                  <div className="text-[10px] text-zinc-500 uppercase mb-1">Accuracy</div>
                  <div className="text-xs font-bold text-emerald-500">{listing.asset.accuracy}%</div>
               </div>
               <div className="flex items-center gap-2">
                  <Users size={12} className="text-zinc-500" />
                  <span className="text-[10px] font-bold text-zinc-300">{listing.asset.contributors} Contributors</span>
               </div>
               <div className="flex items-center gap-2">
                  <ShieldCheck size={12} className="text-blue-400" />
                  <span className="text-[10px] font-bold text-blue-400">99.8% Trust</span>
               </div>
            </div>

            <button 
              onClick={() => !isAcquired && !isAcquiring && handleAcquire(listing.asset.id)}
              disabled={isAcquired || isAcquiring}
              className={`w-full text-xs font-bold py-4 rounded-xl transition-all uppercase tracking-widest flex items-center justify-center gap-2
                ${isAcquired ? 'bg-emerald-500/20 text-emerald-400 cursor-default' : 
                  isAcquiring ? 'bg-zinc-800 text-zinc-400 animate-pulse cursor-wait' : 
                  'bg-white text-black hover:bg-amber-400'}`}
            >
              {isAcquired ? (
                <><CheckCircle2 size={16} /> Asset Acquired</>
              ) : isAcquiring ? (
                'Acquiring Asset...'
              ) : (
                'Acquire Intelligence Asset'
              )}
            </button>
          </div>
        )})}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
         <div className="flex items-center gap-4 mb-6">
            <TrendingUp size={20} className="text-amber-500" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Asset Performance Index</h3>
         </div>
         <div className="space-y-4">
            {mockListings.map(l => (
              <div key={l.asset.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                <div className="flex items-center gap-4 text-xs font-bold">
                  <span className="text-zinc-500 font-mono">{l.asset.id}</span>
                  <span>{l.asset.name}</span>
                </div>
                <div className="flex gap-8 items-center text-[10px] font-mono">
                  <span className="text-zinc-400">IMPACT: +12.4%</span>
                  <span className="text-emerald-400">SCORE: {l.asset.performanceScore}/100</span>
                  <div className="w-20 h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${l.asset.performanceScore}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
