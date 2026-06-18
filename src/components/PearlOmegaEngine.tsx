import { useState, useEffect, useCallback } from 'react';
import { Target, Cpu, Activity } from 'lucide-react';
import GrowthChart from './GrowthChart';

interface NodeState {
    id: string;
    resources: number;
    efficiency: number;
}

export default function PearlOmegaEngine({ systemHealth }: { systemHealth: number }) {
    const [nodes, setNodes] = useState<NodeState[]>(() =>
        Array.from({ length: 6 }, (_, i) => ({
            id: `pearl_${i}`,
            resources: 10 + Math.random() * 5,
            efficiency: 1 + Math.random() * 0.2
        }))
    );
    const [breakthroughs, setBreakthroughs] = useState(0);
    const [history, setHistory] = useState<number[]>([]);
    
    // Configuration State
    const [syncInterval, setSyncInterval] = useState(1000);
    const [propagationWeight, setPropagationWeight] = useState(0.02);
    
    // Throttling logic based on health
    const throttleFactor = systemHealth < 60 ? 0.2 : 1.0;

    // Exponential Growth Loop with Configurable Sync/Weight
    useEffect(() => {
        const interval = setInterval(() => {
            setNodes(prevNodes => prevNodes.map(node => ({
                ...node,
                resources: node.resources * (1 + (propagationWeight * node.efficiency * throttleFactor)) 
            })));
        }, syncInterval);
        return () => clearInterval(interval);
    }, [syncInterval, propagationWeight, throttleFactor]);

    // Tracking history
    useEffect(() => {
        const total = nodes.reduce((sum, n) => sum + n.resources, 0);
        setHistory(prev => [...prev.slice(-29), total]);
    }, [nodes]);

    const convertToBreakthrough = () => {
        const total = nodes.reduce((sum, n) => sum + n.resources, 0);
        if (total > 100) {
            setBreakthroughs(prev => prev + 1);
            setNodes(prevNodes => prevNodes.map(n => ({ ...n, resources: n.resources * 0.5 })));
        }
    };

    return (
        <div className="bg-black/80 border border-purple-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
            <h2 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2 mb-6">
                <Cpu className="text-purple-400" /> Sovereign Evolution Dashboard [V3.0]
                {systemHealth < 60 && <span className="text-[9px] text-red-500 animate-pulse ml-auto bg-red-500/10 px-2 py-0.5 rounded">THROTTLED</span>}
            </h2>

            {/* Dashboard Controls */}
            <div className="grid grid-cols-1 gap-4 mb-6 p-4 bg-white/5 rounded-xl border border-white/5">
                 <label className="text-[9px] text-gray-400 uppercase">Sync Interval (ms): {syncInterval}</label>
                 <input type="range" min="100" max="5000" step="100" value={syncInterval} onChange={(e) => setSyncInterval(Number(e.target.value))} className="w-full accent-purple-500" />
                 
                 <label className="text-[9px] text-gray-400 uppercase">Propagation Weight: {propagationWeight.toFixed(3)}</label>
                 <input type="range" min="0.001" max="0.1" step="0.001" value={propagationWeight} onChange={(e) => setPropagationWeight(Number(e.target.value))} className="w-full accent-purple-500" />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white/5 p-4 rounded-xl border border-purple-500/20">
                    <p className="text-[9px] text-gray-500 uppercase">Breakthroughs</p>
                    <p className="text-2xl font-black text-white">{breakthroughs}</p>
                </div>
                <button
                    onClick={convertToBreakthrough}
                    className="bg-purple-600/20 hover:bg-purple-600/40 border border-purple-500/30 p-4 rounded-xl transition-all active:scale-95"
                >
                    <Target className="w-6 h-6 text-purple-300 mx-auto" />
                    <p className="text-[9px] text-purple-300 mt-2 uppercase font-bold">Convert</p>
                </button>
            </div>

            {/* Growth Visualization */}
            <div className="h-32 bg-black/40 border border-white/5 rounded-xl mb-4 relative overflow-hidden p-2">
                <GrowthChart data={history} />
            </div>
            
            <div className="text-[10px] text-gray-400 font-mono flex justify-between">
                <span>Adaptive Throttling: {throttleFactor < 1 ? 'ACTIVE' : 'IDLE'}</span>
                <span>Active Nodes: {nodes.length}</span>
            </div>
        </div>
    );
}
