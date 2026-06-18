import React, { useState } from "react";
import { Info, Database, Brain, Globe, Maximize, Type, Loader2 } from "lucide-react";
import { api } from "../lib/api";

const AI_TOOLS = [
    { id: "sum", label: "SUMMARIZE INTENT", icon: Info },
    { id: "ext", label: "MAP COGNITIVE GRAPH", icon: Database },
    { id: "ana", label: "REASONING DEPTH+", icon: Brain },
    { id: "tra", label: "COMPILE NXL", icon: Globe },
    { id: "scr", label: "SIMULATE OUTCOME", icon: Maximize },
    { id: "link", label: "NEURAL MESH SYNC", icon: Type },
];

export default function AIIntelligenceTools() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const handleTool = async (id: string, label: string) => {
    setActiveTool(id);
    try {
        await api.logAction(`COGNITIVE_TASK_INIT: Starting ${label} sequence...`, "INFO");
        await new Promise(r => setTimeout(r, 1200));
        
        // Logical "Integration" - if it's an analysis tool, it might trigger a major impact evolution
        if (id === 'ana' || id === 'tra' || id === 'ext') {
           await api.evolveSystem(`Cognitive_Matrix_${id}`, "NXL_RUNTIME", 4);
           await api.logAction(`SYSTEM_UPGRADE: Cognitive Bandwidth expanded via ${id}`, "SUCCESS");
        }

        await api.logAction(`NXL_PIPELINE: ${label} successfully compiled & executed. Output routed to Orchestrator.`, "SUCCESS");
    } finally {
        setActiveTool(null);
    }
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 p-3 bg-[#0A0A0A] border-x border-b border-white/5 rounded-b-2xl shadow-inner">
        {AI_TOOLS.map((tool) => (
            <button 
                key={tool.label}
                disabled={!!activeTool}
                onClick={() => handleTool(tool.id, tool.label)}
                className="group relative flex items-center justify-center gap-2 py-3 px-3 border border-white/5 bg-[#050505] text-[9px] font-black font-mono tracking-widest text-gray-400 hover:bg-[#00f0ff] hover:border-[#00f0ff] hover:text-black hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] disabled:opacity-50 transition-all rounded-xl cursor-pointer overflow-hidden"
            >
                {activeTool === tool.id ? (
                    <div className="w-3 h-3 border-2 border-dashed border-[#00f0ff] rounded-full animate-spin" />
                ) : (
                    <tool.icon size={14} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
                {tool.label}
                {activeTool === tool.id && <div className="absolute inset-0 bg-[#00f0ff]/10 animate-pulse" />}
            </button>
        ))}
    </div>
  );
}
