import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertOctagon, Activity, ShieldAlert, Globe, Wind, Droplets, Flame, Zap, Mountain, Thermometer, Shield, Target, Play, Pause, FastForward, Brain, Database, Cpu } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const CATASTROPHE_TYPES = [
    { type: 'Geological', events: ['Magnitude 9.0+ Earthquake', 'Supervolcano Eruption', 'Cascadia Subduction Rupture', 'Massive Landslide', 'Continental Rift'], icon: Mountain, color: '#f59e0b' },
    { type: 'Meteorological', events: ['Category 5 Hurricane', 'Super Typhoon', 'Tornado Swarm', 'Derecho', 'Polar Vortex Collapse'], icon: Wind, color: '#3b82f6' },
    { type: 'Hydrological', events: ['Megatsunami', 'Catastrophic Dam Failure', 'Regional Flash Flooding', 'Glacial Lake Outburst', 'Sea Level Surge'], icon: Droplets, color: '#0ea5e9' },
    { type: 'Climatological', events: ['Extreme Heatwave', 'Megadrought', 'Uncontrollable Wildfire Firestorm', 'Abrupt Climate Shift'], icon: Flame, color: '#ef4444' },
    { type: 'Space', events: ['Carrington Event (Solar Flare)', 'NEO Asteroid Impact', 'Geomagnetic Storm', 'Orbital Debris Cascade'], icon: Zap, color: '#8b5cf6' },
    { type: 'Biological', events: ['Pathogen Mutagenesis X', 'Global Pandemic Array', 'Agricultural Blight', 'Ecological Collapse'], icon: Thermometer, color: '#10b981' },
    { type: 'Technological', events: ['Global Grid Collapse', 'Nuclear Facility Meltdown', 'AI Containment Failure'], icon: AlertOctagon, color: '#94a3b8' }
];

const GLOBAL_REGIONS = ['North American Seaboard', 'Pacific Ring of Fire', 'European Plain', 'Sub-Saharan Belt', 'Southeast Asian Archipelago', 'Polar Ice Caps', 'Global Atmosphere', 'Low Earth Orbit'];

const generateScenario = () => {
   const primary = CATASTROPHE_TYPES[Math.floor(Math.random() * CATASTROPHE_TYPES.length)];
   const secondary = Math.random() > 0.6 ? CATASTROPHE_TYPES[Math.floor(Math.random() * CATASTROPHE_TYPES.length)] : null;
   const region = GLOBAL_REGIONS[Math.floor(Math.random() * GLOBAL_REGIONS.length)];
   const event1 = primary.events[Math.floor(Math.random() * primary.events.length)];
   const event2 = secondary ? secondary.events[Math.floor(Math.random() * secondary.events.length)] : null;
   
   return {
      id: Math.random().toString(36).substr(2, 9),
      title: event2 ? `CASCADING: ${event1} -> ${event2}` : `SINGULAR: ${event1}`,
      region,
      severity: (Math.random() * 4 + 6).toFixed(1), // 6.0 to 10.0
      status: 'simulating', // simulating, analyzed, optimized
      progress: 0,
      logs: [],
      survivalPlan: null,
      color: primary.color,
      icon: primary.icon,
      timestamp: Date.now()
   };
};

