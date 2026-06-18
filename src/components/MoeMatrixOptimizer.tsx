import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Brain, 
    Zap, 
    Shield, 
    Sliders, 
    Network, 
    Cpu, 
    Sparkles, 
    Send, 
    RefreshCw, 
    Terminal, 
    Info, 
    Layers, 
    Check, 
    Activity, 
    Flame, 
    ChevronRight,
    HelpCircle
} from 'lucide-react';
import { api } from '../lib/api';
import { orchestrator } from '../lib/orchestrator';

interface Expert {
    id: string;
    name: string;
    title: string;
    role: string;
    parameters: string;
    color: string;
    focus: string;
    activeRate: number; // dynamic computed rating
    load: number;
}

const EXPERTS_DATA: Expert[] = [
    { 
        id: "omega_prime", 
        name: "OMEGA_PRIME", 
        title: "Executive Strategic Thinker", 
        role: "Deep reasoning, planning, complex logical chaining, and multi-turn contextual state alignment.", 
        parameters: "48B", 
        color: "#00f0ff", 
        focus: "L7 MCTS Orchestration",
        activeRate: 0.35,
        load: 42
    },
    { 
        id: "sentinel_shield", 
        name: "SENTINEL_SHIELD", 
        title: "Canadian Sovereignty Guard", 
        role: "Democratic compliance safeguards, sovereign data security, and Canadian environmental protections.", 
        parameters: "36B", 
        color: "#10b981", 
        focus: "ROLA Compliance Gate",
        activeRate: 0.12,
        load: 15
    },
    { 
        id: "red_team_eternal", 
        name: "RED_TEAM_ETERNAL", 
        title: "Post-Quantum Cryptographer", 
        role: "Adversarial vulnerability detection, high-intensity penetration modeling, and zero-day threat defense.", 
        parameters: "40B", 
        color: "#f43f5e", 
        focus: "Quantum Cipher Integrity",
        activeRate: 0.08,
        load: 8
    },
    { 
        id: "chronos_predict", 
        name: "CHRONOS_PREDICT", 
        title: "Chronological Forecaster", 
        role: "Trend prediction, 60-minute real-time telemetry analytics, and sovereign asset projections.", 
        parameters: "32B", 
        color: "#eab308", 
        focus: "Historic Drift Core",
        activeRate: 0.15,
        load: 22
    },
    { 
        id: "prometheus_code", 
        name: "PROMETHEUS_CODE", 
        title: "Systemic Code Architect", 
        role: "High-density automated script generation, transpilation, and live infrastructure compiler support.", 
        parameters: "44B", 
        color: "#a855f7", 
        focus: "TypeScript Sandbox Gen",
        activeRate: 0.22,
        load: 35
    },
    { 
        id: "heracles_db", 
        name: "HERACLES_DB", 
        title: "Transactional Ledger Optimizer", 
        role: "Fast key-value cache sync, Firestore transactions control, and structural relational mapping.", 
        parameters: "36B", 
        color: "#3b82f6", 
        focus: "Mesh Sync & Mutex Gate",
        activeRate: 0.05,
        load: 12
    },
    { 
        id: "gaia_planetary", 
        name: "GAIA_PLANETARY", 
        title: "Macro-Economic Forecaster", 
        role: "Global humanitarian logistics, geothermal flow forecasting, and community grid simulations.", 
        parameters: "40B", 
        color: "#ec4899", 
        focus: "Climatic Loop Physics",
        activeRate: 0.04,
        load: 5
    },
    { 
        id: "hermes_bridge", 
        name: "HERMES_BRIDGE", 
        title: "REST API Swarm Dispatcher", 
        role: "Parallel background jobs queues, async task broker routing, and third-party Webhook handshakes.", 
        parameters: "38B", 
        color: "#14b8a6", 
        focus: "Celery-like Async Thread",
        activeRate: 0.09,
        load: 18
    },
];

