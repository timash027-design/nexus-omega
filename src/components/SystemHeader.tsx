import React, { useState, useEffect } from "react";
import {
  Globe,
  Shield,
  MessageSquare,
  List,
  Grid,
  Users,
  Play,
  Lock,
  Database,
  Search,
  Bell,
  Settings,
  Command,
  ChevronDown,
  ChevronRight,
  Activity,
  Zap,
  Network,
  Camera,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { api } from "../lib/api";

interface SystemHeaderProps {
  telemetry?: any;
  user?: any;
  onLogout?: () => void;
  onSnapshotSession?: (name: string) => Promise<void>;
}

export default function SystemHeader({
  telemetry,
  user,
  onLogout,
  onSnapshotSession,
}: SystemHeaderProps) {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState<any>(null);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  // Snapshot Modal States
  const [isSnapshotModalOpen, setIsSnapshotModalOpen] = useState(false);
  const [snapshotName, setSnapshotName] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await api.getWeather();
        setWeather(data);
      } catch (err) {
        console.warn("Weather fetch failed - likely offline or rate limited", err);
      }
    };
    fetchWeather();
    const weatherTimer = setInterval(fetchWeather, 300000);
    return () => clearInterval(weatherTimer);
  }, []);

  const systemStatus = telemetry
    ? "SINGULARITY_ACTIVE"
    : "CONNECTING_TO_CORE...";

  const NAV_CATEGORIES = [
    {
      id: "overview",
      label: "OVERVIEW & COMM",
      items: [
        { label: "DASHBOARD", path: "/" },
        { label: "SCREEN MONITOR", path: "/monitor-layer" },
        { label: "REAL-TIME HUB", path: "/realtime-workspace" },
        { label: "CHAT MATRIX", path: "/chat-matrix" },
      ]
    },
    {
      id: "cognition",
      label: "AI & COGNITION",
      items: [
        { label: "AI CORE", path: "/ai-core" },
        { label: "COGNITIVE FABRIC", path: "/cognitive-fabric" },
        { label: "AUTONOMOUS INTEL", path: "/autonomous-intelligence" },
        { label: "MEMORY OS", path: "/memory-os" },
        { label: "AGENTS MATRIX", path: "/agents" },
        { label: "CABINET BRIEFING", path: "/cabinet-briefing" },
        { label: "PROACTIVE SEARCH", path: "/proactive-search" },
      ]
    },
    {
      id: "engine",
      label: "ENGINE & ENERGY",
      items: [
        { label: "AREE ENGINE", path: "/aree" },
        { label: "ARDE SCIENCE ENGINE", path: "/arde" },
        { label: "NEXUS REAL EXECUTOR", path: "/nexus-executor" },
        { label: "REGENERATIVE LOOP", path: "/regeneration-loop" },
        { label: "DISCOVERY LOOP", path: "/discovery-loop" },
        { label: "REAL CALIBRATOR", path: "/regenerator" },
        { label: "INFRASTRUCTURE", path: "/infrastructure" },
        { label: "HUMANITARIAN SENTINEL", path: "/humanitarian-sentinel" },
        { label: "DECOHERENCE AUTOPILOT", path: "/entropy-autopilot" },
      ]
    },
    {
      id: "diagnostics",
      label: "DIAGS & TOOLS",
      items: [
        { label: "DIAGNOSTICS CORE", path: "/diagnostics" },
        { label: "DEVOPS PIPELINE", path: "/devops-pipeline" },
        { label: "RESTful API CORE", path: "/api-explorer" },
        { label: "ANALYTICS MATRIX", path: "/analytics" },
        { label: "DATA MATRIX", path: "/database-matrix" },
        { label: "OMEGA ARCHITECT", path: "/research-architect" },
        { label: "HCVIS SYSTEM", path: "/hcvis" },
        { label: "CORE CALCULATOR", path: "/executive-calculator" },
        { label: "QUANTUM EXECUTIVE MATRIX", path: "/quantum-executive-matrix" },
        { label: "SANDBOX EXECUTION", path: "/sandbox-execution" },
        { label: "SOVEREIGN ALERT", path: "/sovereign" },
      ]
    }
  ];

  return (
    <header className="bg-black/40 border-b border-white/5 px-4 md:px-8 2xl:px-16 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-2xl">
      {/* Left Brand */}
      <div className="flex items-center gap-6 group">
        <Link to="/" className="relative">
          <div className="absolute inset-0 bg-[#00f0ff] opacity-40 blur-xl rounded-full animate-pulse" />
          <div className="bg-black/60 border border-[#00f0ff]/50 px-3 py-1.5 rounded-lg flex items-center gap-3 relative z-10 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
            <Command size={18} className="text-[#00f0ff]" />
            <div className="h-4 w-[1px] bg-white/10" />
            <div className="text-[10px] font-black tracking-[0.5em] text-[#00f0ff] glow-text leading-none">
              NEX_SINGULARITY
            </div>
          </div>
        </Link>
        <div className="hidden sm:flex flex-col">
          <h1 className="text-[12px] font-black text-white glow-text tracking-[0.2em] uppercase leading-none">
            Tactical_Overseer_Matrix
          </h1>
          <div className="text-[8px] text-gray-500 font-bold uppercase tracking-[0.4em] mt-1 opacity-60">
            Distributed_Engine_V4.0
          </div>
        </div>
      </div>

      {/* Center Nav (Desktop Grouped Dropdowns) */}
      <nav className="hidden xl:flex items-center gap-4 bg-white/[0.02] px-4 py-2 rounded-2xl border border-white/5 relative z-50 font-black">
        {NAV_CATEGORIES.map((cat) => {
          const isCategoryActive = cat.items.some((item) => location.pathname === item.path);
          const isOpen = activeDropdown === cat.id;
          
          return (
            <div
              key={cat.id}
              className="relative"
              onMouseEnter={() => setActiveDropdown(cat.id)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`px-3 py-1.5 text-[10px] tracking-[0.3em] font-black uppercase transition-all flex items-center gap-1 cursor-pointer rounded-lg hover:text-white
                  ${isCategoryActive 
                    ? "text-[#00f0ff] glow-text" 
                    : "text-gray-500"
                  }
                `}
              >
                {cat.label}
                <ChevronDown size={11} className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#00f0ff]' : 'text-gray-600'}`} />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-black/95 border border-white/10 p-2.5 rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.8)] backdrop-blur-3xl z-50 flex flex-col gap-1"
                  >
                    {cat.items.map((sub) => {
                      const isSubActive = location.pathname === sub.path;
                      return (
                        <Link
                          key={sub.label}
                          to={sub.path}
                          onClick={() => setActiveDropdown(null)}
                          className={`px-4 py-2.5 text-[9px] font-black tracking-[0.25em] rounded-xl uppercase transition-all flex items-center justify-between group
                            ${isSubActive
                              ? 'bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.35)]'
                              : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }
                          `}
                        >
                          <span>{sub.label.replace(" ", "_")}</span>
                          <ChevronRight size={10} className={`opacity-0 group-hover:opacity-100 transition-opacity ${isSubActive ? 'text-black' : 'text-[#00f0ff]'}`} />
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Right Status / User */}
      <div className="flex items-center gap-4">
        {/* Chaos simulator tester trigger */}
        <button
          onClick={async () => {
            try {
              await api.simulateChaos();
              // Instantly refresh telemetry in UI
              window.dispatchEvent(new CustomEvent("nexus-refresh-telemetry"));
            } catch (err) {
              console.error("Failed to inject chaos waveform", err);
            }
          }}
          className="px-3 py-1.5 bg-yellow-500/10 hover:bg-yellow-500 hover:text-black border border-yellow-500/20 rounded-xl text-[8px] font-black tracking-[0.2em] uppercase transition-all flex items-center gap-1.5 text-yellow-400 group cursor-pointer hover:shadow-[0_0_15px_rgba(234,179,8,0.3)] shrink-0"
          title="Inject destabilizing noise to test full screen alert"
        >
          <Shield
            className="text-yellow-400 group-hover:text-black shrink-0"
            size={12}
          />
          <span>DE_STABILIZE</span>
        </button>

        {/* Snapshot Session Control Trigger */}
        <button
          onClick={() => {
            const formattedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            setSnapshotName(`Session_State_${formattedTime.replace(/:/g, '')}`);
            setIsSnapshotModalOpen(true);
          }}
          className="px-3 py-1.5 bg-cyan-500/15 hover:bg-[#00f0ff] border border-[#00f0ff]/30 text-[#00f0ff] hover:text-black rounded-xl text-[8px] font-black tracking-[0.2em] uppercase transition-all flex items-center gap-1.5 group cursor-pointer hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] shrink-0"
          title="Snapshot active workspace state, layouts and filter configurations"
        >
          <Camera
            className="text-[#00f0ff] group-hover:text-black shrink-0"
            size={12}
          />
          <span>SNAPSHOT_SESSION</span>
        </button>

        <div className="hidden lg:flex items-center gap-6">
          <div className="flex flex-col text-right">
            <span className="text-[8px] text-gray-600 font-black uppercase tracking-[0.3em]">
              Core_Handshake
            </span>
            <span
              className={`text-[10px] font-mono font-black uppercase flex items-center gap-2 justify-end ${telemetry ? "text-emerald-400" : "text-yellow-500"}`}
            >
              {systemStatus}
              <div
                className={`w-1.5 h-1.5 rounded-full ${telemetry ? "bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" : "bg-yellow-500"}`}
              />
            </span>
          </div>
          <div className="flex flex-col border-l border-white/10 pl-6 text-right">
            <span className="text-[8px] text-gray-600 font-black uppercase tracking-[0.4em]">
              Sovereign_Temp
            </span>
            <span className="text-[10px] font-mono font-black text-[#00f0ff] glow-text tracking-widest leading-none">
              {weather ? `${weather.current_weather.temperature}°C` : "SYNCING..."}
            </span>
          </div>
          <div className="flex flex-col border-l border-white/10 pl-6 text-right">
            <span className="text-[8px] text-gray-600 font-black uppercase tracking-[0.4em]">
              Mesh_Time
            </span>
            <span className="text-[10px] font-mono font-black text-[#00f0ff] glow-text tracking-widest leading-none">
              {time.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
              })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
          <div className="hidden md:flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-red-500 border border-red-500/30 px-2 py-0.5 rounded bg-red-500/10">
              STRICT_SANDBOX_ENFORCED
            </span>
          </div>
          <div className="hidden 2xl:flex items-center gap-2">
            <div className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00f0ff]"></span>
            </div>
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#00f0ff] border border-[#00f0ff]/30 px-2 py-0.5 rounded bg-[#00f0ff]/10">
              SEC_PRIORITY_REALTIME
            </span>
          </div>
          {user && (
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-[10px] text-white font-black tracking-[0.2em] uppercase leading-none mb-1">
                  {user.displayName}
                </span>
                <span className="text-[8px] text-[#00f0ff] font-mono opacity-60 uppercase">
                  L4_CLEARANCE
                </span>
              </div>
              <button
                onClick={onLogout}
                className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-2 rounded-lg transition-all border border-red-500/20"
              >
                <Lock size={14} />
              </button>
              <Link
                to="/profile"
                className="w-10 h-10 rounded-xl border border-white/10 p-0.5 bg-white/5 relative group overflow-hidden block"
              >
                <img
                  src={
                    user.photoURL ||
                    `https://api.dicebear.com/7.x/pixel-art/svg?seed=${user.uid}`
                  }
                  alt="User"
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-lg object-cover"
                />
                <div className="absolute inset-0 bg-[#00f0ff]/10 group-hover:bg-transparent transition-colors pointer-events-none" />
              </Link>
            </div>
          )}

          <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            className="xl:hidden p-2 text-[#00f0ff] bg-[#00f0ff]/10 rounded-lg border border-[#00f0ff]/30"
          >
            <Grid size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            exit={{ scaleY: 0, opacity: 0 }}
            className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-3xl border-b border-white/5 xl:hidden origin-top z-50 p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="space-y-5">
              {NAV_CATEGORIES.map((cat) => (
                <div key={cat.id} className="space-y-2">
                  <div className="text-[8px] font-black tracking-[0.3em] text-[#00f0ff] uppercase ml-1 border-b border-white/5 pb-1 opacity-70">
                    {cat.label}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {cat.items.map((item) => {
                      const isSubActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.label}
                          to={item.path}
                          onClick={() => {
                            setIsNavOpen(false);
                          }}
                          className={`px-3 py-3 text-[9px] font-black tracking-widest transition-all text-center rounded-xl border uppercase
                            ${isSubActive
                              ? "bg-[#00f0ff] text-[#000000]"
                              : "text-gray-500 border-white/5 hover:border-white/20"
                            }
                          `}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSnapshotModalOpen && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSnapshotModalOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-[#030814] border border-[#00f0ff]/30 p-6 rounded-2xl shadow-[0_0_50px_rgba(0,240,255,0.15)] flex flex-col gap-4 font-mono text-[10px]"
            >
              <div className="flex items-center gap-2 text-[#00f0ff]">
                <Camera size={16} className="animate-pulse" />
                <span className="font-black tracking-[0.2em] uppercase">SNAPSHOT_SESSION_MONITOR</span>
              </div>
              <p className="text-gray-400 leading-relaxed uppercase border-b border-white/5 pb-2">
                This captures active workspace, layout alignments, and active telemetry filters as a restorable state checkpoint in the Decision Ledger.
              </p>
              
              <div className="space-y-2">
                <label className="text-[8px] font-bold text-gray-500 uppercase tracking-widest block">SNAPSHOT_IDENTIFIER</label>
                <input
                  type="text"
                  value={snapshotName}
                  onChange={(e) => setSnapshotName(e.target.value)}
                  placeholder="Enter session descriptor..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white focus:border-[#00f0ff]/50 outline-none uppercase font-bold tracking-wider"
                />
              </div>

              {isSaving ? (
                <div className="py-2.5 flex items-center justify-center gap-2 font-black text-[#00f0ff]">
                  <div className="w-3.5 h-3.5 border-2 border-t-transparent border-[#00f0ff] rounded-full animate-spin" />
                  PERSISTING_SESSION_CHECKPOINT...
                </div>
              ) : saveSuccess ? (
                <div className="py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center gap-2 font-black uppercase">
                  <Check size={14} className="animate-bounce text-emerald-400" />
                  SUCCESS: SNAP_COMMITTED_TO_LEDGER
                </div>
              ) : (
                <div className="flex gap-2.5 mt-2">
                  <button
                    onClick={() => setIsSnapshotModalOpen(false)}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl font-black uppercase text-gray-400 border border-white/10 transition-all cursor-pointer"
                  >
                    CANCEL
                  </button>
                  <button
                    onClick={async () => {
                      if (!snapshotName.trim()) return;
                      setIsSaving(true);
                      try {
                        if (onSnapshotSession) {
                          await onSnapshotSession(snapshotName);
                        }
                        setSaveSuccess(true);
                        setTimeout(() => {
                          setSaveSuccess(false);
                          setIsSnapshotModalOpen(false);
                        }, 1500);
                      } catch (e) {
                        console.error(e);
                      } finally {
                        setIsSaving(false);
                      }
                    }}
                    className="flex-1 py-2.5 bg-cyan-950/40 hover:bg-[#00f0ff] hover:text-black border border-[#00f0ff]/40 text-[#00f0ff] rounded-xl font-black uppercase transition-all flex items-center justify-center gap-1.5 cursor-pointer leading-none"
                  >
                    SAVE_CHECKPOINT
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
