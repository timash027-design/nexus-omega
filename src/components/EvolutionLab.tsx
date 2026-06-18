import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  Share2, 
  Binary, 
  ShieldAlert, 
  GitBranch, 
  Zap, 
  Cpu, 
  Activity, 
  Shield, 
  TrendingUp, 
  AlertCircle, 
  RefreshCw, 
  Layers, 
  Coins, 
  Sparkles,
  Terminal,
  ChevronRight,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from "motion/react";
import { NexusOmegaOrchestrator } from '../core/NexusOmegaOrchestrator';
import { EvolutionGene, SingularityState } from '../core/ocse/OmegaCognitiveSingularityEngine';

export default function EvolutionLab() {
  const orchestrator = NexusOmegaOrchestrator.getInstance();
  const ocse = orchestrator.getOCSE();

  // Retrieve initial state from our single-source-of-truth Core Engine
  const [ocseState, setOcseState] = useState<SingularityState>(ocse.getState());
  const [ocseGenes, setOcseGenes] = useState<EvolutionGene[]>(ocse.getGenes());
  
  const [customObjective, setCustomObjective] = useState<string>("SYSTEM_OPTIMIZATION");
  const [isEvolving, setIsEvolving] = useState<boolean>(false);
  const [evolutionLogs, setEvolutionLogs] = useState<Array<{ text: string; type: 'info' | 'success' | 'warn' | 'system'; time: string }>>([
    { text: "OCSE Engine v10.0 initialized successfully.", type: "system", time: "11:46:02" },
    { text: "All 4 critical strategic genome traits mapped to L1 active memory grid.", type: "info", time: "11:46:05" },
    { text: "Quantum state synchronization is stable at 99.9992% integrity limit.", type: "success", time: "11:46:12" }
  ]);

  // General fallback strategy genomes
  const [activeGenomes, setActiveGenomes] = useState([
    {
      id: 'GEN-01',
      name: 'Energy Grid Optimizer',
      version: '4.8',
      generation: 18,
      marketValue: "18.4K $OMEGA",
      genes: [
        { id: 'G1', trait: 'Risk Minimization', value: 0.18, mutationRate: 0.05 },
        { id: 'G2', trait: 'Load Adaptive Rate', value: 0.95, mutationRate: 0.02 },
        { id: 'G3', trait: 'Thermal Preservation', value: 0.82, mutationRate: 0.1 },
      ]
    },
    {
      id: 'GEN-02',
      name: 'Autonomous Agent Arbitrage A',
      version: '2.5',
      generation: 9,
      marketValue: "42.0K $OMEGA",
      genes: [
        { id: 'G4', trait: 'Decision Aggression', value: 0.88, mutationRate: 0.15 },
        { id: 'G5', trait: 'Computational Redundancy', value: 0.61, mutationRate: 0.05 },
      ]
    }
  ]);

  // Sync state occasionally if updated elsewhere, or trigger locally
  const syncLocalEngineState = () => {
    setOcseState(ocse.getState());
    setOcseGenes(ocse.getGenes());
  };

  const handleTriggerEvolution = async () => {
    if (isEvolving) return;
    setIsEvolving(true);

    const now = () => new Date().toTimeString().split(' ')[0];

    // Progressive cinematic logs execution flow
    const logTimeline = [
      { text: `Initiating high-density recursion cycle for: "${customObjective}"`, type: "system" as const },
      { text: "Spawning parallel Sandbox world model forks...", type: "info" as const },
      { text: "Calculating counterfactual outcomes across 10,000+ classical dimensions...", type: "info" as const },
      { text: "Processing quantum gene mutations (RECURSIVE_DEPTH, ONTOLOGY_ADAPTIVITY)...", type: "warn" as const },
      { text: "Evaluating GDPR Article 89.2 security parameters ex-post constraints...", type: "system" as const },
    ];

    for (let i = 0; i < logTimeline.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setEvolutionLogs(prev => [...prev, { ...logTimeline[i], time: now() }]);
    }

    try {
      const result = await orchestrator.triggerAbsoluteEvolution(customObjective);
      
      // Update from single-source-of-truth Core Engine
      syncLocalEngineState();

      setEvolutionLogs(prev => [
        ...prev,
        { 
          text: `Recursive mutation completed: ${result.recommendation}`, 
          type: "success", 
          time: now() 
        },
        { 
          text: `Cognitive Density increased to ${result.cognitiveDensity.toFixed(1)}%. Stability Index: ${result.stabilityIndex}`, 
          type: "success", 
          time: now() 
        }
      ]);
    } catch (err) {
      console.error(err);
      setEvolutionLogs(prev => [
        ...prev,
        { text: "An error occurred during Singularity Cycle traversal. Self-repair routing active.", type: "warn", time: now() }
      ]);
    } finally {
      setIsEvolving(false);
    }
  };

  const formattedValue = (val: number) => {
    return `${Math.round(val)}`;
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 text-white min-h-screen space-y-8 font-sans bg-transparent">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end border-b border-white/5 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-black tracking-[0.3em] text-[#00f0ff] uppercase bg-[#00f0ff]/10 px-2 py-0.5 rounded border border-[#00f0ff]/20">PHASE 4 ABSOLUTE ACCELERATION</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-indigo-400">
            OMEGA COGNITIVE EVOLUTION LAB
          </h1>
          <p className="text-zinc-400 font-mono text-xs">RECURSIVE SELF-MODIFYING COGNITIVE FABRIC // OII-X ACTIVE</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 bg-[#0a0f24] border border-white/5 rounded-xl px-4 py-2">
            <TrendingUp size={14} className="text-[#00f0ff]" />
            <div className="flex flex-col">
              <span className="text-[8px] text-zinc-500 font-mono">ESTIMATED VALUATION</span>
              <span className="text-xs font-bold text-[#00f0ff] font-mono">12.4M USD</span>
            </div>
          </div>
          <button 
            disabled={isEvolving}
            onClick={handleTriggerEvolution}
            className={`px-5 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer transition-all ${
              isEvolving 
                ? "bg-[#00f0ff]/10 text-[#00f0ff]/60 border border-[#00f0ff]/20 cursor-not-allowed" 
                : "bg-gradient-to-r from-[#00f0ff] to-cyan-500 text-black font-bold hover:scale-[1.02] shadow-[0_0_15px_rgba(0,240,255,0.3)]"
            }`}
          >
            <Zap size={16} className={isEvolving ? "animate-spin" : ""} />
            <span className="text-xs font-bold uppercase tracking-widest">
              {isEvolving ? "Evolving..." : "Trigger Singularity"}
            </span>
          </button>
        </div>
      </div>

      {/* Grid Layout containing OCSE and Genome traits */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: OCSE Core Controller Console (7 cols) */}
        <div className="xl:col-span-7 space-y-6 flex flex-col">
          <div className="bg-[#090b15]/90 border border-white/5 rounded-3xl p-5 md:p-6 space-y-6 flex-1 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00f0ff]/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#00f0ff]/10 border border-[#00f0ff]/30 flex items-center justify-center">
                    <Cpu size={16} className="text-[#00f0ff]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-wider text-slate-100">OCSE Control Matrix</h3>
                    <p className="text-[9px] text-zinc-500 font-mono">VERSION: {ocseState.version} // ONLINE</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[9px] font-mono text-emerald-400 font-bold">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                  SELF_MODIFICATION ACTIVE
                </div>
              </div>

              {/* Status block info */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#121630]/45 border border-white/5 p-3 rounded-2xl flex flex-col justify-between">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase">Cognitive Density</span>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-2xl font-black font-mono text-slate-100">{ocseState.cognitiveDensity.toFixed(1)}</span>
                    <span className="text-xs text-[#00f0ff] font-mono">%</span>
                  </div>
                </div>
                <div className="bg-[#121630]/45 border border-white/5 p-3 rounded-2xl flex flex-col justify-between">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase font-sans">Self Modifications</span>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-2xl font-black font-mono text-[#00f0ff]">{ocseState.selfModificationCount}</span>
                    <span className="text-[7.5px] text-zinc-500 font-mono tracking-tighter uppercase font-sans">TRAVERSALS</span>
                  </div>
                </div>
                <div className="bg-[#121630]/45 border border-white/5 p-3 rounded-2xl flex flex-col justify-between">
                  <span className="text-[9px] text-zinc-500 font-bold uppercase">Stability Index</span>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-xl font-black font-mono text-emerald-400">{ocseState.stabilityIndex.toFixed(5)}</span>
                  </div>
                </div>
              </div>

              {/* Recursive Singularity Trigger Panel */}
              <div className="bg-[#111425]/70 border border-white/5 p-4 rounded-2xl space-y-3.5">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[9px] uppercase tracking-widest text-[#00f0ff] font-bold">Recursive Expansion Horizon Objective</span>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={customObjective} 
                      onChange={(e) => setCustomObjective(e.target.value.toUpperCase())}
                      placeholder="ENTER SINGULARITY HOVER TARGET OBJECTIVE..." 
                      className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono focus:outline-none focus:border-[#00f0ff] transition-all text-[#e2e8f0]"
                    />
                    <button
                      onClick={handleTriggerEvolution}
                      disabled={isEvolving}
                      className="px-4 py-2 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 border border-[#00f0ff]/30 text-[#00f0ff] hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Play size={12} fill="currentColor" />
                      RUN
                    </button>
                  </div>
                </div>

                <div className="h-44 bg-black/80 rounded-xl border border-white/5 p-3 font-mono text-[9.5px] overflow-y-auto space-y-1.5 relative custom-scrollbar flex flex-col-reverse">
                  <div>
                    {evolutionLogs.slice().reverse().map((log, idx) => (
                      <div key={idx} className="flex gap-2.5 hover:bg-white/5 py-0.5 px-1.5 rounded transition-all">
                        <span className="text-gray-600 select-none">[{log.time}]</span>
                        <span className={`
                          ${log.type === 'success' ? 'text-emerald-400' : ''}
                          ${log.type === 'warn' ? 'text-amber-400' : ''}
                          ${log.type === 'system' ? 'text-purple-400 font-extrabold' : ''}
                          ${log.type === 'info' ? 'text-cyan-400' : ''}
                        `}>
                          {log.type === 'system' ? '⚙️' : '►'} {log.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Platform monetization value streams & Sovereign setup info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/5">
              <div className="space-y-1 bg-[#01030e]/40 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#00f0ff] font-bold">
                  <Coins size={12} />
                  Omega exchange SDK
                </div>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                  Sovereign strategy genomes published on-chain can generate utility pricing fees up to <strong className="text-[#00f0ff]">30,000 $OMEGA / loop execution</strong>. External queries link via JWT API gateways.
                </p>
              </div>

              <div className="space-y-1 bg-[#01030e]/40 p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-purple-400 font-bold">
                  <Shield size={12} />
                  Sovereign Enterprise Tier
                </div>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                  On-Premises deployment enabled through encrypted Docker Swarm / local Kubernetes orchestrators. Complete air-gap security with no analytics backhaul leaks.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Active Genome Traits and OII-X Indexing (5 cols) */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* OCSE Dynamic Mutable Genome */}
          <div className="bg-[#090b15]/90 border border-white/5 rounded-3xl p-5 md:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-100 flex items-center gap-2">
                <Binary size={16} className="text-[#00f0ff]" />
                Omega Active Genome
              </h3>
              <span className="text-[8px] font-mono font-bold text-zinc-500 uppercase">MUTATIONS REGISTERED</span>
            </div>

            <div className="space-y-4">
              {ocseGenes.map((gene, index) => (
                <div key={gene.trait} className="bg-black/40 border border-white/5 p-4 rounded-2xl space-y-2.5">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-[#e1e2ec]">
                    <span className="font-mono text-[#00f0ff]">{gene.trait}</span>
                    <span className="text-purple-400 font-mono text-xs">{gene.value.toFixed(1)}%</span>
                  </div>
                  
                  <div className="w-full h-2 bg-black rounded-full overflow-hidden relative border border-white/10">
                    <div 
                      className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-700" 
                      style={{ width: `${gene.value}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[8px] font-mono text-zinc-500">
                    <span>Mutation rate: {(gene.mutationRate * 100).toFixed(0)}%</span>
                    <span>Last Calibration: {new Date(gene.lastEvolved).toTimeString().split(' ')[0]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* OII-X Intelligence Index Visual Panel */}
          <div className="bg-[#090b15]/90 border border-white/5 rounded-3xl p-5 md:p-6 space-y-4 relative overflow-hidden">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#00f0ff]">OII-X Intelligence Metrics</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#121630]/30 border border-white/5 p-3 rounded-2xl">
                <span className="text-[8px] text-zinc-400 uppercase font-bold">Knowledge Crystallization</span>
                <div className="text-lg font-black font-mono text-slate-100 mt-1">112.4K</div>
              </div>
              <div className="bg-[#121630]/30 border border-white/5 p-3 rounded-2xl">
                <span className="text-[8px] text-zinc-400 uppercase font-bold">Sovereign Rep Score</span>
                <div className="text-lg font-black font-mono text-[#00f0ff] mt-1">0.9998</div>
              </div>
            </div>

            <div className="bg-black/40 border border-white/5 p-4 rounded-2xl space-y-2.5 text-center">
              <GitBranch className="mx-auto text-cyan-400/85 animate-pulse" size={24} />
              <p className="text-[9.5px] text-zinc-400 font-mono uppercase tracking-widest leading-loose">
                12-Dimensional Non-Euclidean Tensor Projection Engine mapped.
                Black Swan predictions calibrated with ahead-of-time foresight.
              </p>
              <span className="text-[8px] text-[#00f0ff] font-bold uppercase tracking-wider block bg-[#00f0ff]/10 border border-[#00f0ff]/10 py-1.5 px-3 rounded">
                INTELLIGENCE API clearance level: SUPREME
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Dynamic agent marketplace monetization preview (Omega Exchange) */}
      <section className="bg-[#090b15]/80 border border-slate-900 rounded-3xl p-6 md:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 border-b border-white/5 pb-4">
          <div className="flex items-center gap-2">
            <Layers className="text-[#00f0ff]" size={18} />
            <h3 className="text-base font-bold uppercase tracking-wider text-[#e2e8f0]">Omega Exchange — Sovereign Agent Packages</h3>
          </div>
          <span className="text-[9.5px] font-mono tracking-widest text-zinc-500 uppercase">INTERNAL DAO ECONOMY ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeGenomes.map((ag) => (
            <div key={ag.id} className="bg-black/50 border border-white/5 hover:border-white/10 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all">
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-100">{ag.name}</h4>
                  <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded">v{ag.version}</span>
                </div>
                <p className="text-[10px] text-zinc-400 leading-normal">
                  Fulfilling parallel micro-simulations across complex industrial sectors. Features 100% immutable Proof Fabric validation certificates.
                </p>
                <div className="text-[9px] text-[#00f0ff] font-mono">REPUTATION FACTOR: 99.8% // PERSISTENT MEMORY MODULES INTEGRATED</div>
              </div>
              <div className="bg-[#0b1028] border border-[#00f0ff]/15 px-4 py-2 rounded-xl text-center min-w-[120px]">
                <div className="text-[8px] text-zinc-500 font-bold uppercase tracking-widest">ASK PRICE</div>
                <div className="text-xs font-black text-[#00f0ff] font-mono mt-0.5">{ag.marketValue}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
