import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, Terminal, Shield, Cpu, ExternalLink, Zap, 
  HelpCircle, Compass, Database, Play, AlertOctagon, CheckCircle2 
} from "lucide-react";

// Arch configuration documentation database for Nexus SIOS
const DOCUMENTATION_ITEMS = [
  { title: "Kafka Universal Event Stream", desc: "Coordinates all input channels into event streams with zero latency.", layer: "L1 Data Fabric" },
  { title: "Neo4j living Knowledge Graph", desc: "Constructs semantic associations between users, entities, and actions.", layer: "L2 Knowledge Fabric" },
  { title: "Causal Intelligence Engine", desc: "Executes causal relationship inferences and cause-and-effect learning loops.", layer: "L3 Causal Engine" },
  { title: "Mission Compiler", desc: "Compiles high-level user directives into solvable execution task graphs.", layer: "L4 Mission Compiler" },
  { title: "Specialized Swarms Integration", desc: "Orchestrates specialized agents (CEO, CTO, Dev, DevOps) on subtasks.", layer: "L5 Specialized Swarms" },
  { title: "GDPR Article 89.2 Policy & Guardrails", desc: "Performs real-time ex-post CCPA / GDPR safety policy compliance.", layer: "L6 Policies & Regulations" },
  { title: "Proof Capital Reserve Engine", desc: "Validates proof of computational stake and resource commitment metrics.", layer: "L7 Proof Capital" },
  { title: "Omega Kernel Scheduler", desc: "Drives event sourcing, distributed state alignment, and task orchestration.", layer: "L0 Omega Kernel" },
];

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (ws: 'overview' | 'neural' | 'telemetry' | 'tactical' | 'anomaly' | 'catastrophe') => void;
}

