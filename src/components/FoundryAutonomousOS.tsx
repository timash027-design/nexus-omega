import React, { useState, useEffect, useTransition } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, Cpu, Globe, ShieldCheck, DollarSign, Activity, GitBranch, Play, 
  Flame, TrendingUp, AlertTriangle, CheckCircle2, ChevronRight, Scale, 
  ArrowRight, Users, Coins, Eye, RefreshCw, Layers, Sparkles
} from 'lucide-react';
import { doc, collection, setDoc, onSnapshot, serverTimestamp, addDoc, limit, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, AreaChart, Area } from 'recharts';

// TYPE INTERFACES
interface StrategicPlan {
  id: string;
  objective: string;
  simulationScore: number;
  allocations: { resource: string; amount: number; unit: string }[];
  steps: string[];
  status: 'PENDING' | 'SIMULATED' | 'EXECUTING' | 'COMPLETED';
  timestamp: string;
}

interface CapitalDecision {
  id: string;
  budget: number;
  riskTolerance: 'CONSERVATIVE' | 'BALANCED' | 'ENTROPIC';
  roiForecast: number;
  riskScore: number;
  decisionText: string;
  timestamp: string;
}

interface MarketAgent {
  id: string;
  name: string;
  role: string;
  tokens: number;
  performance: number;
  reputation: number;
  trustScore: number;
  lastPayout: number;
}

interface MarketTransaction {
  id: string;
  agentId: string;
  agentName: string;
  amount: number;
  type: 'PAYOUT' | 'BONUS' | 'FINE' | 'CHARGE';
  description: string;
  timestamp: string;
}

interface WorldModelNode {
  id: string;
  category: 'Enterprise' | 'Market' | 'Clients' | 'Competitors' | 'Risks';
  label: string;
  stressPct: number;
  lastUpdate: string;
}

interface GovernorMutation {
  id: string;
  genomeVersion: string;
  mutationType: string;
  benchmarkScore: number;
  governanceCompliance: number;
  economicScore: number;
  state: 'MUTATED' | 'BENCHMARKED' | 'REVIEWED' | 'VALIDATED' | 'PROMOTED';
  timestamp: string;
}

