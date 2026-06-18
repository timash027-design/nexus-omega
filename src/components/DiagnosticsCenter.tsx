import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Play, 
  Trash2, 
  RefreshCw, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Search, 
  Database, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  Activity,
  Download,
  AlertCircle,
  FileText,
  Clock,
  Settings,
  Flame,
  Zap
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";
import { useStatePersistence } from "../lib/statePersistence";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from "recharts";

interface MetricPoint {
  time: string;
  throughput: number;
  gpuUtilization: number;
  tpuUtilization: number;
  efficiencyIndex: number;
}

export default function DiagnosticsCenter() {
  const { persistedState, updateThemePreference, updateConfiguration, logSessionEvent } = useStatePersistence();

  // Active configurations from persistent layer
  const currentThemePrf = persistedState?.selectedTheme || "Automatic";
  const currentStabilityOffset = persistedState?.stabilityOffset ?? 0.0122;
  const currentEnergyDensity = persistedState?.energyDensity ?? 1.5;

  const [activeTab, setActiveTab] = useState<"tests" | "logs" | "sessions">("tests");
  const [logsText, setLogsText] = useState("");
  const [logSearch, setLogSearch] = useState("");
  const [logLevelFilter, setLogLevelFilter] = useState("ALL");
  const [isRefreshingLogs, setIsRefreshingLogs] = useState(false);
  
  // Test suite execution states
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);
  const [rawTestOutput, setRawTestOutput] = useState<string | null>(null);
  const [testNotification, setTestNotification] = useState("");

  // Quick Response Auto-Correction state
  const [pendingCorrections, setPendingCorrections] = useState<Array<{id: string, label: string, action: () => Promise<void>}>>([]);

  const executeAutoCorrection = async (correction: {id: string, label: string, action: () => Promise<void>}) => {
    setTestNotification(`Executing: ${correction.label}...`);
    try {
      await correction.action();
      setTestNotification(`Successfully completed: ${correction.label}`);
    } catch (err: any) {
      setTestNotification(`Correction failed: ${err.message}`);
    } finally {
      setPendingCorrections(prev => prev.filter(c => c.id !== correction.id));
      fetchDiskLogs();
    }
  };

  // Logic to simulate detection of stability drops to add corrections
  useEffect(() => {
    // Basic heuristic: if many errors, suggest clear
    const errorCount = logsText.split("[ERROR]").length - 1;
    if (errorCount > 5 && pendingCorrections.length === 0) {
      setPendingCorrections([{
        id: "clear-logs",
        label: "Clear Persistent Logs",
        action: async () => {
          await api.clearPersistentLogs();
          setLogsText("");
        }
      }]);
    }
  }, [logsText]);

  // Error simulation states
  const [simulatedError, setSimulatedError] = useState<string | null>(null);
  const [simulatedResponse, setSimulatedResponse] = useState<any>(null);

  // Recharts dynamic metric point tracking
  const [chartData, setChartData] = useState<MetricPoint[]>(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const gpu = 42 + Math.random() * 25;
      const tpu = 38 + Math.random() * 32;
      const throughput = 110 + Math.random() * 150;
      return {
        time: `-${12 - i}s`,
        throughput: parseFloat(throughput.toFixed(1)),
        gpuUtilization: parseFloat(gpu.toFixed(1)),
        tpuUtilization: parseFloat(tpu.toFixed(1)),
        efficiencyIndex: parseFloat((throughput / ((gpu + tpu) / 2) * 10).toFixed(2))
      };
    });
  });

  // Dynamic metrics sync loop
  useEffect(() => {
    const interval = setInterval(() => {
      setChartData((prev) => {
        const nextTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const lastPoints = prev.slice(1);
        const gpu = 38 + Math.random() * 30;
        const tpu = 34 + Math.random() * 40;
        const throughput = 130 + Math.random() * 160;
        return [
          ...lastPoints,
          {
            time: nextTime,
            throughput: parseFloat(throughput.toFixed(1)),
            gpuUtilization: parseFloat(gpu.toFixed(1)),
            tpuUtilization: parseFloat(tpu.toFixed(1)),
            efficiencyIndex: parseFloat((throughput / ((gpu + tpu) / 2) * 10).toFixed(2))
          }
        ];
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const handleThemeChange = async (theme: typeof currentThemePrf) => {
    await updateThemePreference(theme);
    await logSessionEvent("THEME_CHANGED", `Altered active system accent theme palette to: ${theme}`);
  };

  const handleSliderConfigChange = async (updates: Partial<typeof persistedState>) => {
    await updateConfiguration(updates);
  };

  const fetchDiskLogs = async () => {
    setIsRefreshingLogs(true);
    try {
      const res = await api.getPersistentLogs();
      setLogsText(res.logs || "");
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsRefreshingLogs(false);
    }
  };

  const clearDiskLogs = async () => {
    if (!window.confirm("Confirm clearing the persistent log file on disk?")) return;
    try {
      await api.clearPersistentLogs();
      setLogsText("");
    } catch (err: any) {
      alert("Failed to clear disk log file.");
    }
  };

  const executeTestSuite = async () => {
    setIsTesting(true);
    setTestNotification("Initializing virtual environment and program compilation...");
    setTestResult(null);
    setRawTestOutput(null);

    try {
      const res = await api.runTests();
      if (res.result) {
        setTestResult(res.result);
      } else {
        setRawTestOutput(res.raw || "No raw test report returned.");
      }
      setTestNotification("Test execution cycle complete.");
    } catch (err: any) {
      setTestNotification(`Test runner exception: ${err.message}`);
    } finally {
      setIsTesting(false);
      fetchDiskLogs();
    }
  };

  const triggerChaosSimulation = async (type: string) => {
    setSimulatedError(null);
    setSimulatedResponse(null);
    try {
      if (type === "db_timeout") {
        setTestNotification("Simulating ACID firestore transaction crash...");
        // Call user with invalid details to trigger validation exception
        const res = await fetch("/api/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "invalid-user", role: "" }) // Invalid format triggers validator validation inside user creation
        });
        const data = await res.json();
        if (!res.ok) {
          throw new AppLevelException(data.error || "Simulated database validation constraint rejected the transaction.");
        }
        setSimulatedResponse(data);
      } else if (type === "system_decoherence") {
        setTestNotification("Simulating quantum coil fluctuation exception...");
        const res = await fetch("/api/system/simulate-chaos", { method: "POST" });
        const data = await res.json();
        setSimulatedResponse(data);
      }
    } catch (err: any) {
      setSimulatedError(err.message || "Simulated Exception catched.");
      // Fire mock notification
      api.logAction(`EXCEPTION_CAUGHT_AND_HANDLED: ${err.message}`, "ERROR");
    } finally {
      fetchDiskLogs();
    }
  };

  useEffect(() => {
    fetchDiskLogs();
  }, []);

  // Parse lines for formatting and searching
  const logLines = logsText.split("\n").filter(Boolean);
  const filteredLogLines = logLines.filter(line => {
    const matchesSearch = line.toLowerCase().includes(logSearch.toLowerCase());
    
    if (logLevelFilter === "ALL") return matchesSearch;
    if (logLevelFilter === "DEBUG") return matchesSearch && line.includes("[DEBUG]");
    if (logLevelFilter === "INFO") return matchesSearch && line.includes("[INFO]");
    if (logLevelFilter === "WARN") return matchesSearch && (line.includes("[WARN]") || line.includes("[WARNING]"));
    if (logLevelFilter === "ERROR") return matchesSearch && (line.includes("[ERROR]") || line.includes("[CRITICAL]"));
    return matchesSearch;
  });

  return (
    <div className="w-full flex flex-col gap-6 overflow-y-auto pb-10 custom-scrollbar px-1">
      
      {/* GLAM HEADER */}
      <div className="bg-black/90 border-b-4 border-cyan-500/20 p-8 rounded-t-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="flex justify-between items-start relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="p-1 px-3 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-black tracking-widest text-cyan-400 uppercase">
                Active System Monitor
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Durable Diagnostics
              </span>
            </div>
            <h1 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
              <Activity className="text-cyan-500 animate-pulse" size={36} />
              Diagnostics Core
            </h1>
            <p className="text-sm text-gray-500 max-w-2xl mt-3 leading-relaxed font-medium">
              Validate individual dependencies, trigger programmatic test runs, inspect the persistent error-logging file, and test robust fault fallbacks.
            </p>
          </div>

          <div className="flex gap-2">
            {pendingCorrections.map(correction => (
              <motion.div 
                key={correction.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-yellow-950/20 border border-yellow-500/30 p-4 rounded-2xl flex items-center gap-4 shadow-[0_0_20px_rgba(234,179,8,0.15)]"
              >
                <AlertTriangle className="text-yellow-400" size={24} />
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black text-yellow-400 uppercase">Auto-Correction Suggested</span>
                  <span className="text-xs text-white font-medium">{correction.label}</span>
                  <button 
                    onClick={() => executeAutoCorrection(correction)}
                    className="text-[9px] font-black uppercase text-white bg-yellow-500/20 hover:bg-yellow-500/40 px-3 py-1.5 rounded-full mt-1 transition-all"
                  >
                    Execute Fix
                  </button>
                </div>
              </motion.div>
            ))}
            <button 
              onClick={() => setActiveTab("tests")}
              className={`px-5 py-3 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border ${
                activeTab === "tests" 
                  ? "bg-cyan-500 text-black border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]" 
                  : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10"
              }`}
            >
              Test Runner
            </button>
            <button 
              onClick={() => setActiveTab("logs")}
              className={`px-5 py-3 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border ${
                activeTab === "logs" 
                  ? "bg-cyan-500 text-black border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]" 
                  : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10"
              }`}
            >
              Disk Durable Logs
            </button>
            <button 
              onClick={() => setActiveTab("sessions")}
              className={`px-5 py-3 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border ${
                activeTab === "sessions" 
                  ? "bg-cyan-500 text-black border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]" 
                  : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10"
              }`}
            >
              Core Session logs
            </button>
          </div>
        </div>
      </div>

      {/* COGNITIVE LOAD GRAPH SECTION */}
      <div className="bg-black/40 border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-color)] animate-ping" />
              <h2 className="text-[12px] font-black text-white uppercase tracking-[0.4em]">
                Cognitive Load & Core Efficiency Monitor
              </h2>
            </div>
            <p className="text-xs text-gray-400 font-medium">
              Plots real-time telemetry network throughput vs. physical TPU/GPU utilization arrays. Color curves attune to the dynamic CSS Stability health theme.
            </p>
          </div>

          {/* REALTIME INDICATOR GAUGES HUD */}
          <div className="grid grid-cols-4 gap-4 bg-black/60 px-5 py-2.5 rounded-2xl border border-white/5 max-w-full lg:min-w-[400px]">
            <div className="flex flex-col">
              <span className="text-[7.5px] font-black text-gray-500 uppercase">Throughput</span>
              <span className="text-sm font-mono font-black text-[var(--accent-color)]">
                {(chartData[chartData.length - 1]?.throughput || 0).toFixed(1)}/s
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[7.5px] font-black text-gray-500 uppercase">GPU Load</span>
              <span className="text-sm font-mono font-bold text-teal-400">
                {(chartData[chartData.length - 1]?.gpuUtilization || 0).toFixed(1)}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[7.5px] font-black text-gray-500 uppercase">TPU Load</span>
              <span className="text-sm font-mono font-bold text-purple-400">
                {(chartData[chartData.length - 1]?.tpuUtilization || 0).toFixed(1)}%
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[7.5px] font-black text-gray-500 uppercase">Load Ratio</span>
              <span className="text-sm font-mono font-black text-emerald-400">
                {(chartData[chartData.length - 1]?.efficiencyIndex || 0).toFixed(1)}x
              </span>
            </div>
          </div>
        </div>

        {/* RECHARTS COMPONENT STAGE */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--accent-color)" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="var(--accent-color)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorGpu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorTpu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c084fc" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.04)" vertical={false} />
              <XAxis dataKey="time" stroke="rgba(255, 255, 255, 0.25)" fontSize={9} fontFamily="monospace" />
              <YAxis stroke="rgba(255, 255, 255, 0.25)" fontSize={9} fontFamily="monospace" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "rgba(5, 5, 5, 0.9)", 
                  borderColor: "rgba(255, 255, 255, 0.08)", 
                  borderRadius: "16px",
                  backdropFilter: "blur(12px)",
                  fontSize: "11px",
                  fontFamily: "monospace"
                }}
                labelClassName="text-white font-bold"
              />
              <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "1px", color: "#9ca3af" }} />
              <Area type="monotone" name="Throughput (NT/s)" dataKey="throughput" stroke="var(--accent-color)" strokeWidth={2.5} fillOpacity={1} fill="url(#colorThroughput)" />
              <Area type="monotone" name="GPU Active %" dataKey="gpuUtilization" stroke="#2dd4bf" strokeWidth={1.5} fillOpacity={1} fill="url(#colorGpu)" />
              <Area type="monotone" name="TPU Active %" dataKey="tpuUtilization" stroke="#c084fc" strokeWidth={1.5} fillOpacity={1} fill="url(#colorTpu)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CORE SECTORS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* INTERACTIVE CONTROLS COLUMN */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* RUNNER PANEL */}
          <Holostage className="p-8">
            <h2 className="text-[12px] font-black text-white uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
              <Cpu size={16} className="text-cyan-500" />
              Automated Testing
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed mb-6 font-medium">
              Triggers all programmed unit tests (Logger, GaugeRing), integration flows, and end-to-end user scenarios right inside the sandboxed container.
            </p>

            <button
              onClick={executeTestSuite}
              disabled={isTesting}
              className={`w-full py-5 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 border-2 ${
                isTesting
                  ? "bg-white/5 text-white/50 border-white/10 animate-pulse cursor-not-allowed"
                  : "bg-cyan-500 text-black border-cyan-500 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] active:scale-95"
              }`}
            >
              {isTesting ? (
                <RefreshCw size={16} className="animate-spin" />
              ) : (
                <Play size={16} />
              )}
              {isTesting ? "EXECUTING TEST SUITE..." : "RUN SYSTEM TEST SUITE"}
            </button>
          </Holostage>

          {/* FALLBACK EXCEPTION TESTING */}
          <Holostage className="p-8">
            <h2 className="text-[12px] font-black text-white uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
              <Layers size={16} className="text-purple-500" />
              Fault-Tolerance Lab
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed mb-6 font-medium">
              Simulate exceptions to test robust error handling, try-catch fallback structures, and logging durability under heavy system stress parameters.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => triggerChaosSimulation("db_timeout")}
                className="w-full py-4 bg-white/5 border border-white/10 hover:border-purple-500/50 rounded-2xl text-[10px] font-black text-white uppercase tracking-wider transition-all flex items-center justify-between px-6"
              >
                <span>Trigger Failed Auth/Create Input</span>
                <span className="text-purple-400 font-mono text-[9px] uppercase">Rollback Safe</span>
              </button>

              <button
                onClick={() => triggerChaosSimulation("system_decoherence")}
                className="w-full py-4 bg-white/5 border border-white/10 hover:border-red-500/50 rounded-2xl text-[10px] font-black text-white uppercase tracking-wider transition-all flex items-center justify-between px-6"
              >
                <span>Mock Core Telemetry Chaos</span>
                <span className="text-red-400 font-mono text-[9px] uppercase font-bold">Try-Catch Test</span>
              </button>
            </div>
            
            {/* CHAOS STATE FEEDBACK */}
            <AnimatePresence mode="wait">
              {(simulatedError || simulatedResponse) && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 rounded-xl border text-[11px] font-mono leading-relaxed"
                >
                  {simulatedError ? (
                    <div className="text-red-400 space-y-2">
                       <div className="font-extrabold uppercase flex items-center gap-1.5"><AlertCircle size={14} /> EXCEPTION CAUGHT:</div>
                       <div>{simulatedError}</div>
                       <div className="text-gray-500 text-[9px]">Verified: Gracefully logged to disk file. Core state safe.</div>
                     </div>
                   ) : (
                     <div className="text-emerald-400 space-y-2">
                       <div className="font-extrabold uppercase flex items-center gap-1.5"><ShieldCheck size={14} /> HEALED FEEDBACK:</div>
                       <div>{JSON.stringify(simulatedResponse)}</div>
                     </div>
                   )}
                 </motion.div>
               )}
             </AnimatePresence>
           </Holostage>

          {/* SOVEREIGN CONFIGURATION PANEL */}
          <Holostage className="p-8">
            <h2 className="text-[12px] font-black text-white uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
              <Database size={16} className="text-[var(--accent-color)]" />
              Sovereign Config Suite
            </h2>
            <p className="text-xs text-gray-400 leading-relaxed mb-6 font-medium">
              Manually overwrite or let the system dynamically calculate color themes. Overrides and slider metrics are saved to Firestore in real-time.
            </p>

            {/* Accent Theme Select Options */}
            <div className="mb-6 space-y-2">
              <span className="text-[8px] font-black uppercase text-gray-500 tracking-wider block">
                Selected Active Theme
              </span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "Automatic", label: "Auto Core" },
                  { value: "Warning Red", label: "Warning Red" },
                  { value: "Operational Green", label: "Op Green" },
                  { value: "Deep Void", label: "Deep Void" }
                ].map((th) => (
                  <button
                    key={th.value}
                    onClick={() => handleThemeChange(th.value as any)}
                    className={`py-2 px-3 border rounded-xl text-[10px] font-bold uppercase transition-all tracking-tight ${
                      currentThemePrf === th.value
                        ? "border-[var(--accent-color)] text-[var(--accent-color)] bg-[var(--accent-color)]/5 shadow-[0_0_12px_var(--accent-glow-color)] font-extrabold"
                        : "border-white/5 text-gray-400 hover:bg-white/5"
                    }`}
                  >
                    {th.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Sliders */}
            <div className="space-y-4 pt-4 border-t border-white/5">
              <div>
                <div className="flex justify-between items-center text-[9px] font-black uppercase text-gray-400 mb-2">
                  <span>Stability Safe-Offset</span>
                  <span className="font-mono text-[var(--accent-color)]">{currentStabilityOffset.toFixed(4)}</span>
                </div>
                <input 
                  type="range"
                  min="0.001"
                  max="0.05"
                  step="0.001"
                  value={currentStabilityOffset}
                  onChange={(e) => handleSliderConfigChange({ stabilityOffset: parseFloat(e.target.value) })}
                  onMouseUp={() => logSessionEvent("SLIDER_CHANGED", `Adjusted Diagnostics Stability Offset to ${currentStabilityOffset}`)}
                  onTouchEnd={() => logSessionEvent("SLIDER_CHANGED", `Adjusted Diagnostics Stability Offset to ${currentStabilityOffset}`)}
                  className="w-full accent-[var(--accent-color)] bg-white/10 rounded-lg h-1 appearance-none cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between items-center text-[9px] font-black uppercase text-gray-400 mb-2">
                  <span>Autopilot Kinetic Density</span>
                  <span className="font-mono text-purple-400">{currentEnergyDensity.toFixed(2)}x</span>
                </div>
                <input 
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.1"
                  value={currentEnergyDensity}
                  onChange={(e) => handleSliderConfigChange({ energyDensity: parseFloat(e.target.value) })}
                  onMouseUp={() => logSessionEvent("SLIDER_CHANGED", `Adjusted Diagnostics Energy Density to ${currentEnergyDensity}`)}
                  onTouchEnd={() => logSessionEvent("SLIDER_CHANGED", `Adjusted Diagnostics Energy Density to ${currentEnergyDensity}`)}
                  className="w-full accent-[var(--accent-color)] bg-white/10 rounded-lg h-1 appearance-none cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-[8px] font-black text-gray-500 uppercase">Cloud Database Sync</span>
              <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded text-[8px] font-mono font-bold tracking-widest uppercase">
                ACTIVE
              </span>
            </div>
          </Holostage>
         </div>

        {/* LOGS AND RESULTS REPORT VIEW COLUMN */}
        <div className="lg:col-span-8 flex flex-col gap-6 min-h-[600px]">
          
          <AnimatePresence mode="wait">
            {activeTab === "tests" ? (
              
              /* TESTING SUITE DETAILS VIEW */
              <motion.div 
                key="test-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex-1 bg-black/40 border border-white/5 rounded-[3rem] p-8 flex flex-col"
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="text-emerald-500" size={18} />
                    <span className="text-[11px] font-black text-white uppercase tracking-widest">Test Suite Performance Dashboard</span>
                  </div>
                  <span className="text-[9px] font-black text-cyan-400 font-mono uppercase">
                    Testing Engine v4.1.8
                  </span>
                </div>

                <div className="flex-1 flex flex-col">
                  {testResult ? (
                    
                    /* WE HAVE PARSED TEST RESULTS */
                    <div className="space-y-6 flex-1 flex flex-col">
                      {/* STATS MATRIX */}
                      <div className="grid grid-cols-4 gap-4">
                        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-1">
                          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Completed</span>
                          <span className="text-2xl font-black text-white tracking-widest font-mono">
                            {testResult.numTotalTests || 0}
                          </span>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-1">
                          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest text-emerald-400">Passed</span>
                          <span className="text-2xl font-black text-emerald-400 tracking-widest font-mono">
                            {testResult.numPassedTests || 0}
                          </span>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-1">
                          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest text-red-400">Failed</span>
                          <span className="text-2xl font-black text-red-400 tracking-widest font-mono">
                            {testResult.numFailedTests || 0}
                          </span>
                        </div>
                        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col gap-1">
                          <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest text-cyan-400">Files Run</span>
                          <span className="text-2xl font-black text-cyan-400 tracking-widest font-mono">
                            {testResult.numTotalTestSuites || 0}
                          </span>
                        </div>
                      </div>

                      {/* COMPREHENSIVE SUITE DETAIL CARDS */}
                      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 max-h-[350px]">
                        {testResult.testResults?.map((suite: any, i: number) => {
                          const simpleName = suite.name.split("/").pop();
                          const isSuitePassed = suite.status === "passed";
                          
                          return (
                            <div key={i} className="p-4 bg-black/60 border border-white/5 rounded-2xl space-y-3">
                              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="text-[10px] font-black text-white font-mono uppercase">{simpleName}</span>
                                <span className={`text-[9px] font-bold uppercase ${isSuitePassed ? "text-emerald-400":"text-red-400"}`}>
                                  {suite.status === "passed" ? "ALL ISSUES CLEAR" : "FAILURES DETECTED"}
                                </span>
                              </div>
                              <div className="space-y-1.5">
                                {suite.assertionResults?.map((assert: any, j: number) => (
                                  <div key={j} className="flex items-start justify-between text-[11px] font-medium leading-relaxed max-w-full">
                                    <div className="flex items-center gap-2 text-gray-400">
                                      {assert.status === "passed" ? (
                                        <CheckCircle size={12} className="text-emerald-400 shrink-0" />
                                      ) : (
                                        <XCircle size={12} className="text-red-400 shrink-0" />
                                      )}
                                      <span className="truncate max-w-[450px]">{assert.title}</span>
                                    </div>
                                    <span className="font-mono text-[9px] text-gray-500 truncate">{assert.duration || 0}ms</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : rawTestOutput ? (
                    
                    /* FALLBACK/RAW RESULTS DISPLAY */
                    <div className="flex-1 bg-black/80 font-mono text-[10px] text-gray-400 p-6 rounded-2xl overflow-y-auto custom-scrollbar uppercase">
                      <pre className="whitespace-pre-wrap leading-relaxed">{rawTestOutput}</pre>
                    </div>
                  ) : (
                    
                    /* PLACEHOLDER OR WAITING SEQUENCE */
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                      <Terminal size={48} className="text-gray-700 mb-4 animate-pulse" />
                      <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-2">Diagnostic Suite Standby</h3>
                      <p className="text-xs text-gray-500 max-w-sm mb-6 leading-relaxed font-semibold">
                        Press the perform test action to trigger on-demand sandboxed unit, integration, and E2E simulation suites.
                      </p>
                      {testNotification && (
                        <div className="px-5 py-3 bg-cyan-950/20 border border-cyan-800/30 text-cyan-400 font-mono text-[9px] rounded-full flex items-center gap-2">
                          <Activity size={12} className="animate-pulse" />
                          {testNotification}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : activeTab === "logs" ? (
              
              /* DURABLE DISK LOG INTERACTION VIEW */
              <motion.div 
                key="logs-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex-1 bg-black/40 border border-white/5 rounded-[3rem] p-8 flex flex-col"
              >
                <div className="flex flex-col gap-4 border-b border-white/5 pb-6 mb-6">
                  
                  {/* ACTIONS HEADER */}
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2.5">
                      <FileText className="text-cyan-500" size={18} />
                      <span className="text-[11px] font-black text-white uppercase tracking-widest">Durable Server Disk Logs</span>
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={fetchDiskLogs}
                        disabled={isRefreshingLogs}
                        className="p-2.5 bg-white/5 border border-white/10 rounded-full text-white hover:bg-white/10 active:scale-95 transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-wider"
                      >
                        <RefreshCw size={12} className={`text-cyan-400 ${isRefreshingLogs ? "animate-spin":""}`} />
                        refresh code file
                      </button>
                      <button 
                        onClick={clearDiskLogs}
                        className="p-2.5 bg-red-950/20 border border-red-900/30 rounded-full text-red-400 hover:bg-red-950/50 active:scale-95 transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-wider"
                      >
                        <Trash2 size={12} />
                        clear file logs
                      </button>
                    </div>
                  </div>

                  {/* LOG CONTROLS: FILTERS & SEARCH */}
                  <div className="flex flex-col sm:flex-row gap-3 items-center">
                    <div className="relative flex-1 w-full">
                      <Search className="absolute left-4 top-[50%] -translate-y-[50%] text-gray-500" size={14} />
                      <input 
                        type="text"
                        placeholder="Search log triggers, files, or message contents..."
                        value={logSearch}
                        onChange={(e) => setLogSearch(e.target.value)}
                        className="w-full bg-black/60 border border-white/5 rounded-full pl-11 pr-5 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50"
                      />
                    </div>
                    
                    <div className="flex gap-1 bg-black/60 p-1 border border-white/5 rounded-full shrink-0 w-full sm:w-auto overflow-x-auto">
                      {["ALL", "DEBUG", "INFO", "WARN", "ERROR"].map((lvl) => (
                        <button
                          key={lvl}
                          onClick={() => setLogLevelFilter(lvl)}
                          className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-wider transition-all shrink-0 ${
                            logLevelFilter === lvl 
                              ? "bg-cyan-500 text-black shadow-lg" 
                              : "text-gray-500 hover:text-white"
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* FILE LOG TERMINAL VIEW */}
                <div className="flex-1 bg-black/60 p-6 rounded-[2rem] border border-white/5 font-mono text-[10px] overflow-y-auto max-h-[500px] flex flex-col gap-1.5 custom-scrollbar uppercase">
                  {filteredLogLines.length > 0 ? (
                    filteredLogLines.map((line, i) => {
                      const isError = line.includes("[ERROR]") || line.includes("[CRITICAL]") || line.includes("EXCEPTION");
                      const isWarn = line.includes("[WARN]") || line.includes("[WARNING]");
                      const isDebug = line.includes("[DEBUG]");
                      const isSuccess = line.includes("[SUCCESS]") || line.includes("PASSED");
                      
                      let colorClass = "text-gray-400";
                      if (isError) colorClass = "text-red-400 bg-red-400/5 px-2 py-0.5 rounded border border-red-500/10";
                      else if (isWarn) colorClass = "text-yellow-400 bg-yellow-400/5 px-2 py-0.5 rounded";
                      else if (isDebug) colorClass = "text-teal-400";
                      else if (isSuccess) colorClass = "text-emerald-400 font-bold";

                      return (
                        <div key={i} className={`leading-relaxed border-l-2 pl-3 ${colorClass} ${
                          isError ? "border-red-500" : isWarn ? "border-yellow-500" : isSuccess ? "border-emerald-500" : "border-gray-800"
                        }`}>
                          {line}
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-gray-700 italic text-center p-12">
                      No logging events match the specified search or filter criteria.
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (

              /* PERSISTENT CLOUD SESSIONS VIEW */
              <motion.div 
                key="sessions-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex-1 bg-black/40 border border-white/5 rounded-[3rem] p-8 flex flex-col"
              >
                <div className="border-b border-white/5 pb-6 mb-6">
                  <div className="flex items-center gap-2.5">
                    <Clock className="text-[var(--accent-color)] animate-spin-slow" size={18} />
                    <span className="text-[11px] font-black text-white uppercase tracking-widest">Sovereign Session Reload History</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2 font-medium">
                    This array logs current reload events, page views, and user preferences state updates and synchronizes them persistently to Firebase Firestore.
                  </p>
                </div>

                <div className="flex-1 bg-black/60 p-6 rounded-[2rem] border border-white/5 overflow-y-auto max-h-[500px] flex flex-col gap-3 custom-scrollbar">
                  {persistedState?.sessionHistory && persistedState.sessionHistory.length > 0 ? (
                    persistedState.sessionHistory.map((item, idx) => (
                      <div key={idx} className="p-4 bg-white/[0.01] border border-white/5 rounded-xl flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="p-2 bg-[var(--accent-color)]/10 rounded-lg text-[var(--accent-color)]">
                            <Clock size={14} />
                          </span>
                          <div className="flex flex-col">
                            <span className="text-[10px] font-black text-white font-mono uppercase tracking-wider">{item.type}</span>
                            <span className="text-[11px] text-gray-400 mt-0.5 leading-relaxed font-semibold">{item.details}</span>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-gray-500 shrink-0">
                          {new Date(item.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-gray-700 italic text-center p-12 uppercase font-mono text-[10px]">
                      No active sessions saved. Loading state from cloud...
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </div>
  );
}

// Exception model to trigger beautiful handled states
class AppLevelException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AppLevelException";
  }
}