export function CatastropheSimulator() {
    const [scenarios, setScenarios] = useState<any[]>([]);
    const [activeScenario, setActiveScenario] = useState<any | null>(null);
    const [simSpeed, setSimSpeed] = useState(1);
    const [isSimulating, setIsSimulating] = useState(true);
    const [systemreadiness, setSystemReadiness] = useState(42.5);
    const logsEndRef = useRef<HTMLDivElement>(null);

    // Initial population
    useEffect(() => {
        setScenarios(Array.from({ length: 4 }, () => generateScenario()));
    }, []);

    // Simulation loop
    useEffect(() => {
        if (!isSimulating) return;

        const interval = setInterval(() => {
            setScenarios(prev => {
                let updated = prev.map(s => {
                    if (s.status === 'optimized') return s;
                    
                    let newProgress = s.progress + (Math.random() * 4 * simSpeed);
                    let newStatus = s.status;
                    let newLogs = [...s.logs];

                    if (newProgress >= 50 && s.status === 'simulating') {
                        newStatus = 'analyzed';
                        newLogs.push(`[${new Date().toISOString().split('T')[1].slice(0,8)}] Vulnerability mapping completed.`);
                    }
                    if (newProgress >= 100) {
                        newProgress = 100;
                        newStatus = 'optimized';
                        newLogs.push(`[${new Date().toISOString().split('T')[1].slice(0,8)}] Optimal survival strategy synthesized.`);
                        s.survivalPlan = {
                            evacuation_routes: Math.floor(Math.random() * 50) + 10,
                            resource_allocation: (Math.random() * 100).toFixed(1) + '%',
                            casualty_reduction: (Math.random() * 40 + 50).toFixed(1) + '%',
                        };
                        setSystemReadiness(r => Math.min(99.99, r + (Math.random() * 0.5)));
                    } else if (Math.random() > 0.7) {
                         newLogs.push(`[${new Date().toISOString().split('T')[1].slice(0,8)}] Simulating ${Math.floor(Math.random() * 100000)} adaptive variables...`);
                    }

                    return { ...s, progress: newProgress, status: newStatus, logs: newLogs.slice(-12) };
                });

                // Sometimes add a new one, remove old ones
                if (updated.filter(s => s.status === 'simulating').length < 3 && Math.random() > 0.8) {
                    updated.unshift(generateScenario());
                }
                
                if (updated.length > 8) {
                    updated = updated.slice(0, 8);
                }

                return updated;
            });
        }, 1000 / simSpeed);

        return () => clearInterval(interval);
    }, [isSimulating, simSpeed]);

    useEffect(() => {
        if (!activeScenario && scenarios.length > 0) {
            setActiveScenario(scenarios[0]);
        }
    }, [scenarios, activeScenario]);

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeScenario?.logs]);

    const activeData = activeScenario || scenarios[0];

    const radarData = [
        { subject: 'Structural', A: Math.random() * 100, fullMark: 100 },
        { subject: 'Biological', A: Math.random() * 100, fullMark: 100 },
        { subject: 'Logistics', A: Math.random() * 100, fullMark: 100 },
        { subject: 'Energy', A: Math.random() * 100, fullMark: 100 },
        { subject: 'Comms', A: Math.random() * 100, fullMark: 100 },
        { subject: 'Social', A: Math.random() * 100, fullMark: 100 },
    ];

    const chartData = Array.from({length: 15}, (_, i) => ({
        time: i,
        threat: Math.max(0, 100 - (i * 7) + (Math.random() * 20)),
        mitigation: i * 6 + (Math.random() * 20)
    }));

    return (
        <div className="h-full w-full flex flex-col lg:flex-row gap-5 text-white animate-in fade-in duration-500 relative pb-4">
            {/* Left: Global Simulation Feed */}
            <div className="w-full lg:w-1/3 flex flex-col gap-5">
                <div className="bg-[#0a0f1c]/70 border border-[#1a1f33]/80 backdrop-blur-sm rounded-xl p-4 flex flex-col shadow-[inset_0_2px_15px_rgba(255,255,255,0.02)] h-full">
                    <div className="flex justify-between items-center mb-5 border-b border-[#1a1f33] pb-3">
                        <div className="flex items-center gap-2">
                            <Globe className="text-[#3b82f6]" size={16} />
                            <h2 className="text-[11px] uppercase font-black tracking-widest text-[#e2e8f0]">Digital Twin Core</h2>
                        </div>
                        <div className="flex bg-[#1a1f33]/50 rounded border border-white/5 p-1 gap-1">
                            <button onClick={() => setIsSimulating(!isSimulating)} className={`px-2 py-1 rounded text-[9px] font-bold tracking-widest ${!isSimulating ? 'bg-red-500/20 text-red-500' : 'bg-gray-800 text-gray-400 hover:text-white'}`}>
                                {isSimulating ? <Pause size={10} className="inline mr-1" /> : <Play size={10} className="inline mr-1" />} 
                                {isSimulating ? 'PAUSE' : 'RESUME'}
                            </button>
                            <button onClick={() => setSimSpeed(1)} className={`px-2 py-1 rounded text-[9px] font-bold ${simSpeed === 1 ? 'bg-[#3b82f6]/20 text-[#3b82f6]' : 'text-gray-400 hover:text-white'}`}>1X</button>
                            <button onClick={() => setSimSpeed(5)} className={`px-2 py-1 rounded text-[9px] font-bold ${simSpeed === 5 ? 'bg-amber-500/20 text-amber-500' : 'text-gray-400 hover:text-white'}`}>5X</button>
                        </div>
                    </div>
                    
                    <div className="flex items-end justify-between bg-[#050914]/50 border border-white/5 p-3 rounded-lg mb-5">
                        <div>
                            <div className="text-[9px] text-gray-500 font-bold tracking-widest mb-1 uppercase">Sovereign Preparedness</div>
                            <div className="text-3xl font-black text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.3)]">{systemreadiness.toFixed(2)}%</div>
                            <div className="text-[8px] text-emerald-500/70 uppercase">Global Resiliency Rating</div>
                        </div>
                        <div className="w-24 h-12">
                             <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={Array.from({length: 10}, () => ({ val: systemreadiness - (Math.random() * 5) }))}>
                                    <Area type="monotone" dataKey="val" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={1.5} />
                                </AreaChart>
                             </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="text-[10px] font-black uppercase tracking-widest text-[#3b82f6] mb-3 flex items-center gap-2">
                        <Activity size={12} /> Active Scenario Simulations
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2.5 pr-1 pb-4">
                        <AnimatePresence>
                            {scenarios.map(scen => (
                                <motion.div 
                                    key={scen.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onClick={() => setActiveScenario(scen)}
                                    className={`p-3 rounded-lg border cursor-pointer transition-all ${activeData?.id === scen.id ? 'bg-[rgba(59,130,246,0.05)] border-[#3b82f6]/50 shadow-[inset_0_0_15px_rgba(59,130,246,0.1)]' : 'bg-[#0a0f1c]/50 border-[#1a1f33] hover:border-gray-600'}`}
                                >
                                    <div className="flex justify-between items-start mb-2.5">
                                        <div className="flex items-center gap-2.5">
                                            <div className="p-1.5 rounded bg-black/50 border border-white/5">
                                                <scen.icon size={12} color={scen.color} />
                                            </div>
                                            <span className="text-[10px] font-bold text-white max-w-[140px] truncate leading-tight">{scen.title}</span>
                                        </div>
                                        <div className="text-[9px] font-mono font-black border border-current/20 px-1.5 py-0.5 rounded bg-current/10" style={{ color: scen.color }}>LVL {scen.severity}</div>
                                    </div>
                                    <div className="flex justify-between items-end text-[8px] text-gray-500 font-mono mb-2">
                                        <span className="truncate max-w-[130px]">{scen.region}</span>
                                        <span className="uppercase text-[7px] tracking-widest font-bold" style={{ color: scen.status === 'optimized' ? '#10b981' : 'inherit' }}>{scen.status}</span>
                                    </div>
                                    <div className="w-full bg-[#050914] h-1.5 rounded-full overflow-hidden border border-[#1a1f33]">
                                        <div className="h-full transition-all duration-300 relative shadow-[0_0_10px_currentColor]" style={{ width: `${scen.progress}%`, backgroundColor: scen.status === 'optimized' ? '#10b981' : scen.color }}>
                                            {scen.status !== 'optimized' && <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/30 animate-pulse" />}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Right: Detailed Analysis */}
            {activeData && (
                <div className="w-full lg:w-2/3 flex flex-col gap-5 h-full">
                    {/* Top detail card */}
                    <div className="bg-[#0a0f1c]/70 border border-[#1a1f33]/80 backdrop-blur-sm rounded-xl p-6 relative overflow-hidden shadow-[inset_0_2px_15px_rgba(255,255,255,0.02)] min-h-[300px]">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-15 pointer-events-none -mr-20 -mt-20 mix-blend-screen" style={{ backgroundImage: 'radial-gradient(circle, currentColor 10%, transparent 70%)', color: activeData.color }}></div>
                        
                        <div className="flex justify-between items-start relative z-10 border-b border-[#1a1f33] pb-4 mb-5">
                            <div>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="px-2 py-1 rounded text-[9px] font-black uppercase text-black flex items-center gap-1.5" style={{ backgroundColor: activeData.color }}>
                                        {activeData.status === 'simulating' && <Activity size={10} className="animate-spin-slow" />}
                                        {activeData.status === 'optimized' && <Shield size={10} />}
                                        {activeData.status}
                                    </span>
                                    <span className="text-[10px] font-mono text-gray-400 border border-[#1a1f33] px-2 py-1 rounded backdrop-blur bg-black/30">ID: {activeData.id}</span>
                                </div>
                                <h1 className="text-3xl font-black text-white uppercase tracking-tight mb-2 drop-shadow-md">{activeData.title}</h1>
                                <div className="text-xs text-gray-400 font-mono flex items-center gap-2 bg-black/20 self-start px-2 py-1 rounded border border-white/5">
                                    <Target size={12} style={{ color: activeData.color }} /> TARGET DOMAIN: <span className="text-white">{activeData.region}</span>
                                </div>
                            </div>
                            <div className="text-right flex flex-col items-end">
                                <div className="text-[9px] text-gray-500 font-bold tracking-widest mb-1.5 border-b border-gray-800 pb-1">THREAT MAGNITUDE</div>
                                <div className="text-5xl font-black drop-shadow-[0_0_15px_rgba(currentcolor,0.4)]" style={{ color: activeData.color }}>{activeData.severity}</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10 flex-1">
                            <div className="h-[200px] border border-[#1a1f33] rounded-lg bg-[#050914]/80 p-2 relative flex flex-col shadow-inner">
                                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest absolute top-3 left-3 z-10">Vulnerability Matrix</span>
                                <div className="flex-1 mt-4">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                                            <PolarGrid stroke="#1a1f33" />
                                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 9, fontWeight: 'bold' }} />
                                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                            <Radar name="Threat" dataKey="A" stroke={activeData.color} fill={activeData.color} fillOpacity={0.2} strokeWidth={1} />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            
                            <div className="h-[200px] md:col-span-2 border border-[#1a1f33] rounded-lg bg-[#050914]/80 p-4 relative flex flex-col shadow-inner">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Mitigation Extrapolation</span>
                                    <div className="flex gap-3 text-[8px] font-mono">
                                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-red-500" /> Threat Curve</span>
                                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-emerald-500" /> Containment</span>
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                                            <Tooltip 
                                                contentStyle={{ backgroundColor: '#0a0f1c', border: '1px solid #1a1f33', fontSize: '10px', fontFamily: 'monospace' }} 
                                                itemStyle={{ color: '#fff' }}
                                            />
                                            <Line type="monotone" dataKey="threat" stroke="#ef4444" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                            <Line type="monotone" dataKey="mitigation" stroke="#10b981" strokeWidth={1.5} dot={false} isAnimationActive={false} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Analysis & Logs */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 min-h-[250px]">
                        <div className="bg-[#0a0f1c]/70 border border-[#1a1f33]/80 backdrop-blur-sm rounded-xl flex flex-col shadow-[inset_0_2px_15px_rgba(255,255,255,0.02)] overflow-hidden">
                            <div className="px-4 py-3 border-b border-[#1a1f33] flex items-center justify-between bg-black/20">
                                <div className="flex items-center gap-2">
                                    <Brain size={14} className="text-[#3b82f6]" />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-[#e2e8f0]">Optimal Survival Plan</span>
                                </div>
                                {activeData.status === 'optimized' && <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30 font-bold tracking-widest">READY</span>}
                            </div>
                            <div className="flex-1 p-5 relative flex flex-col justify-center items-center text-center">
                                {activeData.status !== 'optimized' ? (
                                    <div className="flex flex-col items-center gap-4 opacity-70">
                                        <div className="relative">
                                            <Cpu size={40} className="text-[#3b82f6]" />
                                            <div className="absolute inset-0 bg-[#3b82f6] blur-[20px] opacity-40 animate-pulse" />
                                        </div>
                                        <span className="text-[10px] font-mono tracking-widest text-[#3b82f6] uppercase">Synthesizing Adaptive Protocols...</span>
                                        <div className="w-full h-1 bg-[#1a1f33] rounded-full overflow-hidden mt-2 max-w-[200px]">
                                            <div className="h-full bg-[#3b82f6]" style={{ width: `${activeData.progress}%` }} />
                                        </div>
                                    </div>
                                ) : (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full h-full flex flex-col">
                                        <div className="bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.1)_0%,transparent_70%)] border border-[#10b981]/20 rounded-lg p-5 text-left flex-1 flex flex-col shadow-inner">
                                            <div className="text-[11px] text-emerald-500 font-bold tracking-widest mb-5 flex items-center gap-2 border-b border-[#10b981]/20 pb-2">
                                                <Shield size={14} /> EXTRACTED ACTION MANIFEST
                                            </div>
                                            <div className="space-y-4 font-mono text-[11px] text-gray-300 flex-1">
                                                <div className="flex justify-between items-center bg-black/30 p-2 rounded border border-white/5">
                                                    <span className="text-gray-400">Routes Generated:</span>
                                                    <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded">{activeData.survivalPlan?.evacuation_routes} Nodes</span>
                                                </div>
                                                <div className="flex justify-between items-center bg-black/30 p-2 rounded border border-white/5">
                                                    <span className="text-gray-400">Resource Allocation:</span>
                                                    <span className="text-[#3b82f6] font-bold bg-[#3b82f6]/10 px-2 py-0.5 rounded">{activeData.survivalPlan?.resource_allocation} Optimized</span>
                                                </div>
                                                <div className="flex justify-between items-center bg-black/30 p-2 rounded border border-white/5">
                                                    <span className="text-gray-400">Expected Casualty Avoidance:</span>
                                                    <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded">+{activeData.survivalPlan?.casualty_reduction}</span>
                                                </div>
                                            </div>
                                            <button className="w-full mt-5 bg-[#10b981] text-black hover:bg-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all py-2.5 rounded text-[10px] font-black tracking-widest uppercase">
                                                Deploy Mitigation Directives
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </div>

                        <div className="bg-[#0a0f1c]/70 border border-[#1a1f33]/80 backdrop-blur-sm rounded-xl flex flex-col shadow-[inset_0_2px_15px_rgba(255,255,255,0.02)] overflow-hidden">
                            <div className="px-4 py-3 border-b border-[#1a1f33] flex items-center gap-2 bg-black/20">
                                <Database size={14} className="text-[#3b82f6]" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-[#e2e8f0]">Real-Time Execution Logs</span>
                            </div>
                            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar font-mono text-[9px] flex flex-col gap-2 opacity-90">
                                {activeData.logs.map((log: string, i: number) => (
                                    <div key={i} className="text-gray-400 border-l-2 border-[#1a1f33] pl-2.5 py-0.5">
                                        <span className="text-[#3b82f6]/70 mr-2">›</span>{log}
                                    </div>
                                ))}
                                <div ref={logsEndRef} className="h-2" />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

