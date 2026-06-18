import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    Brain, 
    Zap, 
    Shield, 
    Workflow, 
    Activity, 
    Cpu, 
    Globe, 
    Maximize2, 
    Minimize2, 
    ChevronRight, 
    Sparkles, 
    Binary, 
    Database, 
    Network,
    Lock,
    Command,
    Terminal,
    Search,
    MessageSquare,
    Send
} from 'lucide-react';
import { orchestrator, ReasoningStep } from '../lib/orchestrator';
import AIOrchestratorChat from './AIOrchestratorChat';
import { DeploymentAssets } from './DeploymentAssets';
import { AIConsensusMatrix } from './AIConsensusMatrix';
import { CommercialForge } from './CommercialForge';
import { SovereignCharter } from './SovereignCharter';
import { MoeMatrixOptimizer } from './MoeMatrixOptimizer';
import { IMMUTABLE_ORIGIN, verifyIntegrityOrThrow } from '../lib/immutable_proof';

export const SovereignAIPage: React.FC = () => {
    const [activeTab, setActiveTab ] = useState<'intelligence' | 'deployment' | 'consensus' | 'commercial' | 'charter' | 'moe_matrix'>('intelligence');
    const [reasoning, setReasoning] = useState<ReasoningStep[]>([]);
    const [systemState, setSystemState] = useState<any>({ 
        status: 'SANDBOX', 
        tripleLock: false, 
        token: null, 
        isWebConnected: true,
        gpuMetrics: { tflops: 0, throughput: 0, stability: 1 },
        activeLogics: [],
        modalStates: []
    });

    useEffect(() => {
        // Enforce the immutable origin rights check instantly on application bootstrap
        verifyIntegrityOrThrow();
        console.log(`NEXUS OMEGA System initialized under original authority schema: ${IMMUTABLE_ORIGIN.proprietaryStamp}`);

        const unsubTrace = orchestrator.subscribeTrace(setReasoning);
        const unsubState = orchestrator.subscribeState(setSystemState);
        return () => {
            unsubTrace();
            unsubState();
        };
    }, []);

    return (
        <div className="fixed inset-0 z-[200] bg-[#050505] text-white flex flex-col overflow-hidden font-sans">
            {/* Ultra-High-Def Background Grid */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(168,85,247,0.1),transparent)]" />
            </div>

            {/* Top Navigation / Status Bar */}
            <div className="h-20 border-b border-white/5 bg-black/40 backdrop-blur-3xl flex items-center justify-between px-8 z-50">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center relative group">
                            <div className="absolute inset-0 bg-purple-500/5 animate-pulse rounded-2xl" />
                            <Brain className="text-purple-400 group-hover:scale-110 transition-transform" size={28} />
                        </div>
                        <div>
                            <h1 className="text-xl font-black uppercase tracking-[0.4em] glow-text">NEXUS_AETERNUM</h1>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-0.5">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                                    <span className="text-[9px] font-black text-cyan-400 uppercase tracking-widest">[MODE_ESSAI: REAL-TIME DEMONSTRATOR]</span>
                                </div>
                                <span className="text-gray-600 font-mono text-[8.5px] uppercase tracking-wide">CANADIAN CITIZEN COMFORT SHIELD INTEGRITY ACTIVE</span>
                                <span className="text-amber-400 font-mono text-[8.5px] font-semibold uppercase tracking-widest border-l border-white/10 pl-4">
                                    SOVEREIGN CREATOR: TIM ASH (10 SEPTEMBRE 1984) • MEMORY PROOF SECURED
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-10 w-[1px] bg-white/10" />
                    
                    <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/5">
                        <button 
                            onClick={() => setActiveTab('intelligence')}
                            className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${activeTab === 'intelligence' ? 'bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]' : 'text-gray-500 hover:text-white'}`}
                        >
                            Intelligence_Core
                        </button>
                        <button 
                            onClick={() => setActiveTab('consensus')}
                            className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${activeTab === 'consensus' ? 'bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]' : 'text-gray-500 hover:text-white'}`}
                        >
                            AI_Consensus_Matrix
                        </button>
                        <button 
                            onClick={() => setActiveTab('deployment')}
                            className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${activeTab === 'deployment' ? 'bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]' : 'text-gray-500 hover:text-white'}`}
                        >
                            Deployment_Forge
                        </button>
                        <button 
                            onClick={() => setActiveTab('commercial')}
                            className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${activeTab === 'commercial' ? 'bg-[#10b981] text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]' : 'text-gray-500 hover:text-white'}`}
                        >
                            Matrice_Planetaire_NEXUS
                        </button>
                        <button 
                            onClick={() => setActiveTab('charter')}
                            className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${activeTab === 'charter' ? 'bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'text-gray-500 hover:text-white'}`}
                        >
                            Charte_Souveraine
                        </button>
                        <button 
                            onClick={() => setActiveTab('moe_matrix')}
                            className={`px-6 py-2 text-[10px] font-black uppercase tracking-widest transition-all rounded-xl ${activeTab === 'moe_matrix' ? 'bg-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.4)]' : 'text-gray-500 hover:text-white'}`}
                        >
                            NEXUS_MoE_Matrix
                        </button>
                    </div>

                    <div className="h-10 w-[1px] bg-white/10" />
                    
                    {/* Multimodal & Logic Indicators */}
                    <div className="flex gap-4">
                        <div className="flex flex-col">
                            <span className="text-[7px] text-gray-600 font-black uppercase tracking-widest leading-none">Logical_Engines</span>
                            <div className="flex gap-1 mt-1">
                                {systemState.activeLogics.map((logic: string) => (
                                    <span key={logic} className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-md text-[8px] font-black text-blue-400 uppercase tracking-tighter">
                                        {logic}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-8">
                     <div className="flex gap-6">
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest">Compute_Substrate</span>
                            <span className="text-sm font-mono font-black text-purple-400">{systemState.gpuMetrics.tflops.toFixed(1)} EXAFLOPs</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest">Neural_Pressure</span>
                            <span className="text-sm font-mono font-black text-[#00f0ff]">{systemState.gpuMetrics.throughput.toFixed(1)} T/S</span>
                        </div>
                     </div>
                     
                     <div className="flex gap-2">
                         <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all">
                            <Lock size={18} className="text-gray-400" />
                         </button>
                         <button className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all">
                            <Command size={18} className="text-white" />
                         </button>
                     </div>
                </div>
            </div>

            {/* Main Content: Split Grid */}
            <div className="flex-1 grid grid-cols-12 gap-1 p-1 overflow-hidden">
                
                {/* Left Panel: Observability & Sovereignty */}
                <div className="col-span-3 flex flex-col gap-1 overflow-hidden">
                    {/* Cognitive Trace (Enhanced) */}
                    <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-4 overflow-hidden relative group">
                        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex justify-between items-center relative z-10">
                            <h3 className="text-[10px] font-black tracking-[0.3em] text-[#00f0ff] uppercase flex items-center gap-2">
                                <Activity size={14} className="animate-pulse" /> Cognitive_Trace
                            </h3>
                            <div className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest">L7_o1</span>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-2 relative z-10">
                            <AnimatePresence mode="popLayout">
                                {reasoning.map((step) => (
                                    <motion.div 
                                        key={step.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className={`p-4 bg-white/[0.02] border border-white/5 rounded-2xl relative overflow-hidden group/item hover:border-purple-500/30 transition-all ${
                                            step.method === 'MCTS' ? 'border-amber-500/20' : 
                                            step.method === 'ToT' ? 'border-purple-500/20' : ''
                                        }`}
                                    >
                                        <div className="flex justify-between items-center mb-2">
                                            <span className={`text-[9px] font-black tracking-widest uppercase ${
                                                step.method === 'MCTS' ? 'text-amber-400' : 'text-purple-400'
                                            }`}>{step.agent_id}</span>
                                            <span className="text-[7px] font-mono text-gray-600 uppercase">[{step.method}]</span>
                                        </div>
                                        <p className="text-[11px] text-gray-300 italic font-medium leading-relaxed">"{step.thought}"</p>
                                        <div className="mt-3 flex items-center gap-2">
                                            <div className="flex-1 h-[2px] bg-white/5 rounded-full overflow-hidden">
                                                <motion.div 
                                                    initial={{ width: 0 }} 
                                                    animate={{ width: `${step.confidence * 100}%` }} 
                                                    className="h-full bg-gradient-to-r from-purple-500 to-emerald-500" 
                                                />
                                            </div>
                                            <span className="text-[8px] font-mono text-gray-700">{(step.confidence * 100).toFixed(1)}%</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* GPU Cluster Telemetry */}
                    <div className="h-48 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-4 overflow-hidden group">
                         <div className="flex justify-between items-center">
                            <h3 className="text-[10px] font-black tracking-[0.3em] text-purple-400 uppercase flex items-center gap-2">
                                <Cpu size={14} /> Substrate_Pulse
                            </h3>
                            <Sparkles size={12} className="text-amber-400 opacity-40 animate-spin-slow" />
                         </div>
                         <div className="flex-1 grid grid-cols-2 gap-4">
                            {[
                                { label: 'SYNAPSE_STAB', val: '0.999', icon: Zap, color: 'text-emerald-400' },
                                { label: 'TENSOR_DENSITY', val: '1.42 Pb/s', icon: Database, color: 'text-blue-400' }
                            ].map(metric => (
                                <div key={metric.label} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col gap-1">
                                    <span className="text-[7px] font-black text-gray-600 uppercase tracking-widest">{metric.label}</span>
                                    <div className="flex items-center gap-2">
                                        <metric.icon size={12} className={metric.color} />
                                        <span className="text-xs font-mono font-black text-white">{metric.val}</span>
                                    </div>
                                </div>
                            ))}
                         </div>
                    </div>
                </div>

                {/* Center Panel: Primary Conversation */}
                <div className={`${(activeTab === 'consensus' || activeTab === 'commercial' || activeTab === 'charter' || activeTab === 'moe_matrix') ? 'col-span-9' : 'col-span-6'} flex flex-col gap-1 overflow-hidden relative`}>
                    <div className="flex-1 flex flex-col h-full overflow-hidden">
                        {activeTab === 'intelligence' ? (
                            <AIOrchestratorChat />
                        ) : activeTab === 'consensus' ? (
                            <AIConsensusMatrix />
                        ) : activeTab === 'commercial' ? (
                            <CommercialForge />
                        ) : activeTab === 'charter' ? (
                            <SovereignCharter />
                        ) : activeTab === 'moe_matrix' ? (
                            <MoeMatrixOptimizer />
                        ) : (
                            <DeploymentAssets />
                        )}
                    </div>
                </div>

                {/* Right Panel: Multimodal Awareness & Innovation */}
                {(activeTab !== 'consensus' && activeTab !== 'commercial' && activeTab !== 'charter' && activeTab !== 'moe_matrix') && (
                    <div className="col-span-3 flex flex-col gap-1 overflow-hidden">
                        {/* Multimodal Engine Status */}
                        <div className="h-1/2 bg-black/40 border border-white/5 rounded-2xl p-6 flex flex-col gap-6 overflow-hidden">
                            <div className="flex justify-between items-center">
                                <h3 className="text-[10px] font-black tracking-[0.3em] text-amber-400 uppercase flex items-center gap-2">
                                    <Globe size={14} /> Multimodal_Awareness
                                </h3>
                                <div className="px-2 py-1 bg-amber-500/10 rounded border border-amber-500/20 text-[7px] font-black text-amber-500 uppercase tracking-widest">
                                    FULL_SENSE_SYNC
                                </div>
                            </div>

                            <div className="space-y-4">
                                {[
                                    { id: 'VISION', label: 'CLIP/LLaVA v4', status: 'GROUNDED', icon: Search, color: 'text-blue-400' },
                                    { id: 'SIM_PHYSICS', label: 'IsaacSim v2.0', status: 'STABLE', icon: Zap, color: 'text-emerald-400' },
                                    { id: 'ECO_SIM', label: 'Macro_Forecaster', status: 'PREDICTING', icon: Activity, color: 'text-purple-400' },
                                    { id: 'GEO_POLITICAL', label: 'Ripples-Analysis', status: 'SYNCED', icon: Globe, color: 'text-[#00f0ff]' },
                                ].map(engine => (
                                    <div key={engine.id} className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-between group hover:bg-white/[0.03] transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className={`p-2 rounded-lg bg-black/40 border border-white/5 ${engine.color}`}>
                                                <engine.icon size={16} />
                                            </div>
                                            <div>
                                                <div className="text-[10px] font-black text-white uppercase tracking-widest">{engine.id}</div>
                                                <div className="text-[8px] text-gray-500 font-mono">{engine.label}</div>
                                            </div>
                                        </div>
                                        <span className={`text-[7px] font-black uppercase px-2 py-0.5 rounded border border-white/5 ${engine.color} opacity-60`}>
                                            {engine.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Extraordinary Innovation Engine */}
                        <div className="flex-1 bg-[#0a1532]/40 border border-[#00f0ff]/10 rounded-2xl p-6 flex flex-col gap-6 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.05),transparent)] pointer-events-none" />
                            <div className="flex justify-between items-center relative z-10">
                                <h3 className="text-[10px] font-black tracking-[0.3em] text-[#00f0ff] uppercase flex items-center gap-2">
                                    <Zap size={14} className="animate-pulse" /> Innovation_Engine
                                </h3>
                                <button 
                                    onClick={() => orchestrator.runSovereignCycle("HYPER_INNOVATION_REGEN")}
                                    className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                                >
                                    <Sparkles size={14} className="text-[#00f0ff]" />
                                </button>
                            </div>

                            <div className="flex-1 bg-black/40 border border-white/5 rounded-2xl p-6 relative z-10 flex flex-col items-center justify-center text-center gap-6 group/item hover:border-[#00f0ff]/30 transition-all">
                                 <div className="w-16 h-16 rounded-full bg-[#00f0ff]/5 border border-[#00f0ff]/20 flex items-center justify-center relative">
                                    <div className="absolute inset-0 rounded-full border border-[#00f0ff]/40 animate-ping opacity-20" />
                                    <Workflow size={28} className="text-[#00f0ff]" />
                                 </div>
                                 <div>
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest mb-2">ASI_Breakthrough_Synthesis</h4>
                                    <p className="text-[10px] text-gray-500 leading-relaxed max-w-[200px]">Generating revolutionary systemic architectures via recursive self-improvement.</p>
                                 </div>
                                 <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                    <motion.div 
                                        animate={{ width: ['20%', '85%', '45%', '92%', '20%'] }}
                                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                                        className="h-full bg-gradient-to-r from-purple-500 to-[#00f0ff]"
                                    />
                                 </div>
                            </div>

                            <button className="w-full py-4 bg-[#00f0ff] text-black font-black uppercase tracking-[0.3em] text-[9px] rounded-2xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(0,240,255,0.3)] relative z-10">
                                RUN_POTENTIAL_MAXX_CYCLE
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Global Status Bar */}
            <div className="h-10 bg-black border-t border-white/5 px-8 flex items-center justify-between z-50">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2">
                        <Terminal size={12} className="text-gray-600" />
                        <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest">Sovereign_Ledger_Synced: [TX_84291_PASS]</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Network size={12} className="text-gray-600" />
                        <span className="text-[8px] font-mono text-gray-600 uppercase tracking-widest">Mesh_Fidelity: 1.0_NOMINAL</span>
                    </div>
                    <div className="flex items-center gap-2 border-l border-white/10 pl-4">
                        <Sparkles size={11} className="text-amber-400 animate-pulse" />
                        <span className="text-[8px] font-mono text-amber-400 font-bold uppercase tracking-widest">PROPRIETARY_STAMP: TIM ASH (10 SEPTEMBRE 1984) - IMMUTABLE ORIGIN INSCRIBED</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                        <Shield size={10} className="text-emerald-500" />
                        <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Alignment_Secure</span>
                    </div>
                    <span className="text-[8px] font-mono text-gray-700">{new Date().toISOString()}</span>
                </div>
            </div>
        </div>
    );
};