export default function CommandPalette({ isOpen, onClose, onNavigate }: CommandPaletteProps) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'all' | 'subsystems' | 'docs' | 'agents'>('all');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Focus input when palette opens
  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setFeedbackMsg(null);
      // Let animation finish before focusing
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Handle outside click & Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const subsystems = [
    { id: 'overview', name: 'Vue d\'Ensemble', desc: 'Global dynamic system status map & central nodes', icon: Compass },
    { id: 'neural', name: 'Réseau Neurologique', desc: 'Interactive L3 Causal brain & node execution matrix', icon: Cpu },
    { id: 'telemetry', name: 'Analyses & Métriques', desc: 'L7 agent success rates & historical latencies charts', icon: Database },
    { id: 'tactical', name: 'Sentinelle Humanitaire', desc: 'Tsunami, power lines, physical employee dispatch planning', icon: Shield },
    { id: 'anomaly', name: 'Détecteur d\'Anomalies', desc: 'Global sensor drifts & ex-post security log leaks', icon: AlertOctagon },
    { id: 'catastrophe', name: 'Simulateur Cataclysmes', desc: 'Disaster event sandboxes & crisis survivability indices', icon: Play },
  ];

  const agents = [
    { name: "CEO Agent", role: "Strategic vision and absolute executive priority coordination" },
    { name: "CTO Agent", role: "Software compilation pipeline audits and system builds" },
    { name: "Architect Agent", role: "Core Knowledge Fabric and GraphRAG integrity validation" },
    { name: "Research Agent", role: "Causal inference models and CCPA policy adherence review" },
    { name: "Dev Agent", role: "Incremental automated logic rewriting and Vitest fixes" },
    { name: "Security Agent", role: "Sovereign firewall monitoring and telemetry audit" },
    { name: "Agent Factory", role: "Dynamically spins up 1000+ specialized transient sizers" },
  ];

  // Helper trigger workflow callback
  const triggerAgentWorkflow = (agentName: string) => {
    setFeedbackMsg(`Workflow successfully initialized: [${agentName.toUpperCase()} ACTUATION RUNNING]`);
    setTimeout(() => {
      setFeedbackMsg(null);
    }, 4500);
  };

  // Filter items based on activeCategory representation and searching string
  const filteredSubsystems = subsystems.filter(sub => 
    sub.name.toLowerCase().includes(search.toLowerCase()) || 
    sub.desc.toLowerCase().includes(search.toLowerCase())
  );

  const filteredDocs = DOCUMENTATION_ITEMS.filter(doc => 
    doc.title.toLowerCase().includes(search.toLowerCase()) || 
    doc.desc.toLowerCase().includes(search.toLowerCase()) ||
    doc.layer.toLowerCase().includes(search.toLowerCase())
  );

  const filteredAgents = agents.filter(agent => 
    agent.name.toLowerCase().includes(search.toLowerCase()) || 
    agent.role.toLowerCase().includes(search.toLowerCase())
  );

  // Grouped results list
  const results: any[] = [];

  if (activeCategory === 'all' || activeCategory === 'subsystems') {
    filteredSubsystems.forEach(sub => results.push({ type: 'subsystem', item: sub }));
  }
  if (activeCategory === 'all' || activeCategory === 'docs') {
    filteredDocs.forEach(doc => results.push({ type: 'doc', item: doc }));
  }
  if (activeCategory === 'all' || activeCategory === 'agents') {
    filteredAgents.forEach(agent => results.push({ type: 'agent', item: agent }));
  }

  // Handle keyboard selecting index
  useEffect(() => {
    if (results.length > 0 && selectedIndex >= results.length) {
      setSelectedIndex(0);
    }
  }, [results, selectedIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % Math.max(1, results.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + results.length) % Math.max(1, results.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[selectedIndex]) {
        executeCommand(results[selectedIndex]);
      }
    }
  };

  const executeCommand = (command: any) => {
    if (command.type === 'subsystem') {
      onNavigate(command.item.id);
      onClose();
    } else if (command.type === 'doc') {
      setFeedbackMsg(`Consulting schema details: "${command.item.title}" (${command.item.layer}) is compiled nominal.`);
      setTimeout(() => setFeedbackMsg(null), 3000);
    } else if (command.type === 'agent') {
      triggerAgentWorkflow(command.item.name);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-start justify-center pt-[10vh] px-4">
      {/* Background Dimmed Blur Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#02050c]/85 backdrop-blur-md" 
      />

      {/* Main Command Box Dialog */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        transition={{ type: "spring", duration: 0.35 }}
        className="w-full max-w-2xl bg-[#030814]/95 border border-[#00f0ff]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.15)] flex flex-col max-h-[60vh] relative z-10"
        onKeyDown={handleKeyDown}
      >
        {/* Search header container */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/5 bg-white/[0.01]">
          <Search className="text-[#00f0ff] animate-pulse shrink-0" size={18} />
          <input 
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Rechercher subsystems, documentation, ou déclencher des workflows agents..."
            className="flex-1 bg-transparent border-0 outline-none placeholder:text-gray-500 font-mono text-[11px] text-white"
          />
          <span className="text-[8px] font-black tracking-widest text-[#00f0ff]/75 bg-indigo-500/10 px-2 py-0.5 border border-[#00f0ff]/20 rounded font-mono uppercase shrink-0">
            NEXUS SIOS COMMAND
          </span>
        </div>

        {/* Category Toggles Strip */}
        <div className="flex gap-1.5 px-5 py-2.5 border-b border-white/5 bg-black/40 text-[9px] font-mono">
          {(['all', 'subsystems', 'docs', 'agents'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(0);
              }}
              className={`px-3 py-1 rounded-full border uppercase transition-all ${
                activeCategory === cat 
                  ? 'border-[#00f0ff]/40 bg-[#00f0ff]/10 text-[#00f0ff] font-bold'
                  : 'border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat === 'all' ? 'Tout afficher' : cat === 'subsystems' ? 'Subsystems' : cat === 'docs' ? 'Doc Architectures' : 'Swarms Agents'}
            </button>
          ))}
        </div>

        {/* Feedback actuate notice widget */}
        <AnimatePresence>
          {feedbackMsg && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-5 py-2.5 bg-emerald-500/15 border-b border-emerald-500/25 flex items-center gap-2.5 text-emerald-400 text-[10px] font-mono"
            >
              <CheckCircle2 size={13} className="shrink-0 animate-bounce" />
              <span className="font-extrabold tracking-tight">{feedbackMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic scrollable results list */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-1.5 bg-black/20"
        >
          {results.length === 0 ? (
            <div className="p-8 text-center text-gray-500 font-mono text-[10px] space-y-1">
              <div>Aucun résultat pour "{search}"</div>
              <div className="text-[8px] text-gray-600">Assurez-vous de l'orthographe ou changez de catégorie filtrée</div>
            </div>
          ) : (
            results.map((res, index) => {
              const active = index === selectedIndex;
              let subtitle = "";
              let title = "";
              let tag = "";
              let tagColor = "";
              let Icon = Terminal;

              if (res.type === 'subsystem') {
                title = res.item.name;
                subtitle = res.item.desc;
                tag = "NAVIGATION";
                tagColor = "bg-sky-500/10 text-sky-400 border-sky-500/20";
                Icon = res.item.icon;
              } else if (res.type === 'doc') {
                title = res.item.title;
                subtitle = res.item.desc;
                tag = res.item.layer;
                tagColor = "bg-purple-500/10 text-purple-400 border-purple-500/20";
                Icon = HelpCircle;
              } else if (res.type === 'agent') {
                title = res.item.name;
                subtitle = res.item.role;
                tag = "ACTUATE AGENT";
                tagColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
                Icon = Zap;
              }

              return (
                <div
                  key={`${res.type}-${index}`}
                  onClick={() => executeCommand(res)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 font-mono ${
                    active 
                      ? 'bg-[#00f0ff]/10 border-[#00f0ff]/50 shadow-md' 
                      : 'bg-white/[0.01] border-white/5 hover:bg-white/[0.03] hover:border-white/10'
                  }`}
                >
                  <div className="flex gap-3 items-center min-w-0">
                    <div className={`p-2 rounded-xl shrink-0 ${active ? 'bg-[#00f0ff]/15 text-[#00f0ff]' : 'bg-white/5 text-gray-400'}`}>
                      <Icon size={14} className={active ? 'animate-pulse' : ''} />
                    </div>
                    <div className="min-w-0 text-left">
                      <div className={`text-[10px] font-bold truncate ${active ? 'text-white' : 'text-gray-200'}`}>
                        {title}
                      </div>
                      <div className="text-[8.5px] text-gray-500 truncate mt-0.5 max-w-[420px]">
                        {subtitle}
                      </div>
                    </div>
                  </div>

                  <span className={`text-[7px] font-black px-2 py-0.5 rounded border uppercase shrink-0 tracking-widest ${tagColor}`}>
                    {tag}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Solid interactive keyboard guide footer */}
        <div className="px-5 py-2.5 border-t border-white/5 bg-black/80 flex justify-between items-center text-[8px] font-mono font-bold text-gray-500 tracking-wider">
          <div className="flex gap-4">
            <span>↑↓ pour sélectionner</span>
            <span>↵ pour exécuter</span>
            <span>ESC pour fermer</span>
          </div>
          <span className="text-[#00f0ff]/70 text-[7.5px] animate-pulse">SIOS SECURE COUCHE-L7 CONTAINER</span>
        </div>
      </motion.div>
    </div>
  );
}
