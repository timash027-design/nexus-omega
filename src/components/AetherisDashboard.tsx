import React, { useState } from 'react';
import { Network, Activity, Cpu, Database, Zap, Map as MapIcon, PlayCircle, ShieldAlert, Terminal, Eye, Navigation2, Lock, LayoutDashboard, Search, Bell, Settings, BarChart2, Layers, Globe, Brain, Maximize2, Minimize2, Film, Code2, Shield, TrendingUp, Dna, ShoppingBag, Infinity as InfinityIcon, Hexagon } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import HolographicBrain from './HolographicBrain';
import { CatastropheSimulator } from './CatastropheSimulator';
import { useNavigate, useLocation } from 'react-router-dom';
import NvidiaBrainEngine from './NvidiaBrainEngine';
import { EvolutionCenter } from './EvolutionCenter';
import { HeatmapWidget } from './HeatmapWidget';

export function AetherisDashboard({ telemetry, dashboardWorkspace, setDashboardWorkspace, children }: { telemetry: any, dashboardWorkspace: 'overview' | 'neural' | 'telemetry' | 'tactical' | 'anomaly' | 'catastrophe', setDashboardWorkspace: (ws: any) => void, children?: React.ReactNode }) {
    const sparklineData = Array.from({length: 20}, () => ({ val: Math.random() * 100 }));
    const [searchVal, setSearchVal] = useState('');
    const [prompt, setPrompt] = useState("");
    const [result, setResult] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const handleOrchestrate = async () => {
        setLoading(true);
        setResult(null);
        try {
            const response = await fetch("/api/orchestrate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt, priority: 'FAST' })
            });
            const data = await response.json();
            setResult(data);
        } catch (e) {
            console.error("Orchestration failed", e);
        } finally {
            setLoading(false);
        }
    };
    const navigate = useNavigate();
    const location = useLocation();
    
    const isActive = (ws: string, path: string = '/') => {
        if (location.pathname !== '/') return location.pathname === path;
        return dashboardWorkspace === ws;
    };

    const handleNav = (ws: string, path: string = '/') => {
        if (path !== '/') {
            navigate(path);
        } else {
            if (location.pathname !== '/') navigate('/');
            setDashboardWorkspace(ws);
        }
    };
    
    return (
        <div className="flex h-full w-full bg-transparent text-[#e2e8f0] font-sans flex-row overflow-hidden relative">
            
            {/* Left Sidebar */}
            <div className="w-[220px] flex flex-col border-r border-[#1a1f33]/60 bg-[#0a0f1c]/50 backdrop-blur-md flex-shrink-0 py-5 px-3">
                <div className="flex items-center gap-3 mb-10 pl-2">
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#3b82f6] blur-[10px] opacity-40"></div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
                            <path d="M12 2L2 22H22L12 2Z" stroke="#3b82f6" strokeWidth="2" strokeLinejoin="round" />
                            <path d="M12 8L6 19H18L12 8Z" fill="#3b82f6" opacity="0.3" />
                            <circle cx="12" cy="14" r="2" fill="#3b82f6" />
                        </svg>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-black tracking-widest text-[#e2e8f0] text-sm uppercase">AETHERIS</span>
                        <span className="text-[8px] text-[#3b82f6] tracking-[0.2em] font-mono">LAB SYSTEMS</span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-1 pr-2">
                    <NavItem icon={LayoutDashboard} label="GLOBAL OVERVIEW" active={isActive('overview')} onClick={() => handleNav('overview')} />
                    <NavItem icon={Shield} label="PALANTIR REEL" active={isActive('palantir-view', '/palantir')} onClick={() => handleNav('palantir-view', '/palantir')} />
                    <NavItem icon={Code2} label="PALANTIR FOUNDRY" active={isActive('foundry-view', '/palantir-foundry')} onClick={() => handleNav('foundry-view', '/palantir-foundry')} />
                    <NavItem icon={BarChart2} label="GLOBAL TELEMETRY" active={isActive('telemetry-view', '/system-dashboard')} onClick={() => handleNav('telemetry-view', '/system-dashboard')} />
                    <NavItem icon={Zap} label="TASK ORCHESTRATOR" active={isActive('tasks-view', '/task-orchestrator')} onClick={() => handleNav('tasks-view', '/task-orchestrator')} />
                    <NavItem icon={TrendingUp} label="INTELLIGENCE CAPITAL" active={isActive('capital', '/capital')} onClick={() => handleNav('capital', '/capital')} />
                    <NavItem icon={Dna} label="EVOLUTION LAB" active={isActive('evolution-lab', '/evolution-lab')} onClick={() => handleNav('evolution-lab', '/evolution-lab')} />
                    <NavItem icon={InfinityIcon} label="SOVEREIGN FABRIC" active={isActive('sovereign', '/sovereign-fabric')} onClick={() => handleNav('sovereign', '/sovereign-fabric')} />
                    <NavItem icon={Cpu} label="ASI DIRECTIONAL CTRL" active={isActive('asi-ctrl', '/asi-directional')} onClick={() => handleNav('asi-ctrl', '/asi-directional')} />
                    <NavItem icon={Zap} label="ECA ACCELERATOR" active={isActive('eca-v9', '/eca-acceleration')} onClick={() => handleNav('eca-v9', '/eca-acceleration')} />
                    <NavItem icon={TrendingUp} label="INTELLIGENCE ECONOMY" active={isActive('economy-v9', '/intelligence-economy')} onClick={() => handleNav('economy-v9', '/intelligence-economy')} />
                    <NavItem icon={Hexagon} label="OMEGA COMMAND" active={isActive('command-v9', '/v9-command')} onClick={() => handleNav('command-v9', '/v9-command')} />
                    <NavItem icon={Hexagon} label="OMEGA KERNEL" active={isActive('kernel', '/omega-kernel')} onClick={() => handleNav('kernel', '/omega-kernel')} />
                    <NavItem icon={Eye} label="REALITY ACQUISITION" active={isActive('reality', '/reality-acquisition')} onClick={() => handleNav('reality', '/reality-acquisition')} />
                    <NavItem icon={ShoppingBag} label="INTELLIGENCE MARKET" active={isActive('market', '/marketplace')} onClick={() => handleNav('market', '/marketplace')} />
                    <NavItem icon={Film} label="CINEMA RECOMMEND" active={isActive('recommend-view', '/movie-recommender')} onClick={() => handleNav('recommend-view', '/movie-recommender')} />
                    
                    <NavItem icon={Activity} label="COGNITIVE MATRIX" active={isActive('neural')} onClick={() => handleNav('neural')} />
                    <NavItem icon={Network} label="METRICS & FAULTS" active={isActive('telemetry')} onClick={() => handleNav('telemetry')} />
                    <NavItem icon={Terminal} label="TACTICAL RECON" active={isActive('tactical')} onClick={() => handleNav('tactical')} />
                    <NavItem icon={ShieldAlert} label="QUANTUM ANOMALY" active={isActive('anomaly')} onClick={() => handleNav('anomaly')} />
                    
                    <div className="h-3 border-b border-[#1a1f33]/50 mb-3" /> {/* Spacer */}
                    
                    <NavItem icon={Globe} label="CATASTROPHE ENGINE" active={isActive('catastrophe')} onClick={() => handleNav('catastrophe')} />
                    <NavItem icon={Search} label="A.R.E.E. SEARCH" active={isActive('aree', '/aree')} onClick={() => handleNav('aree', '/aree')} />
                    <NavItem icon={Layers} label="AGENT MATRIX" active={isActive('tasks', '/agents')} onClick={() => handleNav('tasks', '/agents')} />
                    <NavItem icon={Database} label="MEMORY CORE" active={isActive('memory', '/memory-os')} onClick={() => handleNav('memory', '/memory-os')} />
                    <NavItem icon={Brain} label="COGNITIVE FABRIC" active={isActive('cognitive', '/cognitive-fabric')} onClick={() => handleNav('cognitive', '/cognitive-fabric')} />
                    <NavItem icon={PlayCircle} label="REGEN LOOP" active={isActive('regen', '/regeneration-loop')} onClick={() => handleNav('regen', '/regeneration-loop')} />
                    <NavItem icon={Bell} label="SECURITY OPS" active={isActive('security', '/security')} onClick={() => handleNav('security', '/security')} />
                    <NavItem icon={Settings} label="INFRASTRUCTURE" active={isActive('infra', '/infrastructure')} onClick={() => handleNav('infra', '/infrastructure')} />
                </div>

                <div className="mt-6 pl-2 pt-6 border-t border-[#1a1f33]/60">
                    <div className="text-[8px] text-gray-500 font-bold uppercase tracking-widest mb-2">SYSTEM STATUS</div>
                    <div className="text-emerald-500 font-black tracking-widest text-lg mb-1">ONLINE</div>
                    <div className="text-[8px] text-gray-400">All systems operational</div>
                    
                    <div className="mt-4 h-10 w-full mb-4">
                       <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={sparklineData}>
                             <Line type="monotone" dataKey="val" stroke="#3b82f6" strokeWidth={1.5} dot={false} />
                          </LineChart>
                       </ResponsiveContainer>
                    </div>

                    <div className="flex justify-between items-center text-[8px] font-mono border-t border-[#1a1f33]/40 pt-3">
                        <div className="flex flex-col"><span className="text-gray-500">UPTIME</span><span className="text-[#e2e8f0]">15D 07:42:19</span></div>
                        <div className="flex flex-col"><span className="text-gray-500">VERSION</span><span className="text-[#e2e8f0]">v2.7.4</span></div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden p-4 md:p-6 lg:p-8 relative bg-[#030610]/20 backdrop-blur-sm">
                <div className="absolute inset-0 bg-[#000000]/40 overflow-hidden -z-10" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(59,130,246,0.15)_0%,transparent_60%)] -z-10" />
                {/* Header Strip inside Main Area */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-black tracking-widest uppercase text-gray-200">SYSTEM OVERVIEW</span>
                            <span className="text-[10px] text-emerald-500 font-bold tracking-widest flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 rounded-full border border-emerald-500/20"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]" /> LIVE</span>
                        </div>
                    </div>

                    {/* Search and Profile */}
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input 
                                type="text" 
                                placeholder="Search system..." 
                                value={searchVal}
                                onChange={(e) => setSearchVal(e.target.value)}
                                className="bg-[#0a0f1c]/80 border border-[#1a1f33] rounded-full py-1.5 pl-9 pr-12 text-xs text-[#e2e8f0] focus:outline-none focus:border-[#3b82f6]/50 w-[250px] font-mono tracking-wider shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] transition-all"
                            />
                            <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-gray-500 bg-[#1a1f33] px-1.5 py-0.5 rounded font-black border border-white/5">Ctrl /</div>
                        </div>
                        <div className="relative cursor-pointer hover:text-white text-gray-400 transition-colors">
                            <Bell size={18} />
                            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#3b82f6] rounded-full flex items-center justify-center text-[7px] text-white font-black shadow-[0_0_8px_#3b82f6]">5</div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-[#1a1f33] border border-[#3b82f6]/50 overflow-hidden cursor-pointer shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=aetheris" alt="user" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>

                {/* Top Stat Strip */}
                <div className="grid grid-cols-6 gap-6 mb-6">
                   <TopStat label="AGENTS" value="12" sub="ACTIVE" />
                   <TopStat label="TASKS" value="84" sub="RUNNING" />
                   <TopStat label="PROCESSES" value="27" sub="ACTIVE" />
                   <TopStat label="MEMORY" value="68%" sub="USAGE" />
                   <TopStat label="CPU" value="73%" sub="LOAD" />
                   <TopStat label="GPU" value="83%" sub="LOAD" />
                </div>
                
                {/* Main scrollable content block */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar pr-2 flex flex-col min-h-0">
                    {location.pathname !== '/' ? (
                        <div className="flex-1 w-full h-full relative z-10 p-0 overflow-y-auto">
                            {children}
                        </div>
                    ) : dashboardWorkspace === 'catastrophe' ? (
                        <div className="flex-1 h-full w-full">
                            <CatastropheSimulator />
                        </div>
                    ) : dashboardWorkspace === 'overview' ? (
                        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[20%_1fr_20%] gap-5 h-auto min-h-full mb-4 pb-12">
                            {/* LEFT COLUMN */}
                        <div className="flex flex-col gap-5 overflow-hidden">
                            <DashboardPanel title="AGENT NETWORK" status="LIVE" className="flex-[1.5]">
                               <div className="flex-1 flex flex-col pt-3 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)] border border-white/[0.02] rounded-md backdrop-blur-md">
                                  <div className="flex-1 relative flex items-center justify-center">
                                     <Network size={64} className="text-[#3b82f6] opacity-30 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                  </div>
                                  <div className="h-16 mt-2 flex flex-col justify-end px-2 pb-2">
                                     <div className="text-[9px] text-gray-500 uppercase tracking-widest font-bold">Network Activity</div>
                                     <div className="text-[22px] font-black text-[#3b82f6] leading-none mb-1">98.7%</div>
                                     <div className="h-8">
                                       <ResponsiveContainer width="100%" height="100%">
                                          <LineChart data={sparklineData}>
                                             <Line type="step" dataKey="val" stroke="#3b82f6" strokeWidth={1} dot={false} />
                                          </LineChart>
                                       </ResponsiveContainer>
                                     </div>
                                  </div>
                               </div>
                            </DashboardPanel>
                            
                            <DashboardPanel title="SYSTEM PERFORMANCE" className="flex-[0.8]">
                               <div className="flex-1 flex flex-col justify-between py-2 gap-2">
                                  <PerfRow label="CPU USAGE" value="73%" color="#3b82f6" data={sparklineData} />
                                  <PerfRow label="GPU USAGE" value="83%" color="#8b5cf6" data={sparklineData} />
                                  <PerfRow label="RAM USAGE" value="68%" color="#f59e0b" data={sparklineData} />
                                  <PerfRow label="DISK USAGE" value="42%" color="#10b981" data={sparklineData} />
                               </div>
                            </DashboardPanel>

                            <DashboardPanel title="REAL-TIME ACTIVITY" className="flex-[0.8]">
                               <div className="flex h-full items-center justify-center pt-2 gap-4">
                                  <div className="flex flex-col gap-1.5 text-[9px] flex-1 font-mono tracking-widest text-gray-500">
                                     <div className="flex justify-between"><span>NEW YORK</span><span className="text-[#3b82f6]">92</span></div>
                                     <div className="flex justify-between"><span>LONDON</span><span className="text-[#3b82f6]">78</span></div>
                                     <div className="flex justify-between"><span>SINGAPORE</span><span className="text-[#3b82f6]">61</span></div>
                                     <div className="flex justify-between"><span>TOKYO</span><span className="text-[#3b82f6]">85</span></div>
                                     <div className="flex justify-between"><span>SYDNEY</span><span className="text-[#3b82f6]">48</span></div>
                                     <div className="text-[8px] text-[#3b82f6] mt-2 cursor-pointer hover:text-white transition-colors">VIEW FULL MAP →</div>
                                  </div>
                                  <div className="flex-[1.5] h-full flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.1)_0%,transparent_100%)] rounded border border-white/5 relative">
                                     <div className="absolute inset-0 bg-[#3b82f6] opacity-10" style={{ maskImage: 'radial-gradient(circle, black, transparent 70%)', WebkitMaskImage: 'radial-gradient(circle, black, transparent 70%)' }}></div>
                                  </div>
                               </div>
                            </DashboardPanel>
                        </div>

                        {/* CENTER COLUMN: NVIDIA MULTICOUCHE LAYER 12K COMPUTE ENGINE & BRAIN VIBE & ORCHESTRATOR */}
                        <div className="flex flex-col gap-5 overflow-y-auto custom-scrollbar relative">
                            <NvidiaBrainEngine />
                            <DashboardPanel title="AI ORCHESTRATOR" className="flex-[0.8] min-h-[300px]">
                                <div className="flex flex-col gap-3 p-2">
                                    <div className="text-[9px] text-gray-500 font-bold tracking-widest">MODEL ROUTING ENGINE</div>
                                    <div className="flex gap-2">
                                        <button className="flex-1 bg-[#1a1f33] border border-[#3b82f6]/50 rounded py-2 text-[10px] font-bold text-white hover:bg-[#3b82f6]/20 transition-all">FAST (FLASH)</button>
                                        <button className="flex-1 bg-[#1a1f33] border border-transparent rounded py-2 text-[10px] font-bold text-gray-500 hover:text-white transition-all">EXECUTIVE (PRO)</button>
                                    </div>
                                    <textarea 
                                        className="w-full h-16 bg-[#0a0f1c] border border-white/10 rounded p-2 text-[10px] text-gray-300 font-mono focus:border-[#3b82f6]/50 focus:outline-none" 
                                        placeholder="Enter inference prompt..."
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                    ></textarea>
                                    <button 
                                        onClick={handleOrchestrate}
                                        className="w-full bg-[#3b82f6] text-white py-2 rounded font-black text-[10px] tracking-widest hover:bg-[#3b82f6]/80 transition-all"
                                    >
                                        {loading ? "ROUTING..." : "ROUTE INFERENCE"}
                                    </button>
                                    {result && (
                                        <div className="mt-2 p-2 bg-[#0a0f1c] border border-[#3b82f6]/30 rounded text-[10px] text-gray-300 font-mono max-h-32 overflow-y-auto">
                                            <p className="text-[#00f0ff] mb-1">Model: {result.modelUsed}</p>
                                            <p>{result.response}</p>
                                        </div>
                                    )}
                                </div>
                            </DashboardPanel>
                            {/* NEW PANELS FOR ADVANCED ARCHITECTURE */}
                            <DashboardPanel title="MULTI-REGION FAILOVER (ACTIVE-ACTIVE)" status="SYNCED" className="flex-[0.5] min-h-[150px]">
                               <div className="flex flex-col gap-2 p-1 font-mono text-[9px]">
                                  <div className="flex justify-between"><span>REGION: CA-CENTRAL (MASTER)</span><span className="text-emerald-400">ACTIVE</span></div>
                                  <div className="flex justify-between"><span>REGION: US-EAST-1 (SYNC)</span><span className="text-emerald-400">ACTIVE</span></div>
                                  <div className="flex justify-between"><span>DATASYNC LATENCY</span><span className="text-[#00f0ff]">1.4ms</span></div>
                               </div>
                            </DashboardPanel>
                            <DashboardPanel title="APACHE FLINK STREAM ANOMALY" status="MONITORING" className="flex-[0.5] min-h-[150px]">
                               <div className="text-[9px] text-gray-500 font-bold p-1">STREAMING ENGINE: FLINK_CLUSTER_01</div>
                               <div className="flex items-center gap-2 p-1 text-[10px]">
                                  <span className="animate-pulse text-red-500">●</span> Detecting...
                               </div>
                            </DashboardPanel>
                            <DashboardPanel title="EVOLUTION CENTER" className="flex-[0.5] min-h-[200px]">
                               <EvolutionCenter />
                            </DashboardPanel>
                            <DashboardPanel title="SOVEREIGN NODE THROUGHPUT HEATMAP" className="flex-[0.5] min-h-[200px]">
                               <HeatmapWidget />
                            </DashboardPanel>

                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="flex flex-col gap-5 overflow-hidden">
                            <DashboardPanel title="ACTIVE TASKS" className="flex-1">
                               <div className="flex-1 flex flex-col justify-between pt-2">
                                   <TaskRow label="Build AI Model" progress={78} color="bg-[#3b82f6]" />
                                   <TaskRow label="Data Analysis" progress={64} color="bg-[#f59e0b]" />
                                   <TaskRow label="Code Generation" progress={92} color="bg-[#3b82f6]" />
                                   <TaskRow label="Web Research" progress={45} color="bg-[#f59e0b]" />
                                   <TaskRow label="System Training" progress={71} color="bg-[#3b82f6]" />
                               </div>
                            </DashboardPanel>
                            <DashboardPanel title="SYSTEM ALERTS" status="LIVE" className="flex-1">
                               <div className="flex-1 flex flex-col justify-between pt-2">
                                   <AlertRow label="High CPU Load" time="23:46" level="WARNING" color="bg-yellow-500" />
                                   <AlertRow label="GPU Temperature" time="23:45" level="HIGH" color="bg-red-500" />
                                   <AlertRow label="Memory Overflow" time="23:44" level="CRITICAL" color="bg-red-600" />
                                   <AlertRow label="Agent Failure" time="23:43" level="WARNING" color="bg-yellow-500" />
                                   <div className="text-[8px] text-[#3b82f6] tracking-widest font-bold text-center w-full py-1.5 border border-[#3b82f6]/20 rounded cursor-pointer hover:bg-[#3b82f6]/10 mt-2">VIEW ALL ALERTS →</div>
                               </div>
                            </DashboardPanel>

                            <DashboardPanel title="MEMORY CORE" className="flex-1">
                               <div className="flex flex-col h-full pt-2">
                                   <div className="flex-1 flex items-center justify-center relative">
                                       <div className="w-24 h-20 opacity-80 text-[#3b82f6] scale-[0.9]"><HolographicBrain /></div>
                                   </div>
                                   <div className="mt-2">
                                       <div className="text-[8px] text-gray-500 tracking-widest font-bold">MEMORY USAGE</div>
                                       <div className="text-xl font-black text-[#3b82f6] leading-none mb-1">68%</div>
                                       <div className="flex justify-between items-end text-[8px] text-gray-400 mb-1.5 font-mono tracking-widest">
                                           <span>CAPACITY</span>
                                           <span>12.4 TB / 18 TB</span>
                                       </div>
                                       <div className="w-full bg-[#1a1f33] h-[4px] rounded-full overflow-hidden">
                                           <div className="h-full bg-[#3b82f6] shadow-[0_0_10px_#3b82f6]" style={{ width: '68%' }} />
                                       </div>
                                   </div>
                               </div>
                            </DashboardPanel>

                            <DashboardPanel title="SYSTEM LOGS" status="LIVE" className="flex-[1.5]">
                               <div className="flex flex-col h-full pt-3 text-[9px] font-mono tracking-widest space-y-2">
                                   <div className="flex-1 overflow-auto custom-scrollbar flex flex-col gap-2 opacity-80">
                                       <div className="flex gap-2"><span className="text-gray-500 whitespace-nowrap">23:47:01</span><span className="text-[#3b82f6] break-all">[INFO] System boot completed</span></div>
                                       <div className="flex gap-2"><span className="text-gray-500 whitespace-nowrap">23:47:02</span><span className="text-[#3b82f6] break-all">[INFO] All agents initialized</span></div>
                                       <div className="flex gap-2"><span className="text-gray-500 whitespace-nowrap">23:47:03</span><span className="text-yellow-500 break-all">[WARNING] High CPU usage detected</span></div>
                                       <div className="flex gap-2"><span className="text-gray-500 whitespace-nowrap">23:47:04</span><span className="text-[#3b82f6] break-all">[INFO] Code generation task started</span></div>
                                       <div className="flex gap-2"><span className="text-gray-500 whitespace-nowrap">23:47:05</span><span className="text-[#3b82f6] break-all">[INFO] Data analysis in progress</span></div>
                                       <div className="flex gap-2"><span className="text-gray-500 whitespace-nowrap">23:47:06</span><span className="text-red-500 break-all">[ERROR] Memory usage critical</span></div>
                                   </div>
                                   <div className="pt-2 text-[8px] text-[#3b82f6] text-right cursor-pointer hover:text-white transition-colors">VIEW FULL LOGS →</div>
                               </div>
                            </DashboardPanel>
                        </div>
                        </div>
                    ) : (
                        <div className="flex-1 w-full h-full relative z-10 p-0 overflow-y-auto">
                            {children}
                        </div>
                    )}

                    {/* Bottom Strip Actions */}
                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] tracking-widest font-bold">
                        <div className="flex items-center gap-3">
                           <button className="flex items-center gap-1.5 text-[#3b82f6] bg-[#3b82f6]/10 border border-[#3b82f6]/30 px-3 py-2 rounded shadow-[0_0_15px_rgba(59,130,246,0.15)] hover:bg-[#3b82f6]/20 transition-colors">
                              <Zap size={12} fill="currentColor" /> QUICK ACTIONS
                           </button>
                           <button className="flex items-center gap-1.5 text-gray-300 border border-[#1a1f33] bg-[#0a0f1c]/50 px-3 py-2 rounded hover:bg-white/5 hover:text-white transition-colors">
                              <PlayCircle size={12} className="text-[#3b82f6]" /> DEPLOY AGENT
                           </button>
                           <button className="flex items-center gap-1.5 text-gray-300 border border-[#1a1f33] bg-[#0a0f1c]/50 px-3 py-2 rounded hover:bg-white/5 hover:text-white transition-colors">
                              <span className="text-[#3b82f6] font-black text-sm leading-none flex items-center pb-0.5">+</span> NEW TASK
                           </button>
                           <button className="flex items-center gap-1.5 text-gray-300 border border-[#1a1f33] bg-[#0a0f1c]/50 px-3 py-2 rounded hover:bg-white/5 hover:text-white transition-colors">
                              <Eye size={12} className="text-gray-400" /> SYSTEM SCAN
                           </button>
                           <button className="flex items-center gap-1.5 text-gray-300 border border-[#1a1f33] bg-[#0a0f1c]/50 px-3 py-2 rounded hover:bg-white/5 hover:text-white transition-colors">
                              <Network size={12} className="text-gray-400" /> OPTIMIZE
                           </button>
                           <button className="flex items-center gap-1.5 text-red-400 border border-red-500/30 bg-red-500/10 px-3 py-2 rounded hover:bg-red-500/20 transition-colors">
                              <ShieldAlert size={12} /> EMERGENCY STOP
                           </button>
                        </div>

                        <div className="flex items-center gap-8 font-mono font-normal">
                            <div className="flex items-center gap-3">
                               <span className="text-gray-500">NETWORK</span>
                               <span className="text-[#3b82f6] text-xs font-bold">1.2 Gbps</span>
                               <Activity size={14} className="text-[#3b82f6]" />
                            </div>
                            <div className="flex items-center gap-3">
                               <span className="text-gray-500">LATENCY</span>
                               <span className="text-emerald-500 text-xs font-bold">18 ms</span>
                               <Activity size={14} className="text-emerald-500" />
                            </div>
                            <div className="flex items-center gap-2 border-l border-white/5 pl-6 text-[#10b981]">
                               <Lock size={12} className="text-emerald-500 font-bold" />
                               <span className="font-bold tracking-widest text-[9px] uppercase">Secure Connection</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

function NavItem({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick?: () => void }) {
    return (
        <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-all font-bold tracking-widest text-[10px] ${
            active ? "bg-[linear-gradient(90deg,rgba(59,130,246,0.15)_0%,transparent_100%)] text-[#3b82f6] border-l-2 border-[#3b82f6] pl-4 shadow-[inset_20px_0_20px_-20px_rgba(59,130,246,0.3)]" : "text-gray-400 hover:bg-white/5 hover:text-white"
        }`}>
            <Icon size={14} className={active ? "text-[#3b82f6]" : "opacity-60"} />
            {label}
        </button>
    )
}

function TopStat({ label, value, sub }: { label: string, value: string, sub: string }) {
    return (
        <div className="flex flex-col border-r border-[#1a1f33]/60 pr-4 last:border-0 relative group">
            <div className="absolute inset-0 bg-[#3b82f6]/5 opacity-0 group-hover:opacity-100 transition-opacity blur-[10px] rounded" />
            <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">{label}</span>
            <span className="text-[28px] font-black text-[#e2e8f0] leading-none my-1 tracking-tight">{value}</span>
            <span className="text-[9px] text-[#3b82f6] uppercase tracking-widest font-mono font-bold mt-1 px-1 py-0.5 rounded">{sub}</span>
        </div>
    );
}

function DashboardPanel({ title, children, status, className = "", expandable = true }: { title: string, children: React.ReactNode, status?: string, className?: string, expandable?: boolean }) {
    const [isExpanded, setIsExpanded] = useState(false);
    
    const baseClasses = `border border-[#1a1f33]/80 bg-[#0a0f1c]/70 backdrop-blur-sm rounded-xl p-3.5 flex flex-col relative shadow-[inset_0_2px_15px_rgba(255,255,255,0.02)] transition-all duration-300`;

    if (isExpanded) {
        return (
            <>
                <div className={`${baseClasses} ${className} opacity-20 pointer-events-none grayscale`} />
                <div className="fixed inset-0 z-[100] p-4 md:p-8 lg:p-16 xl:p-24 flex items-center justify-center bg-[#030610]/95 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className={`${baseClasses} w-full h-full border-[#3b82f6]/40 shadow-[0_0_80px_rgba(59,130,246,0.15),inset_0_2px_40px_rgba(255,255,255,0.05)] transform scale-100 flex flex-col animate-in zoom-in-95 duration-500 overflow-hidden`}>
                       
                       <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.1)_0%,transparent_60%)] pointer-events-none -z-10" />
                       
                       <div className="flex justify-between items-center border-b border-[#3b82f6]/30 pb-4 mb-4 relative z-10 px-2 pt-2">
                           <span className="text-xl md:text-2xl font-black uppercase tracking-[0.2em] text-[#e2e8f0] drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{title}</span>
                           <div className="flex items-center gap-4">
                               {status && (
                                   <span className="text-xs text-emerald-500 tracking-widest font-black flex items-center gap-2 font-mono bg-emerald-500/10 px-3 py-1.5 rounded border border-emerald-500/30">
                                      <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" /> {status}
                                   </span>
                               )}
                               <button onClick={() => setIsExpanded(false)} className="text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 p-2.5 rounded transition-all border border-transparent hover:border-white/10">
                                   <Minimize2 size={20} />
                               </button>
                           </div>
                       </div>
                       <div className="relative z-10 flex-1 flex flex-col overflow-y-auto overflow-x-hidden custom-scrollbar p-2 min-h-0">
                           {children}
                       </div>
                    </div>
                </div>
            </>
        );
    }

    return (
        <div className={`${baseClasses} overflow-hidden ${className}`}>
           <div className="flex justify-between items-center border-b border-[#1a1f33] pb-2.5 mb-2.5 relative z-10">
               <span className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-300">{title}</span>
               <div className="flex items-center gap-2">
                   {status && (
                       <span className="text-[8px] text-emerald-500 tracking-widest font-black flex items-center gap-1.5 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_5px_#10b981]" /> {status}
                       </span>
                   )}
                   {expandable && (
                       <button onClick={() => setIsExpanded(true)} className="text-gray-500 hover:text-[#3b82f6] transition-colors p-1 bg-white/5 rounded hover:bg-[#3b82f6]/20">
                           <Maximize2 size={12} />
                       </button>
                   )}
               </div>
           </div>
           <div className="relative z-10 flex-1 flex flex-col min-h-0">{children}</div>
        </div>
    );
}

function PerfRow({ label, value, color, data }: { label: string, value: string, color: string, data: any[] }) {
    return (
        <div className="flex items-center justify-between text-[9px] font-mono tracking-widest gap-3">
            <div className="w-[70px] text-gray-400">{label}</div>
            <div className="w-10 font-bold text-right" style={{ color }}>{value}</div>
            <div className="flex-1 h-3 flex items-center">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                     <Line type="basis" dataKey="val" stroke={color} strokeWidth={1} dot={false} strokeOpacity={0.8} />
                  </LineChart>
               </ResponsiveContainer>
            </div>
        </div>
    );
}

function TaskRow({ label, progress, color }: { label: string, progress: number, color: string }) {
    return (
        <div className="flex flex-col gap-1.5 text-[9px] tracking-widest font-bold">
           <div className="flex justify-between items-center">
              <span className="text-gray-300 flex items-center gap-2"><PlayCircle size={10} className="text-[#3b82f6]" /> {label}</span>
              <span className="text-[#3b82f6] font-mono">{progress}%</span>
           </div>
           <div className="h-[3px] bg-[#1a1f33] rounded-full overflow-hidden">
              <div className={`h-full ${color} shadow-[0_0_10px_currentColor]`} style={{ width: `${progress}%` }} />
           </div>
        </div>
    );
}

function AlertRow({ label, time, level, color }: { label: string, time: string, level: string, color: string }) {
    return (
        <div className="flex items-center justify-between text-[9px] font-mono tracking-widest mb-1 pb-1 border-b border-[#1a1f33]/50 last:border-0 last:mb-0 last:pb-0">
            <div className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${color}`} />
                <span className="text-gray-300">{label}</span>
            </div>
            <div className="flex items-center gap-2">
                <span className={`px-1.5 py-0.5 rounded text-[8px] font-black ${color.replace('bg-', 'text-')} bg-current/10 border border-current/20`}>{level}</span>
                <span className="text-gray-500">{time}</span>
            </div>
        </div>
    );
}
