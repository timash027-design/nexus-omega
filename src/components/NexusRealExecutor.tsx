
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Activity, 
  Database, 
  Brain, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Terminal,
  Search,
  Cpu,
  Layers,
  Zap
} from 'lucide-react';

interface Task {
  id: string;
  name: string;
  status: 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'ROLLED_BACK';
  input: any;
  output?: any;
  error?: string;
  dependencies: string[];
  updatedAt: string;
}

export default function NexusRealExecutor() {
  const [goal, setGoal] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [sessionId] = useState(`session-${Math.random().toString(36).substring(7)}`);

  const fetchStatus = async () => {
    try {
      const res = await fetch(`/api/nexus/status?sessionId=${sessionId}`);
      const data = await res.json();
      if (data.tasks) {
        setTasks(data.tasks);
      }
    } catch (err) {
      console.error('Failed to fetch status:', err);
    }
  };

  useEffect(() => {
    let interval: any;
    if (isExecuting) {
      interval = setInterval(fetchStatus, 3000);
    }
    return () => clearInterval(interval);
  }, [isExecuting]);

  const handleExecute = async () => {
    if (!goal) return;
    setIsExecuting(true);
    try {
      const res = await fetch('/api/nexus/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, sessionId })
      });
      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (err) {
      console.error('Execution failed:', err);
    }
  };

  const statusColors = {
    PENDING: 'text-gray-500 border-gray-500/20 bg-gray-500/5',
    RUNNING: 'text-blue-400 border-blue-500/30 bg-blue-500/10 animate-pulse',
    COMPLETED: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10',
    FAILED: 'text-red-400 border-red-500/30 bg-red-500/10',
    ROLLED_BACK: 'text-orange-400 border-orange-500/30 bg-orange-500/10'
  };

  return (
    <div className="p-8 space-y-8 bg-[#0a0a0a] min-h-screen text-white font-sans">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Zap className="text-purple-400 w-6 h-6" />
            </div>
            <h1 className="text-3xl font-black tracking-tighter uppercase italic">
              NEXUS OMEGA <span className="text-purple-500">Real Executor</span>
            </h1>
          </div>
          <p className="text-gray-500 text-sm font-mono tracking-widest uppercase">
            Sovereign Engine v100 // Production Pipeline // No Simulation Mode
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Active Session</p>
            <p className="text-xs font-mono text-white/80">{sessionId}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Input Control Center */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-[#111] border border-white/5 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Brain size={120} />
            </div>
            
            <h2 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Terminal size={14} /> Mission Input
            </h2>
            
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Define high-level objective..."
              className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 text-sm font-mono focus:border-purple-500/50 outline-none transition-all resize-none"
            />
            
            <button
              onClick={handleExecute}
              disabled={isExecuting || !goal}
              className="w-full mt-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black py-4 rounded-xl transition-all flex items-center justify-center gap-3 uppercase italic tracking-widest text-sm shadow-[0_0_20px_rgba(168,85,247,0.3)]"
            >
              <Play size={18} fill="currentColor" />
              Initiate Real Execution
            </button>
          </div>

          {/* System Telemetry */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Latency', value: '42ms', icon: Clock, color: 'text-blue-400' },
              { label: 'Throughput', value: '1.2k req/s', icon: Activity, color: 'text-emerald-400' },
              { label: 'Memory', value: '84%', icon: Database, color: 'text-orange-400' },
              { label: 'Load', value: '2.4', icon: Cpu, color: 'text-purple-400' }
            ].map((stat, i) => (
              <div key={i} className="bg-[#111] border border-white/5 p-4 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon size={12} className={stat.color} />
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</span>
                </div>
                <div className="text-xl font-black font-mono">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Graph Visualization */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 bg-[#0d0d0d] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
             <div className="flex justify-between items-center mb-6">
               <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                 <Layers size={14} className="text-blue-400" /> Directed Acyclic Task Graph
               </h2>
               <div className="flex items-center gap-4 text-[10px] font-bold">
                 <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> COMPLETED</div>
                 <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div> ACTIVE</div>
               </div>
             </div>

             <div className="space-y-3 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
               {tasks.length === 0 ? (
                 <div className="h-full flex flex-col items-center justify-center opacity-20 py-20 italic">
                   <Search size={48} className="mb-4" />
                   No active pipelines detected
                 </div>
               ) : (
                 <AnimatePresence>
                   {tasks.map((task, idx) => (
                     <motion.div
                       key={task.id}
                       initial={{ opacity: 0, x: -20 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: idx * 0.1 }}
                       className={`p-4 rounded-xl border ${statusColors[task.status]} flex items-center justify-between group transition-all hover:translate-x-1`}
                     >
                       <div className="flex items-center gap-4">
                         <div className="w-10 h-10 flex items-center justify-center rounded-full bg-black/40 border border-white/10 text-xs font-mono font-bold">
                           {idx + 1}
                         </div>
                         <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-black uppercase tracking-tight">{task.name}</h3>
                              <span className="text-[9px] font-mono opacity-50">{task.id}</span>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                                {task.status === 'COMPLETED' ? <CheckCircle2 size={10} /> : <Clock size={10} />}
                                {task.status}
                              </span>
                              <span className="text-[10px] opacity-40 font-mono">updated: {new Date(task.updatedAt).toLocaleTimeString()}</span>
                            </div>
                         </div>
                       </div>
                       
                       <div className="flex items-center gap-2">
                          {task.error && <AlertCircle size={14} className="text-red-400" />}
                          <button className="p-2 opacity-0 group-hover:opacity-100 hover:bg-white/10 rounded-lg transition-all">
                             <Terminal size={16} />
                          </button>
                       </div>
                     </motion.div>
                   ))}
                 </AnimatePresence>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