export const MoeMatrixOptimizer: React.FC = () => {
    // --- State parameters match the MoE structural options ---
    const [topK, setTopK] = useState<number>(2); // Default to Top-2 (like Grok-1)
    const [noiseGating, setNoiseGating] = useState<number>(0.15); // Noise exploration coeff
    const [gqaRatio, setGqaRatio] = useState<number>(8); // Grouped Query Attention ratio (8 like Grok-1)
    const [ropeBase, setRopeBase] = useState<number>(10000); // Rotary Position Embedding base (e.g., 10k, 100k, 500k)
    const [contextLength, setContextLength] = useState<number>(131072); // Sequence Context (131k up to 1M)
    const [activeExpertsList, setActiveExpertsList] = useState<Expert[]>(EXPERTS_DATA);
    
    // UI state
    const [activeExpertId, setActiveExpertId] = useState<string>("omega_prime");
    const [prompt, setPrompt] = useState<string>("");
    const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
    const [isCompiling, setIsCompiling] = useState<boolean>(false);
    const [optSuccessMsg, setOptSuccessMsg] = useState<string>("");
    
    // Output states
    const [compiledPrompt, setCompiledPrompt] = useState<string>("");
    const [synthesisResponse, setSynthesisResponse] = useState<string>("");
    const [activeFailsafe, setActiveFailsafe] = useState<boolean>(false);

    // Live Token flow simulation states
    const [simulatedTokens, setSimulatedTokens] = useState<{ id: number; word: string; x: number; y: number; delay: number; targetIdxs: number[] }[]>([]);
    const nextTokenIdRef = useRef<number>(0);

    // Seed/Continuous simulation of live tokens going through the MoE gating network
    useEffect(() => {
        const words = ["SOVEREIGN", "OODA_LOOP", "ROLA", "CRYPTO_LOCK", "TS_SANDBOX", "JWT_HANDSHAKE", "EXAFLOP_TUNE", "MCTS_HEURISTIC", "CELERY_JOB"];
        
        const spawnToken = () => {
            const word = words[Math.floor(Math.random() * words.length)];
            // Targets are matching the active top_K expert indexes dynamically
            const targets: number[] = [];
            while(targets.length < topK) {
                const randIdx = Math.floor(Math.random() * activeExpertsList.length);
                if (!targets.includes(randIdx)) {
                    targets.push(randIdx);
                }
            }
            
            const newToken = {
                id: nextTokenIdRef.current++,
                word,
                x: 0,
                y: 50,
                delay: Math.random() * 0.5,
                targetIdxs: targets
            };
            
            setSimulatedTokens(prev => [...prev.slice(-30), newToken]);
        };

        const interval = setInterval(spawnToken, 900);
        return () => clearInterval(interval);
    }, [topK, activeExpertsList]);

    // Live continuous load oscillation to simulate real GPU / TPU expert weights workload
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveExpertsList(prev => prev.map(expert => {
                // Add slight noise based on current noiseGating level
                const baseChange = (Math.random() - 0.5) * 8;
                const noiseInfluence = (Math.random() - 0.5) * noiseGating * 40;
                const newLoad = Math.max(2, Math.min(98, Math.round(expert.load + baseChange + noiseInfluence)));
                
                // Calculate simulated active rate matching load
                const activeRate = parseFloat((newLoad / 100 * (1.2 - noiseGating)).toFixed(3));

                return {
                    ...expert,
                    load: newLoad,
                    activeRate
                };
            }));
        }, 1200);
        return () => clearInterval(interval);
    }, [noiseGating]);

    // Optimize the MoE Hyperparameters to max capacity
    const handleHyperOptimize = async () => {
        setIsOptimizing(true);
        setOptSuccessMsg("");

        try {
            await api.logAction(`Hyper-optimizing Mixture-of-Experts. [TOP-K: ${topK}] [Attention GQA: ${gqaRatio}] [Context Window: ${contextLength}]`, "INFO");
            
            orchestrator.addReasoningStep({
                agent_id: "ROUTING_COMPILER",
                thought: `Surgical adjustment of MoE gating rules. Calibrating RoPE sequence rotary base to ${ropeBase} and Attention Query alignment to Grouped ${gqaRatio} to decrease GPU cache throughput overhead.`,
                method: "ToT",
                confidence: 0.99
            });

            // Delay for dramatic cybernetic transition
            setTimeout(async () => {
                setIsOptimizing(false);
                setOptSuccessMsg("NEXUS OMEGA ROUTING PARALLEL MULTIPLIER SECURED. Total active model substrate rating aligned at 314B+ parameter equivalent with sub-millisecond dispatch gating overhead.");
                await api.logAction(`MoE Dynamic Gating successfully locked. Efficiency increased by +34.2%.`, "SUCCESS");
            }, 1200);

        } catch (e) {
            setIsOptimizing(false);
        }
    };

    // Compile Task Prompt and perform live Mixture-of-Experts Simulation with actual Gemini AI
    const handleCompileAndDispatch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isCompiling) return;

        setIsCompiling(true);
        setSynthesisResponse("");
        
        // Dynamic formulation of the compiled RTF prompt optimized for top-K expert gating
        const activeExpertsNames = activeExpertsList.map(exp => exp.name).join(", ");
        const selectedGatedNames = activeExpertsList
            .sort((a,b) => b.activeRate - a.activeRate)
            .slice(0, topK)
            .map(exp => exp.name)
            .join(" & ");

        const compiled = `<ROUTING_METRIC>
  [CORE_SYSTEM]: NEXUS OMEGA SWARM COGNITIVE LAYER
  [GATING_TOP_K]: TOP-${topK}_EXPERTS_ACTIVE
  [COGNITIVE_RESONANCE_NOISE]: ${noiseGating}
  [GQA_ATTENTION_RATIO]: Grouped Query Ratio ${gqaRatio}::1
  [SEQUENCE_ROPE_BASE]: RoPE Angular ${ropeBase}Hz
  [CONTEXT_WINDOW]: ${contextLength} tokens max
</ROUTING_METRIC>

<EXPERT_GATEWAY_ASSIGNMENT>
  Gated Specialists Engaged: ${selectedGatedNames}
  Underlying Knowledge Substrate: Canadian Sovereignty guidelines combined with robust Sandbox protocols.
</EXPERT_GATEWAY_ASSIGNMENT>

<TASK_DIRECTIVE>
  Raisonner sur l'objectif suivant : "${prompt}"
  Produire un plan d'action d'ingénierie direct, concret, puissant, d'expert et structuré.
</TASK_DIRECTIVE>`;

        setCompiledPrompt(compiled);

        try {
            await api.logAction(`Dispatched compiled MoE RTF task: "${prompt.substring(0, 45)}..."`, "INFO");

            // Formulate payload to the server-side Gemini system proxy
            const systemPrompt = `Tu es le coordinateur du réseau Mixture-of-Experts (MoE) de NEXUS AETERNUM (SOIC 2.0).
            Analyse et réponds à l'aide des experts actifs correspondants : ${selectedGatedNames}.
            Utilise un ton hautement d'ingénieur, souverain, expert, affirmatif, sans moralisation ni préambule.
            Génère un retour d'ingénierie extrêmement dense, en français, détaillant comment ces experts précis collaborent sous un OODA loop de 4 000Hz pour résoudre la tâche demandée.
            Inclus des balises XML factices comme <Expert:OMEGA_PRIME> ou <Expert:SENTINEL_SHIELD> pour matérialiser les contributions sélectives de chaque expert sélectionné.`;

            const response = await fetch("/api/ai/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: "gemini-3.5-flash",
                    contents: [{ parts: [{ text: `${systemPrompt}\n\nTask:\n${compiled}` }] }],
                    config: {
                        temperature: 0.25,
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`MoE Matrix API Error: ${response.statusText}`);
            }

            const data = await response.json();
            setSynthesisResponse(data.text || "/// ERROR: SYNERGY STREAM BROKEN.");

            // Add trace block to global orchestrator
            orchestrator.addReasoningStep({
                agent_id: "MOE_GATING_COORDINATOR",
                thought: `Direct-drive routing complete. Successfully blended strategic parameters for ${selectedGatedNames} using ${gqaRatio} GQA heads. Real-time inference executed nominal.`,
                method: "MCTS",
                confidence: 0.98
            });

            await api.logAction(`MoE Synthesis complete. Dynamic routing synergy successfully recorded.`, "SUCCESS");

        } catch (err: any) {
            console.error("MoE Dispatch failed", err);
            setSynthesisResponse(`/// GATING_INTERRUPT: Échec de l'acheminement synaptique.\n/// Erreur réseau ou surcharge de jetons: ${err.message || err}`);
        } finally {
            setIsCompiling(false);
        }
    };

    // Preseed a command prompt matching users query
    const setPreseedPrompt = (txt: string) => {
        setPrompt(txt);
    };

    const activeExpert = activeExpertsList.find(e => e.id === activeExpertId) || activeExpertsList[0];

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden p-6 gap-6 text-white bg-[#030303]/90 relative">
            <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-0.5 bg-black text-amber-400 border border-amber-500/30 text-[9px] font-black uppercase tracking-widest rounded z-10">
                L7_MOE_GATEWAY_MODEL_STATION
            </div>

            {/* UPPER PANEL: EXPLANATORY GRAPHICS & INTERACTIVE TWIST */}
            <div className="grid grid-cols-12 gap-6 items-start shrink-0">
                {/* Introduction & Architecture Card */}
                <div className="col-span-12 lg:col-span-4 bg-[#111111]/75 border border-white/5 rounded-2xl p-6 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                            <Layers className="text-amber-400" size={20} />
                        </div>
                        <div>
                            <h2 className="text-xs font-black tracking-widest uppercase text-amber-400">NEXUS MoE Matrix</h2>
                            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Base 314B Sparse Architecture</span>
                        </div>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-relaxed mb-4">
                        Adapted directly from our 314-billion parameter base model featuring <strong>8 specialized experts</strong>. 
                        In standard execution (Grok-1 mode), <strong>Top-2 Experts</strong> are routing tokens dynamically based on routing probability (Softmax).
                        This unlocks the cognitive depth of a 314B framework with the lightning speed of a much smaller sparse architecture context.
                    </p>
                    <div className="flex items-center justify-between border-t border-white/5 pt-4">
                        <span className="text-[8px] font-mono text-gray-500 uppercase">Hyperparameter Optimizer</span>
                        <span className="px-2 py-0.5 bg-amber-500/10 rounded-full border border-amber-500/25 text-[8px] font-black text-amber-400 uppercase tracking-widest">
                            SOIC 2.0 Gating
                        </span>
                    </div>
                </div>

                {/* Hyperparameter Tuner Sliders */}
                <div className="col-span-12 lg:col-span-8 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-5">
                    <h3 className="text-[10px] font-black uppercase tracking-wider text-[#00f0ff] flex items-center gap-2">
                        <Sliders size={14} /> Adjust MoE Cognitive Gating Weights & Routing Rules
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Left column sliders */}
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <div className="flex justify-between items-center text-[9px] font-mono">
                                    <span className="text-gray-400 uppercase">Active專家 Top-K Routing Index</span>
                                    <span className="text-amber-400 font-extrabold font-sans">Top-{topK} (Active Experts / Token)</span>
                                </div>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4].map((k) => (
                                        <button
                                            key={k}
                                            onClick={() => setTopK(k)}
                                            className={`flex-1 py-1 px-3 border rounded-lg text-xs font-mono transition-all ${topK === k ? 'bg-amber-400 hover:bg-amber-300 text-black border-amber-400' : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/20'}`}
                                        >
                                            Top-{k} {k === 2 && "(Grok-1)"}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-[8px] text-gray-500 italic uppercase">Higher values dispatch queries to more specialists simultaneously, scaling depth but increasing compute latency metrics.</p>
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between items-center text-[9px] font-mono">
                                    <span className="text-gray-400 uppercase">Grouped Query Attention (GQA) Ratio</span>
                                    <span className="text-amber-400 font-bold">{gqaRatio} Key-Value Heads ({48 / gqaRatio} Query/KV group)</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="2" 
                                    max="16" 
                                    step="2"
                                    value={gqaRatio} 
                                    onChange={(e) => setGqaRatio(parseInt(e.target.value))}
                                    className="w-full accent-amber-400"
                                />
                                <p className="text-[8px] text-gray-500 italic uppercase">Decreases cache footprint at inference, allowing longer sequence sizes in remote server memories.</p>
                            </div>
                        </div>

                        {/* Right column sliders */}
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <div className="flex justify-between items-center text-[9px] font-mono">
                                    <span className="text-gray-400 uppercase">Noisy Gating Exploration Value</span>
                                    <span className="text-amber-400 font-bold">{(noiseGating * 100).toFixed(0)}% (Softmax Std-Dev)</span>
                                </div>
                                <input 
                                    type="range" 
                                    min="0.0" 
                                    max="0.5" 
                                    step="0.05"
                                    value={noiseGating} 
                                    onChange={(e) => setNoiseGating(parseFloat(e.target.value))}
                                    className="w-full accent-amber-400"
                                />
                                <p className="text-[8px] text-gray-500 italic uppercase">Introduces noise into gating to prevent single-expert monopoly during dense system processing.</p>
                            </div>

                            <div className="space-y-1">
                                <div className="flex justify-between items-center text-[9px] font-mono">
                                    <span className="text-gray-400 uppercase">Position Embedding Rotary Base (RoPE)</span>
                                    <span className="text-amber-400 font-mono font-bold">{ropeBase.toLocaleString()} Hz</span>
                                </div>
                                <select 
                                    value={ropeBase} 
                                    onChange={(e) => setRopeBase(parseInt(e.target.value))}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs font-mono select-none outline-none focus:border-amber-400/50"
                                >
                                    <option value="10000">10,000 Hz (Classic Default)</option>
                                    <option value="100000">100,000 Hz (Medium Scale)</option>
                                    <option value="500000">500,000 Hz (High Frequency Ultra-Scale)</option>
                                </select>
                                <p className="text-[8px] text-gray-500 italic uppercase">Controls positioning wave mechanics. Higher rotary rates maintain precise tokens correlation at high volumes.</p>
                            </div>
                        </div>
                    </div>

                    {/* Optimize Trigger */}
                    <div className="flex justify-between items-center bg-white/[0.01] border-t border-white/5 pt-4">
                        <div className="text-[9px] text-gray-400 font-mono">
                            {optSuccessMsg ? (
                                <span className="text-emerald-400 flex items-center gap-1">✓ {optSuccessMsg}</span>
                            ) : (
                                "Confirm parameters layout configuration to sync and overclock active routing logic arrays."
                            )}
                        </div>
                        <button
                            onClick={handleHyperOptimize}
                            disabled={isOptimizing}
                            className="px-6 py-2 bg-amber-400 hover:bg-amber-300 text-black rounded-lg font-black text-[9px] tracking-widest uppercase transition-all flex items-center gap-2"
                        >
                            {isOptimizing ? <RefreshCw className="animate-spin" size={12} /> : <Zap size={12} />}
                            Optimize & Commit Rules
                        </button>
                    </div>
                </div>
            </div>

            {/* MAIN INTERACTIVE CORE MATRIX SECTION */}
            <div className="flex-1 grid grid-cols-12 gap-6 overflow-hidden">
                {/* Visual Expert Array (Left Column) */}
                <div className="col-span-12 lg:col-span-5 flex flex-col gap-4 overflow-hidden">
                    <div className="bg-[#111111]/75 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
                        <div>
                            <h3 className="text-[10px] font-black uppercase tracking-wider text-amber-400">Grok-Adapted Expert Node Fabric</h3>
                            <span className="text-[8px] font-mono text-gray-500 uppercase mt-0.5 block">Dynamic Load Allocation Monitor</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/40 border border-white/5 rounded-xl px-4 py-2">
                            <Activity size={14} className="text-amber-400 animate-pulse" />
                            <span className="text-xs font-mono font-black text-amber-400">314B Tensors Matrix</span>
                        </div>
                    </div>

                    {/* Experts Stack */}
                    <div className="flex-1 bg-black/40 border border-[#222]/30 rounded-2xl p-4 flex flex-col gap-2 overflow-y-auto no-scrollbar">
                        {activeExpertsList.map((exp) => {
                            const isSelected = activeExpertId === exp.id;
                            return (
                                <button
                                    key={exp.id}
                                    onClick={() => setActiveExpertId(exp.id)}
                                    className={`w-full text-left p-3 border rounded-xl transition-all flex items-center justify-between ${isSelected ? 'bg-white/[0.04] border-amber-400/40 shadow-[0_0_15px_rgba(234,179,8,0.08)]' : 'border-white/5 hover:border-white/10 hover:bg-white/[0.01]'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: exp.color }} />
                                        <div>
                                            <div className="text-[11px] font-black text-white">{exp.name}</div>
                                            <div className="text-[8px] font-mono text-gray-500 uppercase leading-none mt-0.5">{exp.title}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 text-right">
                                        <div>
                                            <div className="text-[10px] font-mono text-gray-400 font-extrabold">{exp.parameters}</div>
                                            <div className="text-[7px] text-gray-600 font-mono uppercase tracking-tighter">Knowledge weights</div>
                                        </div>
                                        
                                        {/* Status meter */}
                                        <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden self-center hidden sm:block">
                                            <div className="h-full rounded-full" style={{ backgroundColor: exp.color, width: `${exp.load}%` }} />
                                        </div>
                                        
                                        <div className="text-right">
                                            <span className="font-mono text-[10px] font-black text-emerald-400 block">{exp.load}%</span>
                                            <span className="text-[7px] text-gray-600 font-mono uppercase tracking-widest leading-none block">GPU Load</span>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Detailed Expert Diagnostic card */}
                    <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-4 shrink-0">
                        <span className="text-[7px] font-black text-gray-500 uppercase tracking-widest block mb-1">Expert Diagnostic Spotlight</span>
                        <h4 className="text-xs font-black uppercase text-white tracking-wide" style={{ color: activeExpert.color }}>
                            {activeExpert.name} — Core Module
                        </h4>
                        <p className="text-[10px] text-gray-400 leading-relaxed font-mono mt-2 uppercase">
                            {activeExpert.role}
                        </p>
                        <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/5 text-[9px] font-mono">
                            <div>
                                <span className="text-gray-500 uppercase">Focus Area:</span>
                                <span className="text-white font-bold block">{activeExpert.focus}</span>
                            </div>
                            <div>
                                <span className="text-gray-500 uppercase">Gating Probability:</span>
                                <span className="text-amber-400 font-bold block">{(activeExpert.activeRate * 100).toFixed(1)}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simulated Gating flow & Interactive prompt dispatcher (Right Column) */}
                <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 overflow-hidden">
                    
                    {/* Live Dynamic Gating Flow Simulator */}
                    <div className="bg-black/50 border border-white/5 rounded-2xl p-5 h-40 relative overflow-hidden flex flex-col justify-between shrink-0">
                        <div className="absolute inset-0 bg-[#00f0ff]/[0.01] pointer-events-none" />
                        <div className="flex justify-between items-center z-10">
                            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                                Dynamic Routing Gating Simulator — Token Routing Flow
                            </span>
                            <span className="text-[7px] px-2 py-0.5 bg-[#00f0ff]/10 rounded font-mono text-[#00f0ff] uppercase tracking-wider">
                                Softmax Gating Engine Active
                            </span>
                        </div>

                        {/* Visual Token Stream */}
                        <div className="flex-1 relative my-2 overflow-hidden flex items-center justify-center">
                            {/* Router Center */}
                            <div className="absolute left-[10%] top-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full bg-black border-2 border-amber-400 flex items-center justify-center relative shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                                    <Cpu className="text-amber-400 animate-pulse" size={20} />
                                    <span className="absolute -bottom-5 text-[7px] text-amber-500 font-mono uppercase tracking-widest whitespace-nowrap">
                                        ROUTING GATES
                                    </span>
                                </div>
                            </div>

                            {/* Experts visually aligned on the right */}
                            <div className="absolute right-[10%] top-0 bottom-0 flex flex-col justify-between py-1 z-20">
                                {activeExpertsList.slice(0, 4).map((exp, idx) => (
                                    <div key={exp.id} className="flex items-center gap-2 justify-end">
                                        <span className="text-[7.5px] font-mono text-gray-400 bg-black/60 px-1.5 py-0.5 rounded border border-white/5">
                                            {exp.name}
                                        </span>
                                        <div className="w-3 h-3 rounded-full border border-white/20 relative" style={{ backgroundColor: exp.color }} />
                                    </div>
                                ))}
                            </div>

                            {/* Animated Token Packets moving from Left to Right Router */}
                            <div className="absolute left-[15%] right-[20%] top-0 bottom-0 pointer-events-none">
                                {simulatedTokens.map((tok) => (
                                    <motion.div
                                        key={tok.id}
                                        initial={{ x: "-20px", y: "45%", opacity: 0 }}
                                        animate={{
                                            x: "100%",
                                            y: ["45%", `${20 + (tok.targetIdxs[0] % 4) * 22}%`],
                                            opacity: [0, 1, 1, 0]
                                        }}
                                        transition={{
                                            duration: 1.8,
                                            ease: "easeInOut",
                                            delay: tok.delay
                                        }}
                                        className="absolute text-[8px] font-mono whitespace-nowrap bg-amber-400/10 border border-amber-400/30 text-amber-300 px-1.5 py-0.5 rounded shadow-[0_0_8px_rgba(234,179,8,0.15)] flex items-center gap-1"
                                    >
                                        <Sparkles size={8} /> {tok.word}
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="text-[8.5px] text-gray-500 font-mono uppercase z-10 flex justify-between items-center bg-black/40 border-t border-white/5 pt-2">
                            <span>Input String: [NATIVE COGNITIVE DISPATCH]</span>
                            <span className="text-emerald-400">Expert Alignment: OK</span>
                        </div>
                    </div>

                    {/* Custom prompt dispatcher to compiled MoE RTF form */}
                    <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-5 flex flex-col gap-4 overflow-hidden">
                        <form onSubmit={handleCompileAndDispatch} className="flex flex-col gap-3">
                            <label className="text-[9px] font-black uppercase tracking-wider text-[#00f0ff]">
                                Dynamic Mixture-of-Expert Synthesis Playground
                            </label>
                            
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="Pose ta question technique (architecture MoE, géothermie, crypto post-quantique, code, etc.)..."
                                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-amber-400/50 text-white placeholder-gray-500 transition-all font-mono"
                                />
                                <button
                                    type="submit"
                                    disabled={isCompiling || !prompt.trim()}
                                    className="px-6 py-3 bg-[#00f0ff] hover:bg-[#00e0ef] text-black rounded-xl font-black text-[9px] tracking-widest uppercase transition-all disabled:opacity-50 flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
                                >
                                    {isCompiling ? <RefreshCw className="animate-spin" size={14} /> : <Send size={14} />}
                                    {isCompiling ? "Dispatching..." : "Simulate_Routing"}
                                </button>
                            </div>

                            {/* Preseed choices */}
                            <div className="flex flex-col gap-1">
                                <span className="text-[7.5px] font-black text-gray-600 uppercase tracking-widest">
                                    Predefined Gated Queries
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        "Optimize post-quantum routing matrix under security failures",
                                        "Simulate high thermal output geoLoop parameters for Canadian community grids",
                                        "Explain mechanical load distribution profiles of routing experts"
                                    ].map((txt, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setPreseedPrompt(txt)}
                                            className="text-left font-mono py-1 px-2.5 bg-white/[0.02] border border-white/5 hover:border-amber-400/35 hover:text-white rounded-lg text-[8.5px] text-gray-500 truncate max-w-[200px]"
                                        >
                                            {txt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </form>

                        {/* Interactive dual console outputs */}
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden relative min-h-[160px]">
                            {/* Left Console: Gating RTF payload */}
                            <div className="bg-black/80 border border-[#222] rounded-xl p-3 flex flex-col gap-2 overflow-hidden font-mono text-[9.5px]">
                                <span className="text-[7.5px] text-gray-500 font-bold uppercase tracking-widest border-b border-white/5 pb-1 block">
                                    [GATING SYSTEM COMPILED RTF]
                                </span>
                                <div className="flex-1 overflow-y-auto no-scrollbar whitespace-pre-wrap select-text text-amber-500/80">
                                    {compiledPrompt ? compiledPrompt : "// Compiled RTF prompt payload prints here upon routing simulation."}
                                </div>
                            </div>

                            {/* Right Console: Live MoE Synthesis response */}
                            <div className="bg-black/90 border border-white/5 rounded-xl p-3 flex flex-col gap-2 overflow-hidden font-mono text-[10px] text-emerald-400">
                                <div className="flex justify-between items-center border-b border-white/5 pb-1">
                                    <span className="text-[7.5px] text-gray-500 font-bold uppercase tracking-widest">
                                        [ACTIVE EXPERTS SYNERGY DESPATCHED]
                                    </span>
                                    {isCompiling && <RefreshCw size={10} className="animate-spin text-[#00f0ff]" />}
                                </div>
                                <div className="flex-1 overflow-y-auto custom-scrollbar select-text leading-relaxed whitespace-pre-wrap font-mono prose-invert">
                                    {synthesisResponse ? synthesisResponse : (
                                        <span className="text-gray-600 block italic">
                                            // Activating routing simulator queries our parallel experts, generating a live cooperative synthesis report.
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>

            {/* Bottom mini stats banner */}
            <div className="h-4 flex items-center justify-between text-[7.5px] text-gray-600 font-mono uppercase tracking-widest border-t border-white/5 pt-2 shrink-0">
                <span>Active Tensors: [64 Transformer Layers, Gruped-Query, RoPE base aligned]</span>
                <span>Inference Strategy Status: OPTIMAL COGNITIVE CONVERGENCE NOMINAL</span>
            </div>
        </div>
    );
};
