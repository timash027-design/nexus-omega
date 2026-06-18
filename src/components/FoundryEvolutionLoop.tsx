import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, ShieldAlert, Sparkles, RefreshCw, Zap, TrendingUp } from 'lucide-react';

interface Candidate {
  id: string;
  codename: string;
  mutationType: string;
  fitness: number;
  status: 'MUTATING' | 'BENCHMARKING' | 'PROMOTED' | 'REJECTED';
}

export const FoundryEvolutionLoop: React.FC = () => {
  const [generation, setGeneration] = useState(42);
  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: '1', codename: 'Darwin-O9-a', mutationType: 'Synaptic pruning offset', fitness: 0.941, status: 'PROMOTED' },
    { id: '2', codename: 'Darwin-Q2-b', mutationType: 'Recurrent weight bypass', fitness: 0.884, status: 'BENCHMARKING' },
    { id: '3', codename: 'Darwin-L1-c', mutationType: 'Linear temperature drift', fitness: 0.720, status: 'REJECTED' }
  ]);

  const [evolving, setEvolving] = useState(false);

  const triggerNextEvolutionCycle = async () => {
    setEvolving(true);
    setGeneration(prev => prev + 1);

    // Formulate a new candidate in state
    const newCand: Candidate = {
      id: String(Date.now()),
      codename: `Darwin-V${generation + 1}-${Math.random().toString(36).substring(7)}`,
      mutationType: 'Dynamic learning-rate offset correction',
      fitness: 0.5 + Math.random() * 0.3,
      status: 'MUTATING'
    };

    setCandidates(prev => [newCand, ...prev].slice(0, 6));

    await new Promise(r => setTimeout(r, 1000));
    setCandidates(prev => {
      const copy = [...prev];
      copy[0].status = 'BENCHMARKING';
      copy[0].fitness = 0.84 + Math.random() * 0.15;
      return copy;
    });

    await new Promise(r => setTimeout(r, 1200));
    setCandidates(prev => {
      const copy = [...prev];
      const wins = copy[0].fitness >= 0.89;
      copy[0].status = wins ? 'PROMOTED' : 'REJECTED';
      return copy;
    });

    setEvolving(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 font-mono text-xs">
        {/* PARAMENTERS & ARENA CONTROLS */}
        <div className="lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} className="text-[#00f0ff]" />
            <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">DARWIN GÖDEL MACHINE AUTO-EVOLUTION</h3>
          </div>
          <p className="text-[10px] text-slate-500 leading-normal">
            Automated optimization loop mutating system schemas, executing performance sandboxing, testing against standard benchmarks, and promoting optimal architectures.
          </p>

          <div className="bg-black/40 p-4 border border-white/5 rounded-lg space-y-3 font-mono text-[10px]">
            <div className="flex justify-between">
              <span className="text-slate-500 uppercase">CURRENT GEN:</span>
              <span className="text-[#00f0ff] font-bold">GEN_{generation}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 uppercase">MUTATION FACTOR:</span>
              <span className="text-purple-400 font-bold">0.050 (DEFAULT)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 uppercase">MUTATION SEED:</span>
              <span className="text-emerald-400 font-bold">GÖDEL_KRNL_V8</span>
            </div>
          </div>

          <button 
            disabled={evolving}
            onClick={triggerNextEvolutionCycle}
            className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black py-2.5 rounded-lg text-xs font-black tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.15)]"
          >
            <RefreshCw className={evolving ? 'animate-spin' : ''} size={14} />
            {evolving ? 'MUTATING ARCHITECTURE...' : 'TRIGGER DARWIN MUTATION LOOP'}
          </button>
        </div>

        {/* BENCHMARK ARENA */}
        <div className="lg:col-span-8 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-black tracking-widest text-white uppercase flex items-center gap-2">
                 <TrendingUp size={14} className="text-emerald-400" />
                 BENCHMARK MUTATION ARENA HISTORIES
              </span>
              <span className="text-[8px] text-slate-600 uppercase font-bold">Promotion rate: 64%</span>
            </div>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto custom-scrollbar pr-2">
              <AnimatePresence>
                {candidates.map((cand) => (
                  <motion.div 
                    layout
                    key={cand.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-black/60 border border-white/5 rounded-lg flex items-center justify-between gap-4 font-mono text-[11px]"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                         <span className="text-slate-200 font-bold">{cand.codename}</span>
                         <span className="text-slate-500">[{cand.mutationType}]</span>
                      </div>
                      <div className="flex gap-4 text-[9px] text-slate-500">
                         <span>Fitness: <span className="text-indigo-400 font-bold">{(cand.fitness * 100).toFixed(1)}%</span></span>
                      </div>
                    </div>

                    <div className="shrink-0">
                       <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                         cand.status === 'PROMOTED' ? 'bg-emerald-500/10 text-emerald-400' :
                         cand.status === 'BENCHMARKING' ? 'bg-[#00f0ff]/10 text-[#00f0ff] animate-pulse' :
                         cand.status === 'MUTATING' ? 'bg-amber-500/10 text-amber-500' :
                         'bg-red-500/10 text-red-400'
                       }`}>
                         {cand.status}
                       </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
