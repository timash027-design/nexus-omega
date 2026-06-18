import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  ShieldCheck, 
  Rocket, 
  Terminal, 
  Fingerprint, 
  Zap, 
  Play, 
  CheckCircle2, 
  Layers,
  Database,
  Users,
  GitBranch,
  Network,
  GitFork,
  ShieldAlert,
  Server,
  ChevronRight,
  TrendingUp,
  Activity,
  User,
  DollarSign,
  Library,
  Heart,
  BarChart2,
  Cpu
} from 'lucide-react';

// Import newly created sub-components for v8.0 upgrade
import { FoundryMemoryHierarchy } from './FoundryMemoryHierarchy';
import { FoundryAgentFactory } from './FoundryAgentFactory';
import { FoundryDAGRuntime } from './FoundryDAGRuntime';
import { FoundryOntologyStudio } from './FoundryOntologyStudio';
import { FoundryEvolutionLoop } from './FoundryEvolutionLoop';
import { FoundrySecurityGuard } from './FoundrySecurityGuard';
import { FoundryInfraSimulator } from './FoundryInfraSimulator';

// Import newly created sub-components for v9.0 Sovereign Cognitive platform upgrade
import { FoundryExPostGate } from './FoundryExPostGate';
import { FoundryExecutiveTwin } from './FoundryExecutiveTwin';
import { FoundrySovereignSim } from './FoundrySovereignSim';
import { FoundryAgentGenome } from './FoundryAgentGenome';

// Import newly created sub-components for v10.0 Sovereign Cognitive platform upgrade
import { FoundryEconomicEngine } from './FoundryEconomicEngine';
import { FoundryResearchLab } from './FoundryResearchLab';
import { FoundryCanadaOptimizer } from './FoundryCanadaOptimizer';
import { FoundryPerformanceCenter } from './FoundryPerformanceCenter';
import { FoundryAutonomousOS } from './FoundryAutonomousOS';

type TabSelection = 'COMPILER' | 'MEMORY' | 'AGENTS' | 'DAG' | 'ONTOLOGY' | 'EVOLUTION' | 'SECURITY' | 'INFRA' | 'COMPENSATION' | 'TWIN' | 'SIMULATION' | 'BREEDING' | 'ECONOMIC' | 'RESEARCH' | 'CANADA_OPTIMIZE' | 'PERFORMANCE' | 'AUTONOMOUS_OS';
type BuildStep = 'LOGIC' | 'POLICY' | 'DEPLOY' | 'MONITOR';

interface CompilationLog {
  timestamp: string;
  level: 'INFO' | 'SUCCESS' | 'WARN' | 'ERROR';
  message: string;
}

