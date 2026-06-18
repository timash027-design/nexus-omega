import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GitMerge, 
  ChevronRight, 
  CheckCircle2, 
  Circle, 
  Clock,
  Terminal,
  Play,
  Check
} from "lucide-react";

export default function AREETaskPipeline({ tasks }: { tasks: any[] }) {
  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);
  const activeTask = tasks[selectedTaskIndex];

  if (!activeTask) return null;

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-gray-400 flex items-center gap-2">
          <GitMerge size={14} className="text-[#00f0ff]" />
          Autonomous_Execution_Pipeline
        </h2>
        <div className="flex gap-2">
           <span className="text-[9px] font-mono text-gray-500 uppercase">Queue_Size: {tasks.length}</span>
           <div className="flex gap-1">
              {tasks.slice(0, 5).map((t, i) => (
                <button 
                  key={t.id}
                  onClick={() => setSelectedTaskIndex(i)}
                  className={`w-2 h-2 rounded-full transition-all ${selectedTaskIndex === i ? "bg-[#00f0ff] scale-125" : "bg-white/10 hover:bg-white/20"}`}
                />
              ))}
           </div>
        </div>
      </div>

      <div className="bg-black/40 rounded-2xl border border-white/5 p-4 mb-6">
         <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
               <div className="text-[8px] text-[#00f0ff] font-black uppercase mb-1">Active_Query</div>
               <div className="text-sm font-black text-white leading-tight">"{activeTask.query}"</div>
            </div>
            <div className="text-right">
               <div className="text-[8px] text-gray-500 font-black uppercase mb-1">Status</div>
               <div className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                 activeTask.status === "COMPLETED" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                 activeTask.status === "EXECUTING" ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/20 animate-pulse" :
                 "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
               }`}>
                  {activeTask.status}
               </div>
            </div>
         </div>

         {/* DAG Nodes Visualization */}
         <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {activeTask.plan.map((node: any, idx: number) => (
               <React.Fragment key={node.id}>
                  <div className={`flex-none p-3 rounded-xl border transition-all ${
                     node.status === "COMPLETED" ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-400" :
                     node.status === "RUNNING" ? "border-[#00f0ff] bg-[#00f0ff]/10 text-white" :
                     "border-white/5 bg-white/5 text-gray-500"
                  }`}>
                     <div className="flex items-center gap-2 mb-1">
                        {node.status === "COMPLETED" ? <CheckCircle2 size={12} /> : 
                         node.status === "RUNNING" ? <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2 }}><Clock size={12} /></motion.div> :
                         <Circle size={12} />}
                        <span className="text-[8px] font-black uppercase opacity-60">{node.type}</span>
                     </div>
                     <div className="text-[10px] font-black">{node.label}</div>
                  </div>
                  {idx < activeTask.plan.length - 1 && <ChevronRight size={16} className="text-gray-700 flex-none" />}
               </React.Fragment>
            ))}
         </div>
      </div>

      {/* Execution Logs */}
      <div className="flex-1 flex flex-col min-h-0">
         <div className="flex justify-between items-center mb-3">
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
               <Terminal size={12} />
               Kernel_Execution_Trace
            </span>
            {activeTask.score > 0 && (
               <span className="text-[9px] font-mono text-emerald-400">Confidence_Score: {(activeTask.score * 100).toFixed(2)}%</span>
            )}
         </div>
         <div className="flex-1 bg-black/60 rounded-xl border border-white/5 p-4 overflow-auto font-mono text-[9px] leading-relaxed scrollbar-hide">
            <AnimatePresence initial={false}>
               {activeTask.logs.map((log: any, i: number) => (
                  <motion.div 
                     key={i} 
                     initial={{ opacity: 0, x: -10 }} 
                     animate={{ opacity: 1, x: 0 }}
                     className="mb-1 flex gap-3"
                  >
                     <span className="text-gray-600 shrink-0">{log.timestamp.split('T')[1].split('.')[0]}</span>
                     <span className={log.message.includes("ERROR") ? "text-red-400" : log.message.includes("COMPLETE") ? "text-emerald-400" : "text-gray-300"}>
                        {log.message}
                     </span>
                  </motion.div>
               ))}
            </AnimatePresence>
            <div className="h-4" />
         </div>
      </div>
    </div>
  );
}
