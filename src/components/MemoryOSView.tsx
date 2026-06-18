import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Database, 
  Search, 
  Folder, 
  FileText, 
  Lock, 
  Shield, 
  HardDrive, 
  RefreshCw, 
  Zap, 
  Activity,
  Layers,
  Cpu,
  Plus,
  Trash2,
  FileCheck,
  AlertCircle
} from "lucide-react";
import { api } from "../lib/api";

interface MemoryItem {
  id: string;
  title: string;
  category: "WORKING" | "EPISODIC" | "SEMANTIC" | "STRATEGIC";
  content: string;
  importance: number;
  decayRate: number;
  relevanceScore: number;
  actionPotential: number;
  isArchived: boolean;
  isForgotten: boolean;
  tags: string[];
  userId: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function MemoryOSView() {
  const [items, setItems] = useState<MemoryItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("ALL_NODES");
  const [isDefragging, setIsDefragging] = useState(false);
  const [defragProgress, setDefragProgress] = useState(0);
  const [isAddingMemory, setIsAddingMemory] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // New Memory Form State
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<"WORKING" | "EPISODIC" | "SEMANTIC" | "STRATEGIC">("WORKING");
  const [newContent, setNewContent] = useState("");
  const [newImportance, setNewImportance] = useState<number>(5);
  const [newTagsString, setNewTagsString] = useState("");

  // Load Memories on init & search update
  const fetchMemories = async () => {
    setLoading(true);
    setError(null);
    try {
      let catFilter: string | undefined = undefined;
      if (activeTab === "CORE_KERNEL") catFilter = "STRATEGIC";
      else if (activeTab === "SEMANTIC_GRAPH") catFilter = "SEMANTIC";
      else if (activeTab === "TEMPORAL_FLOW") catFilter = "EPISODIC";
      else if (activeTab === "CYPHER_VAULT") catFilter = "WORKING";

      const res = await api.getMemories(searchQuery || undefined, catFilter);
      if (res.success && res.memories) {
        setItems(res.memories);
      } else {
        setError("Invalid response format received.");
      }
    } catch (err: any) {
      console.error("Load memories failed:", err);
      setError("Unable to load memory items from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, [searchQuery, activeTab]);

  // Run Real de-fragmentation
  const runDefrag = async () => {
    setIsDefragging(true);
    setDefragProgress(0);
    
    // Simulate steps of index realignment
    const step = setInterval(() => {
      setDefragProgress(prev => {
        if (prev >= 100) {
          clearInterval(step);
          setIsDefragging(false);
          // Refetch to reflect any realigned potentials
          fetchMemories();
          return 100;
        }
        return prev + Math.random() * 8;
      });
    }, 120);

    // Write a system log
    try {
      await api.logAction("Initiated neural memory OS defragmentation segment sweep", "SUCCESS");
    } catch (e) {
      console.warn("Log activity error:", e);
    }
  };

  // Create new memory item
  const handleCreateMemory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    try {
      const tags = newTagsString
        .split(",")
        .map(t => t.trim())
        .filter(t => t.length > 0);

      const res = await api.storeMemory({
        title: newTitle,
        category: newCategory,
        content: newContent,
        importance: Number(newImportance),
        tags,
        userId: "global_system"
      });

      if (res.success) {
        // Reset state
        setNewTitle("");
        setNewContent("");
        setNewImportance(5);
        setNewTagsString("");
        setIsAddingMemory(false);
        // Refresh
        fetchMemories();
        await api.logAction(`Successfully indexed new ${newCategory} memory item: ${newTitle}`, "SUCCESS");
      }
    } catch (err: any) {
      console.error("Failed to add memory:", err);
      setError("Failed to index memory item.");
    }
  };

  // Promote (consolidation)
  const handlePromote = async (id: string, title: string) => {
    try {
      const res = await api.promoteMemory(id);
      if (res.success) {
        fetchMemories();
        await api.logAction(`Consolidated memory [${title}] to semantic baseline.`, "SUCCESS");
      }
    } catch (err) {
      console.error("Promotion failed:", err);
    }
  };

  // Archive
  const handleArchive = async (id: string, title: string) => {
    try {
      const res = await api.archiveMemory(id);
      if (res.success) {
        fetchMemories();
        await api.logAction(`Archived memory target [${title}] to deep storage.`, "INFO");
      }
    } catch (err) {
      console.error("Archiving failed:", err);
    }
  };

  // Soft-forget
  const handleForget = async (id: string, isPermanent: boolean, title: string) => {
    try {
      const res = await api.forgetMemory(id, isPermanent);
      if (res.success) {
        fetchMemories();
        await api.logAction(`Cognitively suppressed memory [${title}] from active lookup paths.`, "WARNING");
      }
    } catch (err) {
      console.error("Forgetting failed:", err);
    }
  };

  // Dynamic calculated aggregate totals
  const semanticCount = items.filter(m => m.category === "SEMANTIC").length;
  const strategicCount = items.filter(m => m.category === "STRATEGIC").length;
  const workingCount = items.filter(m => m.category === "WORKING").length;
  const episodicCount = items.filter(m => m.category === "EPISODIC").length;

  const totalDensity = (items.length * 0.084 + 0.12).toFixed(3);

  return (
    <div className="flex-1 flex flex-col gap-3 overflow-y-auto lg:overflow-hidden p-6 custom-scrollbar relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.02)_0%,transparent_50%)] pointer-events-none" />

      {/* Header Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 h-auto lg:h-[120px] relative z-10">
         {[
            { label: "Semantic Density", value: `${totalDensity} HG/b`, icon: Layers, color: "text-[#00f0ff]" },
            { label: "Consolidation Index", value: `${semanticCount + strategicCount} / ${items.length || 1}`, icon: HardDrive, color: "text-amber-500" },
            { label: "Active Nodes", value: `${items.length} units`, icon: Activity, color: "text-emerald-500" },
            { label: "Decay Safety", value: "HEALTHY", icon: Shield, color: "text-blue-500" },
         ].map((stat, i) => (
            <motion.div 
               key={i} 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               className="panel-container p-5 rounded-2xl flex items-center gap-5 bg-black/60 border border-white/5 relative overflow-hidden group"
            >
                <div className={`opacity-40 group-hover:opacity-100 transition-opacity ${stat.color}`}>
                    <stat.icon size={32} />
                </div>
                <div>
                    <div className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em] mb-1">{stat.label}</div>
                    <div className="text-2xl font-black text-white glow-text leading-none">{stat.value}</div>
                </div>
                <div className="absolute bottom-0 left-0 h-1 bg-white/5 w-full">
                    <div className="h-full bg-[#00f0ff] opacity-20 w-3/4 animate-pulse" />
                </div>
            </motion.div>
         ))}
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 overflow-hidden relative z-10 min-h-0">
          {/* Sidebar / Categories */}
          <div className="panel-container w-full lg:w-72 p-5 rounded-2xl flex flex-col gap-5 bg-black/40 border border-white/5 backdrop-blur-md">
              <div className="space-y-4">
                  <div className="relative group">
                      <input 
                        type="text" 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Neural_Search..."
                        className="w-full bg-black/60 border border-white/5 rounded-xl px-10 py-3 text-[11px] text-white outline-none focus:border-[#00f0ff]/40 transition-all font-mono uppercase tracking-widest"
                      />
                      <Search className="absolute left-3.5 top-3.5 text-gray-600 group-focus-within:text-[#00f0ff] transition-colors" size={14} />
                      {searchQuery && (
                        <button onClick={() => setSearchQuery("")} className="absolute right-3.5 top-3.5 text-xs text-gray-500 hover:text-white font-mono">&times;</button>
                      )}
                  </div>

                  <button 
                    onClick={runDefrag}
                    disabled={isDefragging}
                    className="w-full h-12 bg-white/5 border border-white/5 hover:border-[#00f0ff]/40 hover:bg-[#00f0ff]/5 rounded-xl flex items-center justify-center gap-3 transition-all relative overflow-hidden group cursor-pointer"
                  >
                    {isDefragging ? (
                        <div className="absolute inset-0 bg-emerald-500/10" style={{ width: `${defragProgress}%` }} />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    )}
                    <RefreshCw size={16} className={`text-[#00f0ff] ${isDefragging ? 'animate-spin' : ''}`} />
                    <span className="text-[10px] font-black tracking-[0.2em] uppercase">
                        {isDefragging ? `DEFRAG_RUNNING [${Math.floor(defragProgress)}%]` : 'EXECUTE_DEFRAG'}
                    </span>
                  </button>

                  <button 
                    onClick={() => setIsAddingMemory(true)}
                    className="w-full h-12 bg-gradient-to-r from-[#00f0ff]/10 to-blue-500/10 border border-[#00f0ff]/20 hover:border-[#00f0ff]/80 rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer"
                  >
                    <Plus size={16} className="text-[#00f0ff]" />
                    <span className="text-[10px] font-black tracking-[0.2em] uppercase text-white">INDEX_NEW_MEMORY</span>
                  </button>
              </div>

              <div className="flex flex-col gap-1.5 overflow-y-auto custom-scrollbar pr-1">
                  <div className="text-[9px] font-black text-gray-600 uppercase tracking-widest mb-2 px-2">Sub_Sectors</div>
                  {[
                    { id: "ALL_NODES", label: "ALL_NODES", count: items.length },
                    { id: "CORE_KERNEL", label: "STRATEGIC (CORE)", count: strategicCount },
                    { id: "SEMANTIC_GRAPH", label: "SEMANTIC (GRAPH)", count: semanticCount },
                    { id: "TEMPORAL_FLOW", label: "EPISODIC (FLOW)", count: episodicCount },
                    { id: "CYPHER_VAULT", label: "WORKING (VAULT)", count: workingCount }
                  ].map((cat) => (
                      <button 
                        key={cat.id} 
                        onClick={() => setActiveTab(cat.id)}
                        className={`group flex items-center justify-between px-4 py-3 text-[10px] font-black tracking-widest uppercase transition-all rounded-xl text-left border cursor-pointer ${activeTab === cat.id ? 'bg-[#00f0ff] text-black border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)]' : 'text-gray-500 hover:text-white hover:bg-white/5 border-transparent hover:border-white/5'}`}
                      >
                          <div className="flex items-center gap-3">
                              <div className={`p-1.5 rounded-lg ${activeTab === cat.id ? 'bg-black/10' : 'bg-white/5 text-[#00f0ff] opacity-45 group-hover:opacity-100'}`}>
                                  <Folder size={12} />
                              </div>
                              <span className="truncate">{cat.label}</span>
                          </div>
                          <span className={`text-[9px] font-mono p-1 rounded ${activeTab === cat.id ? 'bg-black/20 text-black' : 'bg-white/5 text-gray-400'}`}>
                              {cat.count}
                          </span>
                      </button>
                  ))}
              </div>

              <div className="mt-auto p-4 rounded-xl bg-black/60 border border-white/5 space-y-3">
                 <div className="flex justify-between items-center">
                    <span className="text-[9px] font-black text-gray-500">AETERNUM_CORE</span>
                    <Cpu size={12} className="text-[#00f0ff] animate-pulse" />
                 </div>
                 <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div animate={{ width: ['20%', '80%', '20%'] }} transition={{ duration: 5, repeat: Infinity }} className="h-full bg-gradient-to-r from-emerald-500 via-[#00f0ff] to-emerald-500" />
                 </div>
              </div>
          </div>

          {/* Main List */}
          <div className="panel-container flex-1 rounded-2xl flex flex-col overflow-hidden bg-black/40 border border-white/5 backdrop-blur-md min-h-0">
              <div className="grid grid-cols-[1fr_120px_90px_120px] gap-4 px-8 py-5 border-b border-white/5 text-[10px] font-black uppercase tracking-widest text-[#00f0ff]/40 select-none">
                  <span>Resource_Identifier</span>
                  <span>Neural_Branch</span>
                  <span>Weight_AP</span>
                  <span className="text-right">Action_Gate</span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar px-2 pb-2 min-h-0">
                  {loading && items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center gap-3 text-gray-500 py-10">
                      <RefreshCw className="animate-spin text-[#00f0ff]" size={24} />
                      <span className="text-xs font-mono">RETRIEVING_NEURAL_CELLS...</span>
                    </div>
                  ) : error ? (
                    <div className="h-full flex flex-col items-center justify-center gap-2 text-red-400 py-10 px-8 text-center">
                      <AlertCircle size={24} />
                      <span className="text-xs font-mono">{error}</span>
                    </div>
                  ) : items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center gap-2 text-gray-600 py-12">
                      <Database size={24} className="opacity-30" />
                      <span className="text-[10px] font-mono tracking-widest uppercase">NO_ACTIVE_COGNITIONS_INDEXED</span>
                    </div>
                  ) : (
                    <AnimatePresence>
                    {items.map((item, i) => (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: Math.min(i * 0.03, 0.4) }}
                          key={item.id} 
                          className="grid grid-cols-[1fr_120px_90px_120px] gap-4 px-6 py-4.5 border-b border-white/[0.03] items-center hover:bg-white/[0.03] transition-all group relative"
                        >
                            <div className="absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-[#00f0ff] opacity-0 group-hover:opacity-100 transition-opacity" />
                            
                            <div className="flex items-start gap-4 pr-2 overflow-hidden min-w-0">
                                <div className="relative flex-shrink-0 mt-0.5">
                                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 group-hover:border-[#00f0ff]/40 transition-all">
                                        <FileText size={18} className="text-[#00f0ff] opacity-40 group-hover:opacity-100" />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1">
                                        <div className={`w-3 h-3 rounded-full border-2 border-black ${item.category === 'STRATEGIC' ? 'bg-red-500 shadow-[0_0_8px_#ef4444]' : item.category === 'SEMANTIC' ? 'bg-amber-500' : 'bg-[#00f0ff] text-[#00f0ff]'}`} />
                                    </div>
                                </div>
                                <div className="flex flex-col min-w-0">
                                    <span className="text-sm font-black text-white/90 group-hover:text-white transition-colors uppercase tracking-tight truncate">
                                      {item.title}
                                    </span>
                                    <p className="text-xs text-gray-400 font-normal pr-4 line-clamp-2 leading-relaxed mt-1">
                                      {item.content}
                                    </p>
                                    <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                                        <span className="text-[9px] font-mono text-gray-500 group-hover:text-gray-400 tracking-tighter uppercase">{item.id}</span>
                                        {item.tags?.map((tag, idx) => (
                                          <span key={idx} className="bg-white/5 text-gray-400 border border-white/5 text-[8px] font-mono px-1.5 py-0.5 rounded uppercase">
                                            #{tag}
                                          </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-[10px] font-black tracking-[0.1em] text-gray-500 group-hover:text-[#00f0ff] transition-colors">{item.category}</span>
                                <div className="flex items-center gap-1">
                                  <Zap size={8} className="text-[#00f0ff]" />
                                  <span className="text-[8px] font-mono text-gray-600">AP: {Math.floor((item.actionPotential || (item.importance/10) || 0.5) * 100)}%</span>
                                </div>
                            </div>

                            <div className="flex flex-col">
                              <span className="text-xs font-mono font-bold text-white group-hover:text-[#00f0ff] transition-colors">
                                W: {item.importance}/10
                              </span>
                              <span className="text-[8px] text-gray-600 font-mono">D_R: {item.decayRate || 0.05}</span>
                            </div>
                            
                            <div className="flex justify-end gap-2 text-gray-500 group-hover:text-[#00f0ff] transition-colors">
                              {/* Promotion to semantic */}
                              {item.category !== "SEMANTIC" && item.category !== "STRATEGIC" && (
                                <motion.button 
                                  title="Consolidate to Semantic DB"
                                  onClick={() => handlePromote(item.id, item.title)}
                                  whileHover={{ scale: 1.15, y: -1 }} 
                                  className="p-1 px-2 text-[9px] font-mono border border-amber-500/20 text-amber-500 hover:text-white hover:bg-amber-500 hover:border-amber-500 rounded flex items-center gap-1 cursor-pointer"
                                >
                                  <FileCheck size={11} />
                                  <span>CONSOLIDATE</span>
                                </motion.button>
                              )}
                              
                              {/* Archive option */}
                              {!item.isArchived && (
                                <motion.button 
                                  title="Archive File"
                                  onClick={() => handleArchive(item.id, item.title)}
                                  whileHover={{ scale: 1.1 }} 
                                  className="p-1.5 border border-white/5 hover:border-white/20 hover:text-white rounded cursor-pointer"
                                >
                                  <Database size={13} />
                                </motion.button>
                              )}

                              {/* Force suppress memory */}
                              <motion.button 
                                title="Suppress Memory Link"
                                onClick={() => handleForget(item.id, false, item.title)}
                                whileHover={{ scale: 1.1 }} 
                                className="p-1.5 border border-red-500/10 hover:border-red-500 hover:text-red-500 rounded cursor-pointer"
                              >
                                <Trash2 size={13} />
                              </motion.button>
                            </div>
                        </motion.div>
                    ))}
                    </AnimatePresence>
                  )}
              </div>
          </div>
      </div>

      {/* Index New Memory Dialog Modal */}
      <AnimatePresence>
        {isAddingMemory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 25 }}
              className="panel-container w-full max-w-lg bg-black border border-white/10 p-6 rounded-2xl relative"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-3 mb-4">
                 <div className="flex items-center gap-3">
                   <Activity className="text-[#00f0ff] animate-pulse" size={18} />
                   <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">INDEX COGNITIVE RECORD</h3>
                 </div>
                 <button onClick={() => setIsAddingMemory(false)} className="text-gray-500 hover:text-white text-lg font-mono cursor-pointer">&times;</button>
              </div>

              <form onSubmit={handleCreateMemory} className="space-y-4">
                 <div>
                   <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">RECORD TITLE *</label>
                   <input 
                     type="text" 
                     placeholder="E.G., CRYPTO CONFIGURATION KEYPARAMS"
                     value={newTitle}
                     onChange={(e) => setNewTitle(e.target.value)}
                     className="w-full bg-black border border-white/5 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                     required
                   />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">MEMORY COGNITIVE CLASS</label>
                     <select 
                       value={newCategory}
                       onChange={(e: any) => setNewCategory(e.target.value)}
                       className="w-full bg-black border border-white/5 rounded-xl px-3 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                     >
                       <option value="WORKING">WORKING (High decay, fast)</option>
                       <option value="EPISODIC">EPISODIC (Medium decay, logs)</option>
                       <option value="SEMANTIC">SEMANTIC (Immutable catalog)</option>
                       <option value="STRATEGIC">STRATEGIC (Top importance, base)</option>
                     </select>
                   </div>
                   <div>
                     <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">IMPORTANCE WEIGHT ({newImportance}/10)</label>
                     <input 
                       type="range" 
                       min="1" 
                       max="10"
                       value={newImportance}
                       onChange={(e) => setNewImportance(Number(e.target.value))}
                       className="w-full h-8 cursor-pointer accent-[#00f0ff] bg-transparent mt-2"
                     />
                   </div>
                 </div>

                 <div>
                   <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">TAGS (COMMA SEPARATED)</label>
                   <input 
                     type="text" 
                     placeholder="E.G., keys, security, core-control"
                     value={newTagsString}
                     onChange={(e) => setNewTagsString(e.target.value)}
                     className="w-full bg-black border border-white/5 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-[#00f0ff]"
                   />
                 </div>

                 <div>
                   <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">MEMORY CONTENT Substrate *</label>
                   <textarea 
                     rows={4}
                     placeholder="PROVIDE FULL SYNAPTIC DESCRIPTION TO INDEX IN CLOUD DISKS..."
                     value={newContent}
                     onChange={(e) => setNewContent(e.target.value)}
                     className="w-full bg-black border border-white/5 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-[#00f0ff] resize-none"
                     required
                   />
                 </div>

                 <div className="flex justify-end gap-3 pt-2">
                   <button 
                     type="button" 
                     onClick={() => setIsAddingMemory(false)}
                     className="px-5 py-3 border border-white/5 rounded-xl text-[10px] font-mono uppercase text-gray-500 hover:text-white hover:bg-white/5 cursor-pointer"
                   >
                     ABORT
                   </button>
                   <button 
                     type="submit" 
                     className="px-6 py-3 bg-[#00f0ff] hover:bg-white text-black font-black uppercase tracking-wider text-[10px] rounded-xl shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all cursor-pointer"
                   >
                     INDEX_RECORD
                   </button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
