import React from "react";
import { 
  Database, 
  Tag as TagIcon, 
  Search, 
  History,
  Archive,
  Star
} from "lucide-react";

const MEMORY_MOCK = [
  { id: "m1", type: "EPISODIC", content: "Successfully executed DAG for statistical analysis in session 248.", tags: ["exec", "success"], time: "2m ago", imp: 0.9 },
  { id: "m2", type: "SEMANTIC", content: "Constraint found: Local file system access is restricted to /mnt/tmp.", tags: ["policy", "sys"], time: "15m ago", imp: 1.0 },
  { id: "m3", type: "EPISODIC", content: "Agent critic_1 flagged a potential Hallucination in node p2.", tags: ["critic", "trace"], time: "1h ago", imp: 0.7 },
  { id: "m4", type: "SEMANTIC", content: "Entity: 'Neural Aeternum' identified as primary orchestration target.", tags: ["entity", "knowledge"], time: "2h ago", imp: 0.8 },
];

export default function AREEMemoryConsole() {
  return (
    <div className="h-full flex flex-col">
       <div className="flex justify-between items-center mb-6">
          <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400 flex items-center gap-2">
            <Archive size={14} className="text-[#00f0ff]" />
            Cognitive_Memory_Bank
          </h2>
          <div className="relative">
             <Search size={12} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
             <input 
                type="text" 
                placeholder="Query_Matrix..." 
                className="bg-white/5 border border-white/5 rounded-full pl-7 pr-3 py-1 text-[8px] text-white focus:outline-none focus:border-[#00f0ff]/40 w-32"
             />
          </div>
       </div>

       <div className="flex-1 overflow-auto space-y-3 pr-2 scrollbar-hide">
          {MEMORY_MOCK.map((item) => (
             <div key={item.id} className="p-3 bg-white/5 rounded-xl border border-white/5 group hover:bg-[#00f0ff]/5 transition-all">
                <div className="flex justify-between items-start mb-2">
                   <div className="flex items-center gap-2">
                      <div className={`p-1 rounded bg-black/40 ${item.type === 'SEMANTIC' ? 'text-purple-400' : 'text-[#00f0ff]'}`}>
                         <Database size={10} />
                      </div>
                      <span className={`text-[8px] font-black uppercase ${item.type === 'SEMANTIC' ? 'text-purple-400' : 'text-[#00f0ff]'}`}>{item.type}</span>
                   </div>
                   <div className="flex items-center gap-2 text-[7px] text-gray-500 font-mono">
                      <History size={10} />
                      {item.time}
                   </div>
                </div>
                <p className="text-[10px] text-white/80 leading-relaxed mb-3">
                   {item.content}
                </p>
                <div className="flex justify-between items-center">
                   <div className="flex gap-2">
                      {item.tags.map(tag => (
                         <span key={tag} className="flex items-center gap-1 text-[8px] text-gray-600 bg-black/40 px-1.5 py-0.5 rounded border border-white/5">
                            <TagIcon size={8} />
                            {tag}
                         </span>
                      ))}
                   </div>
                   <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                         <Star key={i} size={8} className={i < item.imp * 5 ? "text-yellow-400 fill-current" : "text-gray-700"} />
                      ))}
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}
