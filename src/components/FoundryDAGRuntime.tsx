import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Network, Play, RefreshCw, Layers, CheckCircle2, Circle } from 'lucide-react';

interface DAGNode {
  id: string;
  label: string;
  sub: string;
  status: 'PENDING' | 'EXECUTING' | 'COMPLETED' | 'FAILED';
  duration: string;
  x: number;
  y: number;
}

export const FoundryDAGRuntime: React.FC = () => {
  const [nodes, setNodes] = useState<DAGNode[]>([
    { id: '1', label: '1. MISSION_INITIAT', sub: 'Parse mission parameters', status: 'COMPLETED', duration: '0.12s', x: 80, y: 150 },
    { id: '2', label: '2. DAG_BUILDER', sub: 'Dynamically formulate runtime graph', status: 'COMPLETED', duration: '0.24s', x: 240, y: 150 },
    { id: '3', label: '3. AGENT_ROUTING_A', sub: 'Route worker (FinancialAgent)', status: 'IDLE' as any, duration: '...', x: 420, y: 70 },
    { id: '4', label: '4. AGENT_ROUTING_B', sub: 'Route worker (SecurityAgent)', status: 'IDLE' as any, duration: '...', x: 420, y: 230 },
    { id: '5', label: '5. RESULT_FUSION', sub: 'Consolidate multiple outputs', status: 'IDLE' as any, duration: '...', x: 600, y: 150 }
  ]);

  const [activeNodeIdx, setActiveNodeIdx] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [logBuffer, setLogBuffer] = useState<string[]>([
    "DAG_RUNTIME: Interface linked with core kernel.",
    "DAG_RUNTIME: Mission formulation pipeline offline, ready to build."
  ]);

  const addLog = (msg: string) => {
    setLogBuffer(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 15));
  };

  const handleBuildAndRunDAG = async () => {
    setIsRunning(true);
    addLog("DAG_BUILDER: Assembling Graph Topology for target mission 'OPTIMIZE_RESOURCES'...");
    
    // Reset statuses
    setNodes(prev => prev.map((n, idx) => ({
      ...n,
      status: idx === 0 ? 'EXECUTING' : 'PENDING'
    })));

    await new Promise(r => setTimeout(r, 1000));
    setNodes(prev => {
      const copy = [...prev];
      copy[0].status = 'COMPLETED';
      copy[1].status = 'EXECUTING';
      return copy;
    });
    addLog("DAG_BUILDER: Synthesized node configurations, routing execution to core registry.");

    await new Promise(r => setTimeout(r, 1200));
    setNodes(prev => {
      const copy = [...prev];
      copy[1].status = 'COMPLETED';
      copy[2].status = 'EXECUTING';
      copy[3].status = 'EXECUTING';
      return copy;
    });
    addLog("AGENT_ROUTER: Routed stochastic calculation to Sovereign-F1...");
    addLog("AGENT_ROUTER: Routed guardrail scan to Sentinel-S2...");

    await new Promise(r => setTimeout(r, 1500));
    setNodes(prev => {
      const copy = [...prev];
      copy[2].status = 'COMPLETED';
      copy[2].duration = '0.94s';
      copy[3].status = 'COMPLETED';
      copy[3].duration = '1.02s';
      copy[4].status = 'EXECUTING';
      return copy;
    });
    addLog("RESULT_FUSION: Merged data from worker threads. Policy validations clean.");

    await new Promise(r => setTimeout(r, 1000));
    setNodes(prev => {
      const copy = [...prev];
      copy[4].status = 'COMPLETED';
      copy[4].duration = '0.42s';
      return copy;
    });
    addLog("DAG_RUNTIME: Execution Graph completed successfully in 4.74s.");
    setIsRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* GRAPH TOPOLOGY VIEWPORTS */}
        <div className="lg:col-span-8 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col justify-between min-h-[400px]">
          <div className="flex justify-between items-center mb-4">
             <div className="flex items-center gap-2">
                <Network size={14} className="text-[#00f0ff]" />
                <span className="text-xs font-black tracking-widest text-white uppercase">DAG MISSION RUNTIME ENGINE VISUALIZER</span>
             </div>
             <button 
               disabled={isRunning}
               onClick={handleBuildAndRunDAG}
               className="bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black px-4 py-1.5 rounded-lg text-[10px] font-black tracking-wider flex items-center gap-2 transition-all cursor-pointer"
             >
                <Play size={10} fill="black" />
                {isRunning ? 'EXECUTING PIPELINE...' : 'CONSTRUCT & RUN DAG MISSION'}
             </button>
          </div>

          {/* SVG GRAPH RENDERING */}
          <div className="relative flex-1 bg-black/40 border border-white/5 rounded-lg overflow-hidden min-h-[250px] p-4 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {/* Lines connecting nodes */}
              <LineConnection x1={80} y1={150} x2={240} y2={150} active={nodes[0].status === 'COMPLETED'} />
              <LineConnection x1={240} y1={150} x2={420} y2={70} active={nodes[1].status === 'COMPLETED'} />
              <LineConnection x1={240} y1={150} x2={420} y2={230} active={nodes[1].status === 'COMPLETED'} />
              <LineConnection x1={420} y1={70} x2={600} y2={150} active={nodes[2].status === 'COMPLETED'} />
              <LineConnection x1={420} y1={230} x2={600} y2={150} active={nodes[3].status === 'COMPLETED'} />
            </svg>

            {/* Render Nodes as html layer relative bounds */}
            <div className="absolute inset-0">
               {nodes.map((n) => (
                  <div 
                    key={n.id}
                    style={{ left: `${n.x}px`, top: `${n.y}px`, transform: 'translate(-50%, -50%)' }}
                    className="absolute"
                  >
                     <motion.div 
                       animate={{ 
                         scale: n.status === 'EXECUTING' ? [1, 1.03, 1] : 1,
                         borderColor: n.status === 'COMPLETED' ? 'rgba(16, 185, 129, 0.4)' : 
                                      n.status === 'EXECUTING' ? 'rgba(0, 240, 255, 0.6)' : 
                                      'rgba(255, 255, 255, 0.1)'
                       }}
                       transition={{ repeat: n.status === 'EXECUTING' ? Infinity : 0, duration: 1.5 }}
                       className={`w-36 p-2 bg-[#040609] border rounded-lg text-[9px] font-mono text-center space-y-1 relative cursor-pointer ${
                         n.status === 'COMPLETED' ? 'shadow-[0_0_10px_rgba(16,185,129,0.1)]' : ''
                       }`}
                     >
                       <div className="flex items-center justify-center gap-1">
                          {n.status === 'COMPLETED' ? (
                            <CheckCircle2 size={10} className="text-emerald-400" />
                          ) : n.status === 'EXECUTING' ? (
                            <RefreshCw size={10} className="text-[#00f0ff] animate-spin" />
                          ) : (
                            <Circle size={10} className="text-slate-600" />
                          )}
                          <span className={`${n.status === 'COMPLETED' ? 'text-emerald-400' : 'text-slate-300'} font-bold`}>{n.label}</span>
                       </div>
                       <p className="text-slate-500 text-[8px] leading-none">{n.sub}</p>
                       <div className="text-[8px] text-indigo-400">{n.duration}</div>
                     </motion.div>
                  </div>
               ))}
            </div>
          </div>
        </div>

        {/* DAG REAL-TIME STREAMS */}
        <div className="lg:col-span-4 bg-white/[0.02] border border-white/5 rounded-xl p-5 flex flex-col min-h-[400px]">
          <div className="flex items-center gap-2 mb-4">
             <Layers size={14} className="text-indigo-400" />
             <span className="text-xs font-black tracking-widest text-white uppercase">DAG CONSOLE STREAM LOGS</span>
          </div>

          <div className="flex-1 bg-black/60 p-4 rounded-lg border border-white/5 font-mono text-[9px] text-slate-300 space-y-1.5 overflow-y-auto max-h-[300px] leading-relaxed custom-scrollbar">
             {logBuffer.map((log, idx) => (
                <div key={idx} className="border-b border-white/[0.02] pb-1">
                  {log}
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface LineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  active: boolean;
}

const LineConnection: React.FC<LineProps> = ({ x1, y1, x2, y2, active }) => (
  <line 
    x1={x1} 
    y1={y1} 
    x2={x2} 
    y2={y2} 
    stroke={active ? '#10b981' : '#334155'} 
    strokeWidth={active ? 1.5 : 1}
    strokeDasharray={active ? '0' : '4'}
    className="transition-all duration-700"
  />
);