export const FoundryAutonomousOS: React.FC = () => {
  const [activeModule, setActiveModule] = useState<'STRATEGIC' | 'CAPITAL' | 'MARKET' | 'WORLD' | 'GOVERNOR'>('STRATEGIC');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Real-time Virtual GDP and token matrix parameter HUD
  const [globalStats, setGlobalStats] = useState({
    simulatedGdp: 1845920,
    marketCapTokens: 492040,
    improvementVelocity: 99.4,
    stressIndex: 12.8,
  });

  // State arrays populated from Firestore
  const [strategicPlans, setStrategicPlans] = useState<StrategicPlan[]>([]);
  const [capitalDecisions, setCapitalDecisions] = useState<CapitalDecision[]>([]);
  const [marketAgents, setMarketAgents] = useState<MarketAgent[]>([]);
  const [marketTransactions, setMarketTransactions] = useState<MarketTransaction[]>([]);
  const [worldNodes, setWorldNodes] = useState<WorldModelNode[]>([]);
  const [governorMutations, setGovernorMutations] = useState<GovernorMutation[]>([]);

  // Strategic Planning Inputs
  const [customObjective, setCustomObjective] = useState('');
  
  // Capital Allocation Inputs
  const [customBudget, setCustomBudget] = useState(500000);
  const [customRisk, setCustomRisk] = useState<'CONSERVATIVE' | 'BALANCED' | 'ENTROPIC'>('BALANCED');

  // Load state and listen in real-time
  useEffect(() => {
    // 1. Strategic Plans
    const qStrat = query(collection(db, 'v11_strategic_plans'), orderBy('timestamp', 'desc'), limit(10));
    const unsubStrat = onSnapshot(qStrat, (snap) => {
      const items: StrategicPlan[] = [];
      snap.forEach((d) => {
        const data = d.data();
        items.push({
          id: d.id,
          objective: data.objective || '',
          simulationScore: data.simulationScore ?? 90,
          allocations: data.allocations || [],
          steps: data.steps || [],
          status: data.status || 'SIMULATED',
          timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
      });
      if (items.length === 0) seedInitialStrategicPlans();
      else setStrategicPlans(items);
    });

    // 2. Capital Decisions
    const qCap = query(collection(db, 'v11_capital_allocations'), orderBy('timestamp', 'desc'), limit(10));
    const unsubCap = onSnapshot(qCap, (snap) => {
      const items: CapitalDecision[] = [];
      snap.forEach((d) => {
        const data = d.data();
        items.push({
          id: d.id,
          budget: data.budget ?? 100000,
          riskTolerance: data.riskTolerance || 'BALANCED',
          roiForecast: data.roiForecast ?? 1.8,
          riskScore: data.riskScore ?? 20,
          decisionText: data.decisionText || '',
          timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
        });
      });
      if (items.length === 0) seedInitialCapital();
      else setCapitalDecisions(items);
    });

    // 3. Market Agents
    const unsubAgents = onSnapshot(collection(db, 'v11_market_agents'), (snap) => {
      const items: MarketAgent[] = [];
      snap.forEach((d) => {
         const data = d.data();
         items.push({
           id: d.id,
           name: data.name || '',
           role: data.role || '',
           tokens: data.tokens ?? 1000,
           performance: data.performance ?? 90,
           reputation: data.reputation ?? 95,
           trustScore: data.trustScore ?? 98,
           lastPayout: data.lastPayout ?? 50
         });
      });
      if (items.length === 0) seedInitialAgents();
      else setMarketAgents(items);
    });

    // 4. Market Transactions
    const qTx = query(collection(db, 'v11_agent_market_ledger'), orderBy('timestamp', 'desc'), limit(15));
    const unsubTx = onSnapshot(qTx, (snap) => {
      const items: MarketTransaction[] = [];
      snap.forEach((d) => {
         const data = d.data();
         items.push({
           id: d.id,
           agentId: data.agentId || '',
           agentName: data.agentName || '',
           amount: data.amount ?? 0,
           type: data.type || 'PAYOUT',
           description: data.description || '',
           timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
         });
      });
      if (items.length === 0) seedInitialTransactions();
      else setMarketTransactions(items);
    });

    // 5. World Model Nodes
    const unsubWorld = onSnapshot(collection(db, 'v11_world_model_state'), (snap) => {
       const items: WorldModelNode[] = [];
       snap.forEach((d) => {
          const data = d.data();
          items.push({
            id: d.id,
            category: data.category || 'Enterprise',
            label: data.label || '',
            stressPct: data.stressPct ?? 10,
            lastUpdate: data.lastUpdate || ''
          });
       });
       if (items.length === 0) seedInitialWorldState();
       else setWorldNodes(items);
    });

    // 6. Governor Mutations
    const qMut = query(collection(db, 'v11_governor_history'), orderBy('timestamp', 'desc'), limit(10));
    const unsubMut = onSnapshot(qMut, (snap) => {
       const items: GovernorMutation[] = [];
       snap.forEach((d) => {
          const data = d.data();
          items.push({
             id: d.id,
             genomeVersion: data.genomeVersion || 'V11.0',
             mutationType: data.mutationType || '',
             benchmarkScore: data.benchmarkScore ?? 80,
             governanceCompliance: data.governanceCompliance ?? 95,
             economicScore: data.economicScore ?? 92,
             state: data.state || 'MUTATED',
             timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toLocaleTimeString() : new Date().toLocaleTimeString()
          });
       });
       if (items.length === 0) seedInitialMutations();
       else setGovernorMutations(items);
    });

    return () => {
      unsubStrat();
      unsubCap();
      unsubAgents();
      unsubTx();
      unsubWorld();
      unsubMut();
    };
  }, []);

  // INITIAL STATE SEEDERS (FIRESTORE SYNC FIRST LOAD)
  const seedInitialStrategicPlans = async () => {
     const plan: StrategicPlan = {
       id: 'strat-1',
       objective: "Optimize Trans-Canada Edge Compute Cache Layers",
       simulationScore: 98.4,
       allocations: [
         { resource: 'Hydro-Power megawatt', amount: 45, unit: 'MW' },
         { resource: 'Cognitive Cache Shard', amount: 250, unit: 'Nodes' },
         { resource: 'Bandwidth Optical Pipe', amount: 1.2, unit: 'Tbps' }
       ],
       steps: [
         "1. Intercept high-latency data loops on Edmonton clusters",
         "2. Reallocate physical memory cache vectors under low-temperature Edmonton weather windows",
         "3. Run automated ex-post L7 safety policy validations"
       ],
       status: 'COMPLETED',
       timestamp: new Date().toLocaleTimeString()
     };
     await setDoc(doc(db, 'v11_strategic_plans', plan.id), {
       objective: plan.objective,
       simulationScore: plan.simulationScore,
       allocations: plan.allocations,
       steps: plan.steps,
       status: plan.status,
       timestamp: serverTimestamp()
     });
  };

  const seedInitialCapital = async () => {
     const caps: CapitalDecision[] = [
       {
         id: 'cap-1',
         budget: 1500000,
         riskTolerance: 'BALANCED',
         roiForecast: 2.35,
         riskScore: 14,
         decisionText: "Approved allocation of 1.5M tokens for local Trans-Canada fiber infrastructure. ROI Forecast stabilized at 2.35x. High compliance with GDPR and CCPA ex-post boundaries observed.",
         timestamp: new Date().toLocaleTimeString()
       }
     ];
     for (const c of caps) {
        await setDoc(doc(db, 'v11_capital_allocations', c.id), {
           budget: c.budget,
           riskTolerance: c.riskTolerance,
           roiForecast: c.roiForecast,
           riskScore: c.riskScore,
           decisionText: c.decisionText,
           timestamp: serverTimestamp()
        });
     }
  };

  const seedInitialAgents = async () => {
     const list: MarketAgent[] = [
       { id: 'Sovereign-F1', name: "Sovereign-F1", role: "Mission Execution Brain", tokens: 24500, performance: 98.4, reputation: 99.1, trustScore: 100, lastPayout: 450 },
       { id: 'Ontario-Attuner', name: "Ontario-Attuner", role: "Dynamic Grid Balancing", tokens: 18200, performance: 95.8, reputation: 96.4, trustScore: 99, lastPayout: 320 },
       { id: 'Hyper-ExPost', name: "Hyper-ExPost", role: "Verification & Audit", tokens: 31000, performance: 99.6, reputation: 99.8, trustScore: 100, lastPayout: 610 },
       { id: 'Quebec-Sentry', name: "Quebec-Sentry", role: "Thermal Grid Router", tokens: 12400, performance: 94.2, reputation: 93.9, trustScore: 98, lastPayout: 180 }
     ];
     for (const a of list) {
       await setDoc(doc(db, 'v11_market_agents', a.id), {
          name: a.name,
          role: a.role,
          tokens: a.tokens,
          performance: a.performance,
          reputation: a.reputation,
          trustScore: a.trustScore,
          lastPayout: a.lastPayout
       });
     }
  };

  const seedInitialTransactions = async () => {
     const txs: MarketTransaction[] = [
       { id: 'tx-1', agentId: 'Sovereign-F1', agentName: 'Sovereign-F1', amount: 450, type: 'PAYOUT', description: 'Autonomic completion of Calgary routing optimization mission.', timestamp: new Date().toLocaleTimeString() },
       { id: 'tx-2', agentId: 'Hyper-ExPost', agentName: 'Hyper-ExPost', amount: 610, type: 'PAYOUT', description: 'Comprehensive ex-post audit on v10_5 governance logs.', timestamp: new Date().toLocaleTimeString() }
     ];
     for (const t of txs) {
       await setDoc(doc(db, 'v11_agent_market_ledger', t.id), {
          agentId: t.agentId,
          agentName: t.agentName,
          amount: t.amount,
          type: t.type,
          description: t.description,
          timestamp: serverTimestamp()
       });
     }
  };

  const seedInitialWorldState = async () => {
     const nodes: WorldModelNode[] = [
       { id: 'w-1', category: 'Enterprise', label: "Edmonton Sovereign Core", stressPct: 15, lastUpdate: "Stable" },
       { id: 'w-2', category: 'Market', label: "Calgary Energy Arbitrage Feed", stressPct: 22, lastUpdate: "Mild Fluctuation" },
       { id: 'w-3', category: 'Clients', label: "Saskatchewan Grid Demand Base", stressPct: 12, lastUpdate: "Optimal" },
       { id: 'w-4', category: 'Competitors', label: "Carbon-Native Legacy Swarm C", stressPct: 45, lastUpdate: "High Pressure" },
       { id: 'w-5', category: 'Risks', label: "L7 GDPR Compliance Policy Shifts", stressPct: 8, lastUpdate: "Pre-empted" }
     ];
     for (const n of nodes) {
        await setDoc(doc(db, 'v11_world_model_state', n.id), {
           category: n.category,
           label: n.label,
           stressPct: n.stressPct,
           lastUpdate: n.lastUpdate
        });
     }
  };

  const seedInitialMutations = async () => {
     const muts: GovernorMutation[] = [
       {
          id: 'mut-1',
          genomeVersion: 'V11.0.4 Stiff',
          mutationType: 'Reinforced Policy Shard',
          benchmarkScore: 97.2,
          governanceCompliance: 100,
          economicScore: 96.4,
          state: 'PROMOTED',
          timestamp: new Date().toLocaleTimeString()
       }
     ];
     for (const m of muts) {
        await setDoc(doc(db, 'v11_governor_history', m.id), {
           genomeVersion: m.genomeVersion,
           mutationType: m.mutationType,
           benchmarkScore: m.benchmarkScore,
           governanceCompliance: m.governanceCompliance,
           economicScore: m.economicScore,
           state: m.state,
           timestamp: serverTimestamp()
        });
     }
  };

  // INTERACTIVE TRIGGER LOGICS
  // 1. Submit Strategic Objective
  const handleStrategicDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customObjective.trim()) return;
    setIsProcessing(true);

    const generatedSimScore = Number((90 + Math.random() * 9.8).toFixed(1));
    const mockPlanId = `strat-${Date.now()}`;
    const generatedSteps = [
      `1. Query World Model parameters for: "${customObjective}"`,
      "2. Run multi-agent simulations regarding competitor Carbon-Native swarms",
      "3. Allocate regional memory shards and optical nodes asynchronously",
      "4. Finalize ex-post policy validation safely within GDPR Article 89.2 rules"
    ];
    const generatedAllocations = [
       { resource: 'Cognitive Brain Cycles', amount: Math.round(100 + Math.random() * 400), unit: 'GFLOPS' },
       { resource: 'Virtual Budget Fuel', amount: Math.round(50 + Math.random() * 150), unit: 'Tokens' },
       { resource: 'Sandbox Reserve Space', amount: Math.round(10 + Math.random() * 40), unit: 'GB' }
    ];

    await setDoc(doc(db, 'v11_strategic_plans', mockPlanId), {
       objective: customObjective,
       simulationScore: generatedSimScore,
       allocations: generatedAllocations,
       steps: generatedSteps,
       status: 'SIMULATED',
       timestamp: serverTimestamp()
    });

    setCustomObjective('');
    setIsProcessing(false);
  };

  // Trigger Capital Allocation
  const handleCapitalDispatch = async (e: React.FormEvent) => {
     e.preventDefault();
     setIsProcessing(true);

     const roiFactor = customRisk === 'CONSERVATIVE' ? 1.45 : customRisk === 'BALANCED' ? 2.15 : 4.88;
     const riskPercent = customRisk === 'CONSERVATIVE' ? 8 : customRisk === 'BALANCED' ? 24 : 76;
     const randomVolatility = (Math.random() - 0.5) * 0.3;
     const finalRoi = Number((roiFactor + randomVolatility).toFixed(2));
     const finalRisk = Math.round(riskPercent + (Math.random() - 0.5) * 5);
     const docId = `cap-${Date.now()}`;

     let decisionText = `Investment authorization completed for ${customBudget.toLocaleString()} tokens under ${customRisk} policy guidelines. `;
     decisionText += `The ROI model projects a multiplier of ${finalRoi}x with a quantified Risk Coeff of ${finalRisk}%. `;
     decisionText += `Zero ex-post compliance risk was calculated during sandbox compilation trials.`;

     await setDoc(doc(db, 'v11_capital_allocations', docId), {
        budget: customBudget,
        riskTolerance: customRisk,
        roiForecast: finalRoi,
        riskScore: finalRisk,
        decisionText: decisionText,
        timestamp: serverTimestamp()
     });

     setIsProcessing(false);
  };

  // 3. Multi-Agent Market interaction (Sponsor payout / bonus)
  const triggerAgentBonus = async (agentId: string, agentName: string) => {
     setIsProcessing(true);
     const payoutAmount = Math.round(50 + Math.random() * 150);
     const txId = `tx-${Date.now()}`;

     // 1. Log transaction
     await setDoc(doc(db, 'v11_agent_market_ledger', txId), {
        agentId: agentId,
        agentName: agentName,
        amount: payoutAmount,
        type: 'BONUS',
        description: `Manual cognitive performance reward dispatched. Sourced from Sovereign allocation reserves.`,
        timestamp: serverTimestamp()
     });

     // 2. Update agent balance
     const currentAgent = marketAgents.find(a => a.id === agentId);
     const originalTokens = currentAgent ? currentAgent.tokens : 10000;
     await setDoc(doc(db, 'v11_market_agents', agentId), {
        tokens: originalTokens + payoutAmount,
        lastPayout: payoutAmount,
        performance: Number((95 + Math.random() * 4).toFixed(1)),
        reputation: Number((96 + Math.random() * 3).toFixed(1))
     }, { merge: true });

     // 3. Update global simulated stats slightly
     setGlobalStats(prev => ({
        ...prev,
        marketCapTokens: prev.marketCapTokens + payoutAmount,
        simulatedGdp: prev.simulatedGdp + Math.round(payoutAmount * 3.5)
     }));

     setIsProcessing(false);
  };

  // 4. Trigger World Model Stress Test
  const triggerWorldStressTest = async (scenario: 'FLARE' | 'STRIKE' | 'QUANTUM') => {
     setIsProcessing(true);
     await new Promise(r => setTimeout(r, 1000));

     let stressMultiplier = 1;
     let desc = "";
     if (scenario === 'FLARE') {
        stressMultiplier = 1.8;
         desc = "Solar Flares digital congestion simulated.";
     } else if (scenario === 'STRIKE') {
        stressMultiplier = 2.4;
        desc = "Carbon-Native swarm malicious price dump.";
     } else {
        stressMultiplier = 3.1;
        desc = "Quantum cluster hacking intrusion simulation.";
     }

     for (const node of worldNodes) {
        const addedStress = Math.round(node.stressPct * stressMultiplier);
        const limitedStress = Math.min(100, Math.max(10, addedStress));
        const finalStress = limitedStress > 70 ? Math.round(limitedStress * 0.45) : limitedStress; // Autonomic mitigation kicks in!

        await setDoc(doc(db, 'v11_world_model_state', node.id), {
           stressPct: finalStress,
           lastUpdate: finalStress > 40 ? "Mitigated by Core Router" : "Optimal"
        }, { merge: true });
     }

     setGlobalStats(prev => ({
        ...prev,
        stressIndex: Number((15 + Math.random() * 15).toFixed(1))
     }));

     setIsProcessing(false);
  };

  // 5. Governor Mutation cycle (loops through mutating genomes avoiding reward hacking)
  const triggerSafeMutationLoop = async () => {
     setIsProcessing(true);
     await new Promise(r => setTimeout(r, 1200));

     const randomScore = Number((92 + Math.random() * 7.5).toFixed(1));
     const randomComp = Number((98 + Math.random() * 2).toFixed(1));
     const econScore = Number((94 + Math.random() * 5.2).toFixed(1));

     const genomeIdStr = `mut-${Date.now()}`;
     const versionStr = `V11.1.${Math.round(Math.random() * 100)} Sovereign`;

     await setDoc(doc(db, 'v11_governor_history', genomeIdStr), {
         genomeVersion: versionStr,
         mutationType: "Genetic Darwinian Optimization Shift",
         benchmarkScore: randomScore,
         governanceCompliance: randomComp,
         economicScore: econScore,
         state: randomScore > 95 ? 'PROMOTED' : 'VALIDATED',
         timestamp: serverTimestamp()
     });

     // Adjust global improvement velocity
     setGlobalStats(prev => ({
        ...prev,
        improvementVelocity: Number((98.5 + Math.random() * 1.5).toFixed(1)),
        stressIndex: Math.max(5, prev.stressIndex - 2)
     }));

     setIsProcessing(false);
  };

  return (
    <div className="space-y-6 text-slate-300 font-mono text-xs">
       
       {/* V11 SUPREME REAL-TIME SYSTEM HUD */}
       <div className="bg-black/80 border border-white/5 rounded-xl p-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1.5 border-r border-white/5 pr-4">
             <span className="text-[8px] text-slate-500 font-bold block uppercase tracking-widest">AUTONOMIC ENTERPRISE GDP</span>
             <div className="flex items-baseline justify-between pt-0.5">
                <span className="text-white text-base font-extrabold">{globalStats.simulatedGdp.toLocaleString()} TKN</span>
                <span className="text-emerald-400 font-bold text-[9px] flex items-center gap-0.5">
                   <TrendingUp size={10} /> +12.4%
                </span>
             </div>
             <div className="text-[7.5px] text-slate-500 font-black uppercase">WORLD MODEL SYNCHRONIZATION: LIVE</div>
          </div>

          <div className="space-y-1.5 lg:border-r border-white/5 lg:px-4">
             <span className="text-[8px] text-slate-500 font-bold block uppercase tracking-widest">SWARM MARKET CAPITALIZATION</span>
             <div className="flex items-baseline justify-between pt-0.5">
                <span className="text-indigo-400 text-base font-extrabold">{globalStats.marketCapTokens.toLocaleString()} TKN</span>
                <span className="text-indigo-400 font-bold text-[9px]">COMP: 100%</span>
             </div>
             <div className="text-[7.5px] text-indigo-400/80 font-black uppercase">VIRTUAL TOKEN ECONOMY ACTIVE</div>
          </div>

          <div className="space-y-1.5 border-r border-white/5 pr-4 lg:pl-4">
             <span className="text-[8px] text-slate-500 font-bold block uppercase tracking-widest">SELF-IMPROVEMENT VELOCITY</span>
             <div className="flex items-baseline justify-between pt-0.5">
                <span className="text-amber-400 text-base font-extrabold">{globalStats.improvementVelocity}%</span>
                <span className="text-zinc-500 font-bold text-[9px]">L7 STABLE</span>
             </div>
             <div className="text-[7.5px] text-amber-500/80 font-black uppercase">ANTI-REWARD RECOLA ACTIVE</div>
          </div>

          <div className="space-y-1.5 lg:pl-4">
             <span className="text-[8px] text-slate-500 font-bold block uppercase tracking-widest">WORLD MODEL SYSTEM STRESS</span>
             <div className="flex items-baseline justify-between pt-0.5">
                <span className="text-[#00f0ff] text-base font-extrabold">{globalStats.stressIndex}%</span>
                <span className="text-red-400 font-bold text-[9px] uppercase font-black">STABLE</span>
             </div>
             <div className="text-[7.5px] text-[#00f0ff]/80 font-black uppercase">AUTONOMIC HEURISTICS OPT</div>
          </div>
       </div>

       {/* WORKSPACE AREA */}
       <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT COMMAND CONSOLE */}
          <div className="lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-xl p-5 space-y-4">
             <div className="pb-3 border-b border-white/5 flex justify-between items-center">
                <span className="text-xs font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-1.5">
                   <Cpu size={14} className="animate-spin text-[#00f0ff]" style={{ animationDuration: '6s' }} />
                   V11 AUTONOMOUS PILOT CORE
                </span>
                <span className="text-[8px] bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 px-1 py-0.2 rounded font-black uppercase">
                   L7 ACTIVE
                </span>
             </div>

             {/* INTERACTIVE MODULE SELECTION PILLS */}
             <div className="flex flex-col gap-2">
                <button 
                  onClick={() => setActiveModule('STRATEGIC')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                     activeModule === 'STRATEGIC' ? 'bg-white/10 text-white border-[#00f0ff] shadow-[#00f0ff]/10 shadow-sm' : 'bg-black/30 text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                   <div className="flex items-center gap-2 mb-1.5">
                      <GitBranch size={13} className={activeModule === 'STRATEGIC' ? 'text-[#00f0ff]' : ''} />
                      <span className="text-[10px] font-black uppercase tracking-wider block">Strategic Planning Engine</span>
                   </div>
                   <p className="text-[9px] text-slate-500 leading-normal">
                      Maps long-term mission objectives directly to automated multi-agent simulations and outputs detailed execution plans.
                   </p>
                </button>

                <button 
                  onClick={() => setActiveModule('CAPITAL')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                     activeModule === 'CAPITAL' ? 'bg-white/10 text-white border-emerald-400 shadow-emerald-400/10 shadow-sm' : 'bg-black/30 text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                   <div className="flex items-center gap-2 mb-1.5">
                      <DollarSign size={13} className={activeModule === 'CAPITAL' ? 'text-emerald-400' : ''} />
                      <span className="text-[10px] font-black uppercase tracking-wider block">Capital Allocation Engine</span>
                   </div>
                   <p className="text-[9px] text-slate-500 leading-normal">
                      Runs automated risk analyses on raw budget tokens and authorizes ex-post compliant investment decisions.
                   </p>
                </button>

                <button 
                  onClick={() => setActiveModule('MARKET')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                     activeModule === 'MARKET' ? 'bg-white/10 text-white border-indigo-400 shadow-indigo-400/10 shadow-sm' : 'bg-black/30 text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                   <div className="flex items-center gap-2 mb-1.5">
                      <Coins size={13} className={activeModule === 'MARKET' ? 'text-indigo-400' : ''} />
                      <span className="text-[10px] font-black uppercase tracking-wider block">Multi-Agent Market Economy</span>
                   </div>
                   <p className="text-[9px] text-slate-500 leading-normal">
                      Drives virtual incentive payouts inside the agent swarm based on ROI, performance accuracy, and secure trust matrices.
                   </p>
                </button>

                <button 
                  onClick={() => setActiveModule('WORLD')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                     activeModule === 'WORLD' ? 'bg-white/10 text-white border-amber-400 shadow-amber-400/10 shadow-sm' : 'bg-black/30 text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                   <div className="flex items-center gap-2 mb-1.5">
                      <Globe size={13} className={activeModule === 'WORLD' ? 'text-amber-400' : ''} />
                      <span className="text-[10px] font-black uppercase tracking-wider block">Unified World Model</span>
                   </div>
                   <p className="text-[9px] text-slate-500 leading-normal">
                      Aggregates enterprise, competitor swarms, risks, and client profiles into a singular real-time coordinate system.
                   </p>
                </button>

                <button 
                  onClick={() => setActiveModule('GOVERNOR')}
                  className={`p-3 rounded-lg border text-left transition-all ${
                     activeModule === 'GOVERNOR' ? 'bg-white/10 text-white border-purple-400 shadow-purple-400/10 shadow-sm' : 'bg-black/30 text-slate-500 border-white/5 hover:border-white/10 hover:text-slate-300'
                  }`}
                >
                   <div className="flex items-center gap-2 mb-1.5">
                      <Scale size={13} className={activeModule === 'GOVERNOR' ? 'text-purple-400' : ''} />
                      <span className="text-[10px] font-black uppercase tracking-wider block">Self-Improvement Governor</span>
                   </div>
                   <p className="text-[9px] text-slate-500 leading-normal">
                      Governs Darwinian mutations using multiple security checks to eliminate reward hacking and keep decisions aligned.
                   </p>
                </button>
             </div>
          </div>

          {/* RIGHT DETAILED WORKSPACE CARD */}
          <div className="lg:col-span-8 bg-white/[0.02] border border-white/5 rounded-xl p-6 flex flex-col justify-between min-h-[500px]">
             
             <div>
                <AnimatePresence mode="wait">
                   
                   {/* STRATEGIC PLANNING MODULE */}
                   {activeModule === 'STRATEGIC' && (
                      <motion.div 
                        key="strategic-module" 
                        initial={{ opacity: 0, x: 5 }} 
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                         <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <span className="text-[#00f0ff] font-extrabold text-[10px] uppercase flex items-center gap-2">
                               <GitBranch size={13} /> STRATEGIC OBJECTIVE INTERACTION
                            </span>
                            <span className="text-slate-500 text-[8px] uppercase">STRATEGIC_ENG v11.1</span>
                         </div>

                         <form onSubmit={handleStrategicDispatch} className="bg-black/40 border border-white/5 p-4 rounded-lg space-y-3">
                            <div className="space-y-1">
                               <label className="text-[8.5px] text-slate-400 uppercase tracking-wider block font-bold">DISPATCH OBJECTIVE MISSION</label>
                               <input 
                                 type="text"
                                 required
                                 value={customObjective}
                                 onChange={e => setCustomObjective(e.target.value)}
                                 className="w-full bg-black/80 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-[#00f0ff]/55 placeholder-slate-600 text-[10.5px]"
                                 placeholder="e.g. Optimize trans-canada routing during hydro energy spikes..."
                               />
                            </div>
                            <button 
                              type="submit"
                              disabled={isProcessing}
                              className="bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black py-2 px-4 rounded font-extrabold text-[10px] tracking-widest uppercase transition-all flex items-center gap-1.5"
                            >
                               <Play size={10} /> {isProcessing ? 'COMPILING SIMULATION...' : 'DISPATCH & RUN SIMULATION'}
                            </button>
                         </form>

                         <div className="space-y-3">
                            <span className="text-[8.5px] text-slate-400 font-extrabold uppercase tracking-wider block">SIMULATED EXECUTION PLANS BRIEF</span>
                            <div className="space-y-2.5 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
                               {strategicPlans.map((p) => (
                                  <div key={p.id} className="bg-black/50 border border-white/5 rounded-lg p-3.5 space-y-2">
                                     <div className="flex justify-between items-start">
                                        <b className="text-white text-[10px] uppercase max-w-[340px] truncate">{p.objective}</b>
                                        <span className="text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1 py-0.2 rounded font-black">
                                           {p.simulationScore}% SIM CONFIDENCE
                                        </span>
                                     </div>

                                     {/* Allocations block */}
                                     <div className="grid grid-cols-3 gap-2 py-1.5 border-y border-white/5 text-[9px]">
                                        {p.allocations.map((alloc, idx) => (
                                           <div key={idx} className="bg-white/[0.01] border border-white/5 p-1 rounded font-mono">
                                              <span className="text-slate-500 block text-[7px] uppercase font-bold">{alloc.resource}</span>
                                              <span className="text-[#00f0ff] font-bold">{alloc.amount} {alloc.unit}</span>
                                           </div>
                                        ))}
                                     </div>

                                     {/* Steps list */}
                                     <div className="space-y-1 pt-1 text-slate-400 leading-relaxed text-[10px]">
                                        {p.steps.map((step, idx) => (
                                           <div key={idx} className="flex items-start gap-1">
                                              <ChevronRight size={10} className="text-[#00f0ff] mt-0.5 shrink-0" />
                                              <span>{step}</span>
                                           </div>
                                        ))}
                                     </div>
                                  </div>
                               ))}
                            </div>
                         </div>
                      </motion.div>
                   )}

                   {/* CAPITAL ALLOCATION MODULE */}
                   {activeModule === 'CAPITAL' && (
                      <motion.div 
                        key="capital-module" 
                        initial={{ opacity: 0, x: 5 }} 
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                         <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <span className="text-emerald-400 font-extrabold text-[10px] uppercase flex items-center gap-2">
                               <DollarSign size={13} /> CAPITAL ALLOCATION STRATEGY
                            </span>
                            <span className="text-slate-500 text-[8px] uppercase">CAP_ENG v11.3</span>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <form onSubmit={handleCapitalDispatch} className="bg-black/40 border border-white/5 p-4 rounded-lg space-y-4">
                               <div className="space-y-1">
                                  <label className="text-[8px] text-slate-400 uppercase tracking-wider block font-bold">BUDGET ALLOCATION (TOKENS)</label>
                                  <input 
                                    type="number"
                                    required
                                    min={5000}
                                    max={9999999}
                                    value={customBudget}
                                    onChange={e => setCustomBudget(Number(e.target.value))}
                                    className="w-full bg-black/80 border border-white/10 rounded-lg p-2 text-white outline-none focus:border-emerald-400/55 text-xs font-bold"
                                  />
                               </div>

                               <div className="space-y-1">
                                  <label className="text-[8px] text-slate-400 uppercase tracking-wider block font-bold font-mono">RISK TOLERANCE PRESET</label>
                                  <div className="grid grid-cols-3 gap-1 grid-flow-row text-[9px] font-bold">
                                     {(['CONSERVATIVE', 'BALANCED', 'ENTROPIC'] as const).map((r) => (
                                        <button 
                                          type="button" 
                                          key={r}
                                          onClick={() => setCustomRisk(r)}
                                          className={`py-1 rounded border text-center transition-all uppercase ${
                                             customRisk === r ? 'bg-emerald-400/20 text-emerald-400 border-emerald-400' : 'bg-black/40 text-slate-500 border-white/5'
                                          }`}
                                        >
                                           {r}
                                        </button>
                                     ))}
                                  </div>
                               </div>

                               <button 
                                 type="submit"
                                 disabled={isProcessing}
                                 className="w-full bg-emerald-400 hover:bg-emerald-400/90 text-black py-2.5 rounded font-extrabold text-[10px] tracking-widest uppercase transition-all flex items-center justify-center gap-1"
                               >
                                  <Activity size={12} /> {isProcessing ? 'CALCULATING PROJECTIONS...' : 'AUTHORIZE PROCUREMENT'}
                               </button>
                            </form>

                            {/* Live charts of allocated categories based on tolerance */}
                            <div className="bg-black/40 border border-white/5 p-4 rounded-lg space-y-3 flex flex-col justify-between">
                               <div>
                                  <span className="text-[8.5px] text-slate-400 block font-bold uppercase tracking-wider">PROJECTED RESOURCE DISTRIBUTION</span>
                                  <span className="text-[7.5px] text-slate-500 block mb-3 uppercase">CALCULATED FROM ACTIVE TOLERANCE SELECTION</span>
                               </div>
                               
                               <div className="h-[120px] w-full flex justify-center items-center">
                                  <ResponsiveContainer width="100%" height="100%">
                                     <BarChart data={[
                                        { name: 'Hardware', Allocation: customRisk === 'CONSERVATIVE' ? 50 : customRisk === 'BALANCED' ? 30 : 15 },
                                        { name: 'Swarm Dev', Allocation: customRisk === 'CONSERVATIVE' ? 20 : customRisk === 'BALANCED' ? 40 : 50 },
                                        { name: 'GDPR Ins.', Allocation: customRisk === 'CONSERVATIVE' ? 30 : customRisk === 'BALANCED' ? 30 : 35 }
                                     ]}>
                                        <XAxis dataKey="name" fontSize={8} stroke="#52525b" />
                                        <YAxis fontSize={8} stroke="#52525b" />
                                        <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#18181b', fontSize: 10 }} />
                                        <Bar dataKey="Allocation" fill="#34d399" />
                                     </BarChart>
                                  </ResponsiveContainer>
                               </div>
                            </div>
                         </div>

                         <div className="space-y-2.5">
                            <span className="text-[8.5px] text-slate-400 font-extrabold uppercase tracking-wider block">RECENT DECISION AUTHORIZATIONS</span>
                            <div className="max-h-[160px] overflow-y-auto custom-scrollbar pr-1.5 space-y-2">
                               {capitalDecisions.map((c) => (
                                  <div key={c.id} className="bg-black/50 border border-white/5 p-3 rounded-lg space-y-2">
                                     <div className="flex justify-between items-center text-[9px] border-b border-white/5 pb-1">
                                        <span className="text-slate-400 font-extrabold font-mono uppercase">DECISION: {c.id}</span>
                                        <span className="text-slate-500">{c.timestamp}</span>
                                     </div>
                                     <p className="text-[10px] text-slate-300 leading-normal italic">
                                        "{c.decisionText}"
                                     </p>
                                     <div className="flex justify-between items-center text-[9px] pt-1 border-t border-white/5 text-emerald-400">
                                        <span>BUDGET: {c.budget.toLocaleString()} tokens</span>
                                        <span>ROI MODEL: {c.roiForecast}x</span>
                                        <span>RISK VALUE: {c.riskScore}%</span>
                                     </div>
                                  </div>
                               ))}
                            </div>
                         </div>
                      </motion.div>
                   )}

                   {/* AGENCIES / MULTI-AGENT MARKET MODULE */}
                   {activeModule === 'MARKET' && (
                      <motion.div 
                        key="market-module" 
                        initial={{ opacity: 0, x: 5 }} 
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                         <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <span className="text-indigo-400 font-extrabold text-[10px] uppercase flex items-center gap-2">
                               <Coins size={13} /> MULTI-AGENT VIRTUAL MARKET ECONOMY
                            </span>
                            <span className="text-slate-500 text-[8px] uppercase">MKT_ENG v11.4</span>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            
                            {/* Running agent list */}
                            <div className="space-y-2">
                               <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">ACTIVE EXPERT SWARM AGENTS</span>
                               <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1.2">
                                  {marketAgents.map((a) => (
                                     <div key={a.id} className="bg-black/55 border border-white/5 p-3 rounded-lg flex items-center justify-between">
                                        <div className="space-y-1">
                                           <div className="flex items-center gap-1.5">
                                              <span className="text-white font-extrabold font-mono text-[9px]">{a.name}</span>
                                              <span className="text-[7.5px] text-slate-500 uppercase">{a.role}</span>
                                           </div>
                                           <div className="flex gap-2.5 text-[8.5px] items-center text-slate-400 font-mono">
                                              <span>Perf: <b className="text-indigo-400">{a.performance}%</b></span>
                                              <span>Rep: <b className="text-purple-400">{a.reputation}</b></span>
                                              <span>Balance: <b className="text-[#00f0ff]">{a.tokens}</b></span>
                                           </div>
                                        </div>
                                        <button 
                                          onClick={() => triggerAgentBonus(a.id, a.name)}
                                          disabled={isProcessing}
                                          className="bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20 px-2 py-1.2 rounded text-[7.5px] font-black uppercase transition-all"
                                        >
                                           DISPATCH REWARD
                                        </button>
                                     </div>
                                  ))}
                               </div>
                            </div>

                            {/* Live transaction ledger */}
                            <div className="space-y-2">
                               <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">REAL-TIME INCENTIVE LEDGER</span>
                               <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1.2 bg-black/30 border border-white/5 p-3 rounded-lg font-mono">
                                  {marketTransactions.map((tx) => (
                                     <div key={tx.id} className="text-[9px] space-y-0.5 border-b border-white/5 pb-1.5 last:border-0 last:pb-0">
                                        <div className="flex justify-between items-center text-slate-400 font-bold">
                                           <span>{tx.agentName}</span>
                                           <span className={tx.type === 'BONUS' ? 'text-emerald-400' : 'text-indigo-400'}>
                                              +{tx.amount} TKN
                                           </span>
                                        </div>
                                        <p className="text-[8px] text-slate-500 italic">
                                           {tx.description}
                                        </p>
                                     </div>
                                  ))}
                                </div>
                            </div>

                         </div>
                      </motion.div>
                   )}

                   {/* COGNITIVE WORLD MODEL MODULE */}
                   {activeModule === 'WORLD' && (
                      <motion.div 
                        key="world-module" 
                        initial={{ opacity: 0, x: 5 }} 
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                         <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <span className="text-amber-400 font-extrabold text-[10px] uppercase flex items-center gap-2">
                               <Globe size={13} /> DYNAMIC WORLD MODEL CHART
                            </span>
                            <span className="text-slate-500 text-[8px] uppercase">WRLD_MODEL v11.2</span>
                         </div>

                         <div className="p-3 bg-black/60 border border-white/5 rounded-lg text-slate-400 leading-normal mb-2 text-[10.5px]">
                            We map external competitor behaviors, regulatory shifts, thermal constraints, and local demand into a singular integrated coordinate network. Dispatcing a <b>World Stress Test</b> illustrates active autonomic network defense.
                         </div>

                         {/* Stress Test selectors */}
                         <div className="grid grid-cols-3 gap-2 font-black text-[9px]">
                            <button 
                              onClick={() => triggerWorldStressTest('FLARE')}
                              disabled={isProcessing}
                              className="bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/20 py-2 rounded uppercase transition-all"
                            >
                               1. SOLAR FLARES COGNITIVE COLLAPSE
                            </button>
                            <button 
                              onClick={() => triggerWorldStressTest('STRIKE')}
                              disabled={isProcessing}
                              className="bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 py-2 rounded uppercase transition-all"
                            >
                               2. COMPETITOR SWARM PRICE SHOCK
                            </button>
                            <button 
                              onClick={() => triggerWorldStressTest('QUANTUM')}
                              disabled={isProcessing}
                              className="bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/30 py-2 rounded uppercase transition-all"
                            >
                               3. RIVAL QUANTUM INTRUSION TRIAL
                            </button>
                         </div>

                         {/* Active Coordinate State Display */}
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                            <div className="bg-black/40 border border-white/5 p-4 rounded-lg space-y-2">
                               <span className="text-[8px] text-amber-400 font-bold uppercase block tracking-wider mb-2">INTEGRATED WORLD GRAPH (RADAR STRESS)</span>
                               <div className="h-[140px]">
                                  <ResponsiveContainer width="100%" height="100%">
                                     <RadarChart cx="50%" cy="50%" outerRadius="80%" data={worldNodes.map(n => ({ subject: n.label, Stress: n.stressPct }))}>
                                        <PolarGrid stroke="rgba(255,255,255,0.06)" />
                                        <PolarAngleAxis dataKey="subject" stroke="#a1a1aa" fontSize={8} />
                                        <PolarRadiusAxis angle={30} domain={[0, 100]} fontSize={6} stroke="#52525b" />
                                        <Radar name="Stress Profile" dataKey="Stress" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.12} />
                                     </RadarChart>
                                  </ResponsiveContainer>
                               </div>
                            </div>

                            <div className="space-y-2">
                               <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider block">COORDINATE NODES STATUS</span>
                               <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar pr-1">
                                  {worldNodes.map((n) => (
                                     <div key={n.id} className="bg-black/50 border border-white/5 p-2 rounded flex justify-between items-center text-[10px] font-mono">
                                        <div className="space-y-0.5">
                                           <span className="text-white font-extrabold">{n.label}</span>
                                           <span className="text-[7.5px] text-slate-500 uppercase block">Layer: {n.category}</span>
                                        </div>
                                        <div className="text-right">
                                           <span className="text-[9px] font-bold block text-amber-500">{n.stressPct}% stress</span>
                                           <span className="text-[8px] text-emerald-400 block">{n.lastUpdate}</span>
                                        </div>
                                     </div>
                                  ))}
                               </div>
                            </div>
                         </div>
                      </motion.div>
                   )}

                   {/* SELF-IMPROVEMENT MUTATION GOVERNOR */}
                   {activeModule === 'GOVERNOR' && (
                      <motion.div 
                        key="governor-module" 
                        initial={{ opacity: 0, x: 5 }} 
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-4"
                      >
                         <div className="flex justify-between items-center pb-2 border-b border-white/5">
                            <span className="text-purple-400 font-extrabold text-[10px] uppercase flex items-center gap-2">
                               <Scale size={13} /> SELF-IMPROVEMENT GOVERNOR LOOP
                            </span>
                            <span className="text-slate-500 text-[8px] uppercase">GOV_SHIELD v11.5</span>
                         </div>

                         <div className="p-4 bg-black/60 border border-white/5 rounded-lg space-y-3">
                            <h4 className="text-white font-extrabold text-[11px] uppercase">ANTI REWARD-HACKING ALIGNMENT ENFORCER</h4>
                            <p className="text-slate-400 text-[10.5px] leading-normal">
                               Unlike legacy evolution engines which optimize raw speed output (leading to catastrophic digital hallucinations), the <b>v11 Self-Improvement Governor</b> mandates multi-stage compliance reviews prior to promotion.
                            </p>
                            <button 
                              onClick={triggerSafeMutationLoop}
                              disabled={isProcessing}
                              className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2.5 px-4 rounded text-[9.5px] tracking-widest uppercase transition-all flex items-center gap-1.5"
                            >
                               <RefreshCw className={isProcessing ? 'animate-spin' : ''} size={11} />
                               {isProcessing ? 'CALIBRATING SECURITY LAYERS...' : 'SAFE MUTATE & RUN BENCHMARK Arena'}
                            </button>
                         </div>

                         {/* Mutative Loop flow graphic */}
                         <div className="grid grid-cols-5 gap-1.5 py-1 text-center font-black uppercase text-[7px] text-slate-500 bg-white/[0.01] p-3 rounded-lg border border-white/5">
                            <div className="space-y-1">
                               <span className="text-[#00f0ff] font-bold text-[9px] block">1. MUTATE</span>
                               <div className="h-1 bg-[#00f0ff]/30 rounded" />
                               <span>Genome Strains</span>
                            </div>
                            <div className="space-y-1">
                               <span className="text-indigo-400 font-bold text-[9px] block">2. BENCHMARK</span>
                               <div className="h-1 bg-indigo-400/30 rounded" />
                               <span>Arena Trials</span>
                            </div>
                            <div className="space-y-1">
                               <span className="text-amber-400 font-bold text-[9px] block">3. EX-POST</span>
                               <div className="h-1 bg-amber-400/30 rounded" />
                               <span>GDPR Auditing</span>
                            </div>
                            <div className="space-y-1">
                               <span className="text-pink-400 font-bold text-[9px] block">4. ECON VALUE</span>
                               <div className="h-1 bg-pink-400/30 rounded" />
                               <span>Token ROI test</span>
                            </div>
                            <div className="space-y-1">
                               <span className="text-emerald-400 font-bold text-[9px] block">5. PROMOTE</span>
                               <div className="h-1 bg-emerald-400/30 rounded" />
                               <span>Sovereign State</span>
                            </div>
                         </div>

                         <div className="space-y-2">
                            <span className="text-[8px] text-slate-400 font-bold block uppercase tracking-wider">GENOMES SAFE-MUTATION LOGS</span>
                            <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar pr-1">
                               {governorMutations.map((m) => (
                                  <div key={m.id} className="bg-black/50 border border-white/5 p-3 rounded-lg flex justify-between items-center text-[9.5px]">
                                     <div className="space-y-0.5">
                                        <span className="text-white font-extrabold">{m.genomeVersion}</span>
                                        <span className="text-[7.5px] text-slate-500 uppercase block">MUT_TYPE: {m.mutationType}</span>
                                     </div>

                                     <div className="flex gap-4 items-center">
                                        <div className="text-right">
                                           <span className="text-[7px] text-slate-500 block">ARENA RAT.</span>
                                           <span className="text-indigo-400 font-bold">{m.benchmarkScore}%</span>
                                        </div>
                                        <div className="text-right">
                                           <span className="text-[7px] text-slate-500 block">GDPR COMP</span>
                                           <span className="text-amber-400 font-bold">{m.governanceCompliance}%</span>
                                        </div>
                                        <span className="text-[8px] font-black bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1 py-0.5 rounded font-mono">
                                           {m.state}
                                        </span>
                                     </div>
                                  </div>
                               ))}
                            </div>
                         </div>
                      </motion.div>
                   )}

                </AnimatePresence>
             </div>

             <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[7.5px] text-slate-500 uppercase tracking-widest font-black">
                <span>V11 — Autonomous Enterprise Operating System Core</span>
                <span>Active Sandbox Simulation Environment</span>
             </div>
          </div>

       </div>

    </div>
  );
};