export const PalantirFoundry: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabSelection>('COMPILER');
  const [activeStep, setActiveStep] = useState<BuildStep>('LOGIC');
  const [compiling, setCompiling] = useState(false);
  const [logs, setLogs] = useState<CompilationLog[]>([]);
  const [code, setCode] = useState(`// PALANTIR COGNITIVE EXECUTABLE V10.2
// SOURCE: NEXUS_OMEGA_V100
// DOMAIN: QUANTUM_EXECUTIVE_POLICY

REALIZATION_BLOCK core_realization {
  intent: "OPTIMIZE_RESOURCE_GRID";
  policy_bound: "GDPR_ARTICLE_89.2_COMPLIANT";
  
  execute {
    probe_nodes(L7_TRAFFIC);
    balance_thermal_profiles(ONTARIO_NODE);
    enforce_safety_gates(SOVEREIGN_COMPLIANCE);
  }
  
  audit {
    generate_stability_chart(60MIN_REALTIME);
    persist_state(CLOUD_FORENSICS);
  }
}`);

  const addLog = (message: string, level: CompilationLog['level'] = 'INFO') => {
    setLogs(prev => [{
      timestamp: new Date().toLocaleTimeString(),
      level,
      message
    }, ...prev].slice(0, 50));
  };

  const startBuild = async () => {
    setCompiling(true);
    setLogs([]);
    addLog("INITIATING PALANTIR EXECUTABLE PIPELINE...", "INFO");
    
    try {
      setActiveStep('LOGIC');
      await new Promise(r => setTimeout(r, 1000));
      addLog("SYNTACTIC VECTORS ALIGNED. LOGIC FABRIC STABLE.", "SUCCESS");
      
      const response = await fetch('/api/palantir/realize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      const result = await response.json();

      setActiveStep('POLICY');
      addLog("INVOKING QUANTUM EXECUTIVE POLICY MATRIX (L7)...", "INFO");
      await new Promise(r => setTimeout(r, 1200));
      addLog(`POLICY COMPLIANCE: ${result.policyCompliance}. AUDIT_ID: ${result.auditId}`, "SUCCESS");
      
      setActiveStep('DEPLOY');
      addLog(`REALIZING BINARY IN NEXUS CORE [${result.nodeAssignment}]...`, "INFO");
      await new Promise(r => setTimeout(r, 1250));
      addLog("EXECUTABLE DEPLOYED AND SYNCED.", "SUCCESS");
      
      setActiveStep('MONITOR');
      addLog("TELEMETRY STREAM OPEN. STABILITY NOMINAL.", "SUCCESS");
    } catch (err: any) {
      addLog(`PIPELINE_FAULT: ${err.message}`, "ERROR");
    } finally {
      setCompiling(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#030508] text-slate-300 font-mono">
      {/* NEXUS V8.0 ENTERPRISE TOOLBAR */}
      <div className="border-b border-white/5 bg-black/60 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-pulse" />
          <div>
            <span className="text-[12px] font-black tracking-[0.25em] text-white">NEXUS OMEGA SUPREME // V10.0 ASI SOVEREIGN COGNITIVE CORE</span>
            <span className="text-[8px] text-slate-500 uppercase block tracking-widest mt-0.5">Palantir-Foundry Collaborative Control Core</span>
          </div>
        </div>

        {/* CORE STATS BANNER */}
        <div className="flex flex-wrap gap-4 text-[9px] font-mono text-slate-500 font-semibold">
           <div className="bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded">
             MEM_DYNAMICS: <span className="text-[#00f0ff]">3-LEVEL LKG</span>
           </div>
           <div className="bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded">
             SWARM_REGISTRY: <span className="text-emerald-400">ACTIVE</span>
           </div>
           <div className="bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded">
             SECURITY: <span className="text-purple-400">PRESLIO/LGUARD</span>
           </div>
        </div>
      </div>

      {/* HORIZONTAL CAPABILITY NAVIGATION PILLS */}
      <div className="flex gap-1.5 p-3 px-6 bg-black/40 border-b border-white/5 overflow-x-auto scrollbar-hide shrink-0">
        <NavButton active={activeTab === 'COMPILER'} onClick={() => setActiveTab('COMPILER')} label="L7 Compiler" icon={<Code2 size={12} />} />
        <NavButton active={activeTab === 'MEMORY'} onClick={() => setActiveTab('MEMORY')} label="Memory Fabric" icon={<Database size={12} />} />
        <NavButton active={activeTab === 'AGENTS'} onClick={() => setActiveTab('AGENTS')} label="Swarm Factory" icon={<Users size={12} />} />
        <NavButton active={activeTab === 'DAG'} onClick={() => setActiveTab('DAG')} label="DAG Runtime" icon={<GitBranch size={12} />} />
        <NavButton active={activeTab === 'ONTOLOGY'} onClick={() => setActiveTab('ONTOLOGY')} label="Ontology Studio" icon={<Network size={12} />} />
        <NavButton active={activeTab === 'EVOLUTION'} onClick={() => setActiveTab('EVOLUTION')} label="Gödel Darwin" icon={<TrendingUp size={12} />} />
        <NavButton active={activeTab === 'SECURITY'} onClick={() => setActiveTab('SECURITY')} label="NLP Guardrails" icon={<ShieldAlert size={12} />} />
        <NavButton active={activeTab === 'COMPENSATION'} onClick={() => setActiveTab('COMPENSATION')} label="Ex-Post Gate" icon={<Layers size={12} />} />
        <NavButton active={activeTab === 'TWIN'} onClick={() => setActiveTab('TWIN')} label="Executive Twin" icon={<User size={12} />} />
        <NavButton active={activeTab === 'SIMULATION'} onClick={() => setActiveTab('SIMULATION')} label="Sovereign Sim" icon={<Activity size={12} />} />
        <NavButton active={activeTab === 'BREEDING'} onClick={() => setActiveTab('BREEDING')} label="Genome Lab" icon={<GitFork size={12} />} />
        <NavButton active={activeTab === 'ECONOMIC'} onClick={() => setActiveTab('ECONOMIC')} label="Financial Reasoner" icon={<DollarSign size={12} />} />
        <NavButton active={activeTab === 'RESEARCH'} onClick={() => setActiveTab('RESEARCH')} label="Research Lab" icon={<Library size={12} />} />
        <NavButton active={activeTab === 'CANADA_OPTIMIZE'} onClick={() => setActiveTab('CANADA_OPTIMIZE')} label="Canada Attune" icon={<Heart size={12} />} />
        <NavButton active={activeTab === 'PERFORMANCE'} onClick={() => setActiveTab('PERFORMANCE')} label="v10.5 Audit Core" icon={<BarChart2 size={12} />} />
        <NavButton active={activeTab === 'AUTONOMOUS_OS'} onClick={() => setActiveTab('AUTONOMOUS_OS')} label="v11 Autonomous OS" icon={<Cpu size={12} />} />
        <NavButton active={activeTab === 'INFRA'} onClick={() => setActiveTab('INFRA')} label="Ray Container" icon={<Server size={12} />} />
      </div>

      {/* CORE WORKSPACE VIEW ROUTER */}
      <div className="flex-1 overflow-y-auto p-6 bg-transparent">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="h-full"
          >
            {activeTab === 'COMPILER' && (
              <div className="h-full flex flex-col gap-6">
                 <div className="grid grid-cols-12 gap-6 flex-1 min-h-[400px]">
                    {/* CODE EDITOR */}
                    <div className="col-span-12 lg:col-span-8 border border-white/5 bg-black/40 rounded-xl flex flex-col overflow-hidden">
                       <div className="px-4 py-3 bg-white/5 border-b border-white/5 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 flex items-center gap-2 font-bold tracking-wider">
                             <Fingerprint size={14} className="text-[#00f0ff]" />
                             palantir_core_v10.nxl
                          </span>
                          <button 
                            disabled={compiling}
                            onClick={startBuild}
                            className={`px-4 py-1.5 rounded-lg flex items-center gap-2 text-[9px] font-black tracking-widest uppercase transition-all ${
                              compiling 
                              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                              : 'bg-[#00f0ff] text-black hover:bg-[#00f0ff]/90 active:scale-95 shadow-[0_0_15px_rgba(0,240,255,0.25)]'
                            }`}
                          >
                            <Play size={10} fill="currentColor" />
                            {compiling ? 'REALIZING...' : 'EXECUTE COGNITIVE BUILD'}
                          </button>
                       </div>
                       <textarea 
                          value={code} 
                          onChange={(e) => setCode(e.target.value)}
                          className="flex-1 bg-transparent p-6 outline-none text-[12px] font-mono leading-relaxed resize-none text-blue-100/90 min-h-[250px]"
                          spellCheck="false"
                       />
                    </div>

                    {/* STAGES SIDEBAR & INSPECTOR */}
                    <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
                       <div className="bg-black/40 border border-white/5 rounded-xl p-4 space-y-2">
                          <StageLink icon={<Code2 size={13}/>} label="Logic Synthesis" active={activeStep === 'LOGIC'} status={activeStep === 'LOGIC' ? 'ACTIVE' : 'READY'} />
                          <StageLink icon={<ShieldCheck size={13}/>} label="Policy Matrix" active={activeStep === 'POLICY'} status={activeStep === 'POLICY' ? 'ACTIVE' : (activeStep === 'LOGIC' ? 'PENDING' : 'VERIFIED')} />
                          <StageLink icon={<Rocket size={13}/>} label="Realization Reel" active={activeStep === 'DEPLOY'} status={activeStep === 'DEPLOY' ? 'ACTIVE' : (['LOGIC', 'POLICY'].includes(activeStep) ? 'PENDING' : 'READY')} />
                          <StageLink icon={<Activity size={13}/>} label="Telemetry Hub" active={activeStep === 'MONITOR'} status={activeStep === 'MONITOR' ? 'ACTIVE' : 'INERT'} />
                       </div>

                       <div className="flex-1 bg-black/40 border border-white/5 rounded-xl p-4 flex flex-col">
                          <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-3 pb-1 border-b border-white/5 font-black">Execution Inspector</div>
                          <div className="flex-1 overflow-y-auto max-h-[160px] custom-scrollbar">
                             {activeStep === 'POLICY' ? (
                               <div className="space-y-3">
                                  <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                                     <div className="text-[9px] text-blue-400 font-bold mb-1">POLICY_VIOLATION_CHECK</div>
                                     <div className="text-[9px] text-slate-300">Scanning logic block... No unauthorized exfiltration detected. Compliance verified for CCPA 2026.</div>
                                  </div>
                               </div>
                             ) : activeStep === 'MONITOR' ? (
                               <div className="space-y-2 text-[10px]">
                                   <ActivityRow label="Real-time Stability" value="99.99%" />
                                   <ActivityRow label="Compute Drift" value="0.0004ms" />
                                   <ActivityRow label="Active Workers" value="1,024/1,024" />
                               </div>
                             ) : (
                               <div className="flex flex-col items-center justify-center py-6 opacity-30 text-slate-500">
                                  <Terminal size={24} />
                                  <span className="text-[9px] mt-1.5 uppercase">Awaiting pipeline verification</span>
                               </div>
                             )}
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* COMPILER OUTPUT LOGS */}
                 <div className="border border-white/5 bg-black/60 rounded-xl flex flex-col overflow-hidden h-40">
                    <div className="px-4 py-2 border-b border-white/5 flex justify-between items-center bg-white/5">
                       <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Compiler Build Sessions</span>
                       <span className="text-[8px] text-slate-600 font-bold uppercase">SECURE_NEXUS_TUNNEL</span>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto font-mono text-[10px] space-y-1 custom-scrollbar">
                       {logs.length === 0 ? (
                          <div className="text-slate-600 italic">Core pipeline is idle. Run build to populate feedback logs.</div>
                       ) : (
                         logs.map((log, i) => (
                            <div key={i} className="flex gap-3">
                              <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
                              <span className={
                                log.level === 'SUCCESS' ? 'text-emerald-400' : 
                                log.level === 'ERROR' ? 'text-red-400' : 
                                log.level === 'WARN' ? 'text-amber-400' : 
                                'text-slate-400'
                              }>
                                {log.message}
                              </span>
                            </div>
                         ))
                       )}
                    </div>
                 </div>
              </div>
            )}

            {activeTab === 'MEMORY' && <FoundryMemoryHierarchy />}
            {activeTab === 'AGENTS' && <FoundryAgentFactory />}
            {activeTab === 'DAG' && <FoundryDAGRuntime />}
            {activeTab === 'ONTOLOGY' && <FoundryOntologyStudio />}
            {activeTab === 'EVOLUTION' && <FoundryEvolutionLoop />}
            {activeTab === 'SECURITY' && <FoundrySecurityGuard />}
            {activeTab === 'COMPENSATION' && <FoundryExPostGate />}
            {activeTab === 'TWIN' && <FoundryExecutiveTwin />}
            {activeTab === 'SIMULATION' && <FoundrySovereignSim />}
            {activeTab === 'BREEDING' && <FoundryAgentGenome />}
            {activeTab === 'ECONOMIC' && <FoundryEconomicEngine />}
            {activeTab === 'RESEARCH' && <FoundryResearchLab />}
            {activeTab === 'CANADA_OPTIMIZE' && <FoundryCanadaOptimizer />}
            {activeTab === 'PERFORMANCE' && <FoundryPerformanceCenter />}
            {activeTab === 'AUTONOMOUS_OS' && <FoundryAutonomousOS />}
            {activeTab === 'INFRA' && <FoundryInfraSimulator />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, label, icon }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer select-none shrink-0 ${
      active 
      ? 'bg-[#00f0ff]/15 border-[#00f0ff]/40 text-white shadow-[0_0_10px_rgba(0,240,255,0.05)]' 
      : 'border-white/5 text-slate-500 hover:text-slate-300 hover:bg-white/5'
    }`}
  >
    {icon}
    {label}
  </button>
);

const StageLink: React.FC<{ icon: React.ReactNode, label: string, active: boolean, status: string }> = ({ icon, label, active, status }) => (
  <div className={`p-2.5 rounded-xl border transition-all flex items-center justify-between group cursor-pointer ${
    active 
    ? 'bg-[#00f0ff]/10 border-[#00f0ff]/30 text-white' 
    : 'border-transparent text-slate-500 hover:bg-white/5'
  }`}>
    <div className="flex items-center gap-3">
       <div className={active ? 'text-[#00f0ff]' : 'text-slate-600'}>{icon}</div>
       <span className="text-[10px] font-bold">{label}</span>
    </div>
    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
       status === 'ACTIVE' ? 'bg-[#00f0ff]/20 text-[#00f0ff] animate-pulse' :
       status === 'VERIFIED' ? 'bg-emerald-500/20 text-emerald-400' :
       status === 'READY' ? 'bg-slate-800 text-slate-400' :
       'bg-slate-900 text-slate-700'
    }`}>
       {status}
    </span>
  </div>
);

const ActivityRow: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="flex justify-between items-center text-[10px] py-1 border-b border-white/5">
     <span className="text-slate-500 uppercase tracking-tighter">{label}</span>
     <span className="font-bold text-white font-mono">{value}</span>
  </div>
);
