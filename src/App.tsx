import { useState, useEffect, useRef, useCallback, useTransition } from "react";
import { OmegaOrchestrator } from "./contexts/OmegaOrchestrator";
import { motion, AnimatePresence } from "motion/react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged, User, signInWithPopup, signOut } from "firebase/auth";
import { doc, onSnapshot, setDoc, serverTimestamp, collection, query, where, deleteDoc } from "firebase/firestore";
import { OmegaProofObject } from "./lib/OmegaProofObject";
import { auth, googleProvider, db, handleFirestoreError, OperationType, logout } from "./lib/firebase";
import { useStatePersistence } from "./lib/statePersistence";
import SystemHeader from "./components/SystemHeader";
import AuthView from "./components/AuthView";
import SystemFooter from "./components/SystemFooter";
import GaugeRing from "./components/GaugeRing";
import SubsystemsGrid from "./components/SubsystemsGrid";
import RealTimeAlerts from "./components/RealTimeAlerts";
import QuickActions from "./components/QuickActions";
import WebIntelligenceBrowser from "./components/WebIntelligenceBrowser";
import AIIntelligenceTools from "./components/AIIntelligenceTools";
import ExtractionPanel from "./components/ExtractionPanel";
import LiveIngestion from "./components/LiveIngestion";
import SystemResourceGauges from "./components/SystemResourceGauges";
import NeuralExecutionFabric from "./components/NeuralExecutionFabric";
import SecurityMonitor from "./components/SecurityMonitor";
import LiveSystemLogs from "./components/LiveSystemLogs";
import AIOrchestratorChat from "./components/AIOrchestratorChat";
import CognitiveFabricView from "./components/CognitiveFabricView";
import HCVISView from "./components/HCVISView";
import MemoryOSView from "./components/MemoryOSView";
import AgentMatrixView from "./components/AgentMatrixView";
import SecurityView from "./components/SecurityView";
import AnalyticsView from "./components/AnalyticsView";
import InfrastructureView from "./components/InfrastructureView";
import QuantumAnomalyDashboard from "./components/QuantumAnomalyDashboard";
import EvolutionEngineView from "./components/EvolutionEngineView";
import NotificationManager from "./components/NotificationManager";
import { AIControlCenter } from "./components/AIControlCenter";
import { GlobalAIOverlay } from "./components/GlobalAIOverlay";
import SandboxSafetyShield from "./components/SandboxSafetyShield";
import { SovereignAIPage } from "./components/SovereignAIPage";
import SovereignDatabaseManager from "./components/SovereignDatabaseManager";
import DevopsPipelineView from "./components/DevopsPipelineView";
import APIExplorerView from "./components/APIExplorerView";
import CabinetBriefing from "./components/CabinetBriefing";
import ExecutiveCoreCalculator from "./components/ExecutiveCoreCalculator";
import RegenerativeControl from "./components/RegenerativeControl";
import ProactiveDiscoveryPage from "./components/ProactiveDiscoveryPage";
import OmegaResearchArchitect from "./components/OmegaResearchArchitect";
import AutonomousIntelligenceView from "./components/AutonomousIntelligenceView";
import ARDEDashboard from "./components/ARDEDashboard";

import { StabilityHeartbeat } from "./components/StabilityHeartbeat";
import EntropyAutopilot from "./components/EntropyAutopilot";
import DiagnosticsCenter from "./components/DiagnosticsCenter";
import HumanitarianSentinel from "./components/HumanitarianSentinel";
import SandboxExecutionCenter from "./components/SandboxExecutionCenter";
import { api } from "./lib/api";
import { LogIn, ShieldAlert, Layers, Activity, Zap, Database, Network, Shield, Lock, Grid, Cpu, Brain, Sliders, Globe } from "lucide-react";
import Holostage from "./components/Holostage";
import SovereignOverrideAlert from "./components/SovereignOverrideAlert";
import UserProfileView from "./components/UserProfileView";
import QuantumEventMap from "./components/QuantumEventMap";
import VoiceCommandLayer from "./components/VoiceCommandLayer";
import IncidentBriefDisplay from "./components/IncidentBriefDisplay";
import HolographicBrain from "./components/HolographicBrain";
import ErrorBoundary from "./components/ErrorBoundary";
import AREEDashboard from "./components/aree/AREEDashboard";
import RegenerativeLoopView from "./components/RegenerativeLoopView";
import DiscoveryLoop from "./components/DiscoveryLoop";
import ScreenMonitorLayer from "./components/ScreenMonitorLayer";
import RealTimeWorkspace from "./components/RealTimeWorkspace";
import ConversationalChatMatrix from "./components/ConversationalChatMatrix";
import QuantumExecutiveMatrix from "./components/QuantumExecutiveMatrix";
import NexusRealExecutor from "./components/NexusRealExecutor";
import { SystemDashboard } from "./components/SystemDashboard";
import NexusOmegaOS from "./components/NexusOmegaOS";
import FederationCommandCenter from "./components/FederationCommandCenter";
import IntelligenceMarketplace from "./components/IntelligenceMarketplace";
import IntelligenceCapitalView from "./components/IntelligenceCapitalView";
import EvolutionLab from "./components/EvolutionLab";
import SovereignIntelligenceFabric from "./components/SovereignIntelligenceFabric";
import RealityFabric from "./components/RealityFabric";
import SovereignCommandCenter from "./components/SovereignCommandCenter";
import IntelligenceEconomy from "./components/IntelligenceEconomy";
import ASIDirectionalControlCenter from "./components/ASIDirectionalControlCenter";
import ECADashboard from "./components/ECADashboard";
import OmegaKernelMonitor from "./components/OmegaKernelMonitor";
import OmegaDecisionLedger from "./components/OmegaDecisionLedger";
import { mockProofs } from "./data/mockProofs";
import { TaskCenter } from "./components/TaskCenter";
import { RecommendationView } from "./components/RecommendationView";
import { PalantirCommandCenter } from "./components/PalantirCommandCenter";
import CommandPalette from "./components/CommandPalette";
import { PalantirFoundry } from "./components/PalantirFoundry";

const formatMetric = (val: number) => {
    if (val >= 1e24) return (val / 1e24).toFixed(2) + "Y";
    if (val >= 1e21) return (val / 1e21).toFixed(2) + "Z";
    if (val >= 1e18) return (val / 1e18).toFixed(2) + "E";
    if (val >= 1e15) return (val / 1e15).toFixed(2) + "P";
    if (val >= 1e12) return (val / 1e12).toFixed(2) + "T";
    if (val >= 1e9) return (val / 1e9).toFixed(2) + "G";
    if (val >= 1e6) return (val / 1e6).toFixed(2) + "M";
    return val.toLocaleString();
};

type SystemView = "DASHBOARD" | "COGNITIVE FABRIC" | "MEMORY OS" | "AGENTS" | "SECURITY" | "INFRASTRUCTURE" | "ENGINE" | "ANALYTICS" | "BROWSER";

import { QuantumSingularity } from "./components/QuantumSingularity";
import { AetherisDashboard } from "./components/AetherisDashboard";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [telemetry, setTelemetry] = useState<any>(null);
  const [isPending, startTransition] = useTransition();

  // ⚡ High-throughput batched state update strategy for telemetry using requestAnimationFrame.
  // This aggregates rendering workload and defers state commit matching screen refresh rate,
  // preventing main thread blockage and ensuring fluid user interaction loops.
  const telemetryQueueRef = useRef<any>(null);
  const rAFRef = useRef<number | null>(null);

  const setTelemetryBatched = useCallback((newData: any) => {
    telemetryQueueRef.current = newData;
    if (rAFRef.current === null) {
      rAFRef.current = requestAnimationFrame(() => {
        startTransition(() => {
          setTelemetry(telemetryQueueRef.current);
        });
        rAFRef.current = null;
      });
    }
  }, [startTransition]);

  useEffect(() => {
    return () => {
      if (rAFRef.current !== null) {
        cancelAnimationFrame(rAFRef.current);
      }
    };
  }, []);

  const [activeTab, setActiveTab ] = useState<'browser' | 'chat'>('chat');
  const [dashboardWorkspace, setDashboardWorkspace] = useState<'overview' | 'neural' | 'telemetry' | 'tactical' | 'anomaly' | 'catastrophe'>('overview');
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  // Layout states, filters, and ledger collection states for snapshotting
  const [telemetryFilter, setTelemetryFilter] = useState<'ALL' | 'CRITICAL_ONLY' | 'LOW_EFFICIENCY'>('ALL');
  const [decisionProofs, setDecisionProofs] = useState<any[]>(mockProofs);

  useEffect(() => {
    // Sync Firestore collection "omega_decision_ledger_v11" in real-time
    try {
      const collectionRef = collection(db, "omega_decision_ledger_v11");
      const unsub = onSnapshot(collectionRef, (snapshot) => {
        const items: any[] = [];
        snapshot.forEach((doc) => {
          items.push({ id: doc.id, ...doc.data() });
        });
        if (items.length > 0) {
          const fbProofs = items.map(item => ({
            proofId: item.proofId || item.id,
            objective: item.objective || { target: 'Unknown target', constraints: [] },
            before: item.before || { baseline: 'N/A' },
            reasoning: item.reasoning || { pathsEvaluated: 0, simulations: 0, assumptions: [] },
            prediction: item.prediction || { expectedValue: 'N/A', confidence: 1.0 },
            execution: item.execution || { status: 'completed' },
            outcome: item.outcome || { actualValue: '' },
            verification: item.verification || { hash: '0x' },
            snapshotMeta: item.snapshotMeta || null,
            timestamp: item.timestamp || 0
          }));

          const combined: any[] = [...fbProofs];
          mockProofs.forEach(mp => {
            if (!combined.some(c => c.proofId === mp.proofId)) {
              combined.push(mp);
            }
          });

          combined.sort((a, b) => {
            const tB = b.timestamp || 0;
            const tA = a.timestamp || 0;
            return tB - tA;
          });

          setDecisionProofs(combined);
        } else {
          setDecisionProofs(mockProofs);
        }
      }, (error) => {
        console.warn("Decision ledger sync fail background:", error);
      });
      return () => unsub();
    } catch (e) {
      console.warn("Firestore collection subscribe fallback:", e);
    }
  }, []);

  const handleSnapshotSession = async (name: string) => {
    const newSnapshotId = `PF-SNAP-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshotProof = {
      proofId: newSnapshotId,
      timestamp: Date.now(),
      objective: {
        target: `Session Bookmark: ${name}`,
        constraints: [`Workspace: ${dashboardWorkspace.toUpperCase()}`, `Neural: ${neuralLayout}`, `Tactical: ${tacticalLayout}`]
      },
      before: { baseline: telemetryFilter },
      reasoning: {
        pathsEvaluated: 12,
        simulations: 100,
        assumptions: ["Snapshot configuration", "Local state recovery active"]
      },
      prediction: {
        expectedValue: `Restore layout: ${dashboardWorkspace}`,
        confidence: 1.0
      },
      execution: { status: 'completed' },
      outcome: { actualValue: 'Snapshot Active' },
      verification: { hash: '0x' + Math.random().toString(16).substring(2, 10).toUpperCase() },
      snapshotMeta: {
        neuralLayout,
        tacticalLayout,
        dashboardWorkspace,
        telemetryFilter
      }
    };

    try {
      await setDoc(doc(db, "omega_decision_ledger_v11", newSnapshotId), snapshotProof);
    } catch (err) {
      console.error("Firestore persistence of snapshot failed, appending locally:", err);
    }
    // Optimistic fallback update:
    setDecisionProofs(prev => {
      if (prev.some(p => p.proofId === newSnapshotId)) return prev;
      return [snapshotProof, ...prev];
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  
  // Persistent Layout modes for Neural and Tactical views
  const [neuralLayout, setNeuralLayout] = useState<string>(() => {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            return (window.localStorage.getItem("nexus_neural_layout") as any) || "STANDARD";
        }
    } catch(e) {}
    return "STANDARD";
  });
  const [tacticalLayout, setTacticalLayout] = useState<string>(() => {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            return (window.localStorage.getItem("nexus_tactical_layout") as any) || "STANDARD";
        }
    } catch(e) {}
    return "STANDARD";
  });

  const handleUpdateNeuralLayout = (mode: "STANDARD" | "WIDE" | "FLIPPED") => {
    setNeuralLayout(mode);
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem("nexus_neural_layout", mode);
        }
    } catch(e) {}
  };

  const handleUpdateTacticalLayout = (mode: "STANDARD" | "GRID" | "COMPACT") => {
    setTacticalLayout(mode);
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            window.localStorage.setItem("nexus_tactical_layout", mode);
        }
    } catch(e) {}
  };

  const [realtimeNotifications, setRealtimeNotifications] = useState<any[]>([]);
  const [isAlertBypassed, setIsAlertBypassed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const { persistedState, updateActiveTab } = useStatePersistence();

  // 1. Sync active route preference in Firestore on route swap
  useEffect(() => {
    if (user && location.pathname) {
      updateActiveTab(location.pathname);
    }
  }, [location.pathname, user]);

  // 2. Redirect back on reload on login establishment
  useEffect(() => {
    if (user && persistedState?.activeTab && persistedState.activeTab !== window.location.pathname) {
      navigate(persistedState.activeTab);
    }
  }, [user, persistedState?.activeTab]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      setAuthLoading(false);
      
      if (user) {
        // Create/Update user doc
        try {
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                updatedAt: serverTimestamp()
            }, { merge: true });
        } catch (error) {
            console.error("User doc sync failed", error);
        }

        // Real-time notifications listener
        const notifUnsubscribe = onSnapshot(
            doc(db, "notifications", user.uid), 
            (snapshot) => {
                const data = snapshot.data();
                if (data && data.items) {
                    setRealtimeNotifications(data.items);
                }
            },
            (error) => handleFirestoreError(error, OperationType.GET, `notifications/${user.uid}`)
        );
        return () => notifUnsubscribe();
      }
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    // If not authenticated, we don't start telemetry listeners
    if (!user) return;

    const fetchStatus = async () => {
      try {
        const data = await api.getSystemStatus();
        setTelemetryBatched(data);
      } catch (err) {
        if (err instanceof Error && err.message.includes('Failed to fetch')) {
          console.warn("Telemetry unavailable (server might be restarting)");
        } else {
          console.error("Telemetry failure", err);
        }
      }
    };
    
    fetchStatus();
    const interval = setInterval(fetchStatus, 1000); // Polling for backend engine state (optimized to 1000ms for ultra-low latency response)

    const handleTransfer = () => {
      setActiveTab('chat');
    };
    const handleRefresh = () => {
      fetchStatus();
    };
    const handleBypass = () => {
      setIsAlertBypassed(true);
    };
    window.addEventListener("nexus-transfer", handleTransfer);
    window.addEventListener("nexus-refresh-telemetry", handleRefresh);
    window.addEventListener("nexus-bypass-alert", handleBypass);

    return () => {
        clearInterval(interval);
        window.removeEventListener("nexus-transfer", handleTransfer);
        window.removeEventListener("nexus-refresh-telemetry", handleRefresh);
        window.removeEventListener("nexus-bypass-alert", handleBypass);
    };
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  const handleLogout = () => logout();

  if (authLoading) {
    return (
            <div className="nexus-container flex items-center justify-center bg-[#050505]">
                <QuantumSingularity />
                <motion.div 
                  animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="text-[#00f0ff] font-black tracking-[1em] text-xl relative z-10 glow-text"
                >
                  INITIALIZING_SINGULARITY_CORE
                </motion.div>
            </div>
    );
  }

  if (!user) {
    return (
      <div className="nexus-container bg-[#000] relative overflow-hidden">
          <QuantumSingularity />
          <AuthView />
          <div className="scan-line" />
      </div>
    );
  }

  const healthScore = telemetry?.telemetry?.stability ? parseFloat(telemetry.telemetry.stability) * 100 : 99.9;

  // 3. Determine active dynamic theme choice based on healthScore or manual setting
  const themeSetting = persistedState?.selectedTheme || "Automatic";
  let themeClass = "";
  if (themeSetting === "Automatic") {
    if (healthScore < 70) {
      themeClass = "theme-warning-red";
    } else {
      themeClass = "theme-aetheris";
    }
  } else if (themeSetting === "Warning Red") {
    themeClass = "theme-warning-red";
  } else if (themeSetting === "Operational Green") {
    themeClass = "theme-operational-green";
  } else if (themeSetting === "Deep Void") {
    themeClass = "theme-deep-void";
  } else if (themeSetting === "Aetheris") {
    themeClass = "theme-aetheris";
  }

  return (
    <ErrorBoundary>
    <OmegaOrchestrator>
      <div className={`nexus-container ${themeClass} flex flex-col h-screen overflow-y-auto bg-[#030610] text-white selection:bg-[var(--accent-color)] selection:text-black font-sans`}>
      
      <CommandPalette 
        isOpen={isCommandPaletteOpen} 
        onClose={() => setIsCommandPaletteOpen(false)} 
        onNavigate={(ws) => {
          setDashboardWorkspace(ws);
          navigate("/");
        }}
      />
      
      {/* Cinematic Engine Layer */}
      <QuantumSingularity telemetry={telemetry} />
      <QuantumEventMap anomalies={telemetry?.anomalies || []} instabilityData={[0.1, 0.3, 0.2, 0.5, 0.4, 0.7]} />
      
      {/* 12K Post-Processing Layer */}
      <div className="absolute inset-0 pointer-events-none z-[1000] overflow-hidden mix-blend-screen">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_50%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.05)_0%,transparent_100%)] opacity-80 pointer-events-none" />
          <div className="absolute inset-0 bg-[#00f0ff]/5 mix-blend-overlay pointer-events-none opacity-20" />
          <div className="scan-line opacity-30" />
          <div className="crt-curvature opacity-50" />
      </div>

      {/* Navbar & Header (Hidden on Aetheris overview) */}
      {!(['overview', 'catastrophe'].includes(dashboardWorkspace) && location.pathname === '/') && (
        <>
          <SystemHeader 
            telemetry={telemetry} 
            user={user}
            onLogout={handleLogout}
            onSnapshotSession={handleSnapshotSession}
          />
          <StabilityHeartbeat healthScore={healthScore} />
        </>
      )}

      <div className={`flex-1 overflow-hidden flex flex-col relative z-10 p-0`}>

        <AetherisDashboard telemetry={telemetry} dashboardWorkspace={dashboardWorkspace} setDashboardWorkspace={setDashboardWorkspace}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/system-dashboard" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full p-8 w-full max-w-7xl mx-auto">
                      <SystemDashboard />
                  </motion.div>
                } />
                <Route path="/nexus-omega-os" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full p-8 w-full max-w-7xl mx-auto">
                      <NexusOmegaOS />
                  </motion.div>
                } />
                <Route path="/federation" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <FederationCommandCenter />
                  </motion.div>
                } />
                <Route path="/marketplace" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <IntelligenceMarketplace />
                  </motion.div>
                } />
                <Route path="/capital" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <IntelligenceCapitalView />
                  </motion.div>
                } />
                <Route path="/evolution-lab" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <EvolutionLab />
                  </motion.div>
                } />
                <Route path="/sovereign-fabric" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <SovereignIntelligenceFabric />
                  </motion.div>
                } />
                <Route path="/v9-command" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <SovereignCommandCenter />
                  </motion.div>
                } />
                <Route path="/intelligence-economy" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <IntelligenceEconomy />
                  </motion.div>
                } />
                <Route path="/asi-directional" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <ASIDirectionalControlCenter />
                  </motion.div>
                } />
                <Route path="/eca-acceleration" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <ECADashboard />
                  </motion.div>
                } />
                <Route path="/omega-kernel" element={
 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <OmegaKernelMonitor />
                  </motion.div>
                } />
                <Route path="/reality-acquisition" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full w-full">
                      <RealityFabric />
                  </motion.div>
                } />
                <Route path="/decision-ledger" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full p-8 w-full max-w-7xl mx-auto">
                      <OmegaDecisionLedger 
                        initialProofs={decisionProofs} 
                        onRestoreState={(meta: any) => {
                          if (meta) {
                            if (meta.neuralLayout) handleUpdateNeuralLayout(meta.neuralLayout);
                            if (meta.tacticalLayout) handleUpdateTacticalLayout(meta.tacticalLayout);
                            if (meta.dashboardWorkspace) {
                              setDashboardWorkspace(meta.dashboardWorkspace);
                              navigate("/");
                            }
                            if (meta.telemetryFilter) setTelemetryFilter(meta.telemetryFilter);
                          }
                        }}
                        onDeleteSnapshot={async (proofId: string) => {
                          try {
                            await deleteDoc(doc(db, "omega_decision_ledger_v11", proofId));
                          } catch (err) {
                            console.error("Failed to delete snapshot", err);
                          }
                          setDecisionProofs(prev => prev.filter(pkg => pkg.proofId !== proofId));
                        }}
                      />
                  </motion.div>
                } />
                <Route path="/task-orchestrator" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full p-8 w-full max-w-7xl mx-auto">
                      <TaskCenter />
                  </motion.div>
                } />
                <Route path="/movie-recommender" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full p-8 w-full max-w-7xl mx-auto">
                      <RecommendationView />
                  </motion.div>
                } />
                <Route path="/palantir" element={
                  <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02 }} className="flex-1 overflow-y-auto h-full p-8 w-full max-w-7xl mx-auto">
                      <PalantirCommandCenter />
                  </motion.div>
                } />
                <Route path="/palantir-foundry" element={
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 overflow-y-auto h-full w-full max-w-7xl mx-auto overflow-hidden">
                      <PalantirFoundry />
                  </motion.div>
                } />
                <Route path="/aree" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full flex flex-col font-sans w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <AREEDashboard />
                  </motion.div>
                } />
                <Route path="/arde" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full flex flex-col font-sans w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <ARDEDashboard />
                  </motion.div>
                } />
                <Route path="/regeneration-loop" element={
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-y-auto h-full flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <RegenerativeLoopView />
                  </motion.div>
                } />
                <Route path="/" element={
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`flex-1 flex flex-col overflow-hidden pt-0 h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}
                  >
                       <div className="flex-1 w-full h-min relative pb-8">
                          <div className="flex-1 flex flex-col gap-4">
                              {/* TOP STRIP: REAL-TIME GAUGES */}
                              <section className="grid grid-cols-2 lg:grid-cols-6 gap-3">
                                  <TelemetryCard icon={Activity} label="Core_Flux" value={`${formatMetric(telemetry?.telemetry?.throughput_obs || 0)}/s`} sub="SYNC_OPTIMAL" color="text-[#00f0ff]" />
                                  <TelemetryCard icon={Zap} label="Accel_Mode" value={`${telemetry?.telemetry?.engine_acceleration || 10000}X`} sub="MAX_THRUST" color="text-yellow-400" />
                                  <TelemetryCard icon={Database} label="Memory_OS" value={`${((telemetry?.telemetry?.memory_os?.health || 0.99) * 100).toFixed(4)}%`} sub="EPISODIC_SYNC" color="text-purple-400" />
                                  <TelemetryCard icon={Network} label="Mesh_Load" value={`${((telemetry?.telemetry?.event_mesh_load || 0.12) * 100).toFixed(1)}%`} sub="EFFICIENT" color="text-emerald-400" />
                                  <TelemetryCard icon={Shield} label="Stability" value={`${(parseFloat(telemetry?.telemetry?.stability || "0.999") * 100).toFixed(2)}%`} sub="L4_SECURE" color="text-cyan-400" />
                                  <TelemetryCard icon={Lock} label="Governance" value={telemetry?.telemetry?.governance_clearance || "SUPREME"} sub="ID_VERIFIED" color="text-emerald-500" />
                              </section>





                {dashboardWorkspace === 'neural' && (
                  <section className={`grid grid-cols-1 gap-4 ${
                    neuralLayout === "STANDARD" ? "lg:grid-cols-[25%_1fr]" :
                    neuralLayout === "WIDE" ? "lg:grid-cols-[40%_1fr]" :
                    "lg:grid-cols-[1fr_25%]"
                  }`}>
                      {/* Left Side: Brain visual */}
                      <div className={`flex flex-col gap-4 ${neuralLayout === 'FLIPPED' ? 'lg:order-2' : 'lg:order-1'}`}>
                          <Holostage className="p-6 flex flex-col justify-between min-h-[400px]">
                              <div className="flex justify-between items-center mb-4">
                                  <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-[#00f0ff]">Cerebrum_Visualizer</h2>
                                  <div className="flex gap-1 font-mono">
                                      {(["STANDARD", "WIDE", "FLIPPED"] as const).map(layout => (
                                          <button
                                              key={layout}
                                              onClick={() => { handleUpdateNeuralLayout(layout); }}
                                              className={`text-[6px] px-1 py-0.5 rounded font-mono font-bold transition-all border cursor-pointer ${
                                                  neuralLayout === layout ? "bg-[#00f0ff]/15 text-[#00f0ff] border-[#00f0ff]/40" : "text-gray-500 border-transparent hover:text-white hover:bg-white/5"
                                              }`}
                                          >
                                              {layout}
                                          </button>
                                      ))}
                                  </div>
                              </div>
                              <div className="flex-1 flex items-center justify-center">
                                  <div className="w-full h-[280px]"><HolographicBrain /></div>
                              </div>
                              <div className="space-y-2 mt-4 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                                  <div className="flex justify-between items-center text-[9px]">
                                      <span className="text-gray-500 font-bold uppercase">SYNAPTIC_LATENCY</span>
                                      <span className="text-emerald-400 font-mono font-bold">1.04ms</span>
                                  </div>
                                  <div className="flex justify-between items-center text-[9px]">
                                      <span className="text-gray-500 font-bold uppercase">ATTENTION_WEIGHT</span>
                                      <span className="text-purple-400 font-mono font-bold">L7_o1</span>
                                  </div>
                              </div>
                          </Holostage>
                      </div>

                      {/* Right Side: Chat Matrix + Neural Execution */}
                      <div className={`grid grid-rows-[1fr_auto] gap-4 overflow-hidden ${neuralLayout === 'FLIPPED' ? 'lg:order-1' : 'lg:order-2'}`}>
                          <Holostage className="p-1 max-h-full">
                              <AIOrchestratorChat />
                          </Holostage>
                          <div className="h-32"><Holostage className="p-3 shadow-inner"><NeuralExecutionFabric telemetry={telemetry} /></Holostage></div>
                      </div>
                  </section>
                )}

                {dashboardWorkspace === 'telemetry' && (
                  <section className="grid grid-cols-1 lg:grid-cols-[25%_1fr_30%] gap-4 min-h-[600px]">
                     {/* Left Subsystems List */}
                     <div className="flex flex-col gap-4 block">
                        <Holostage className="flex-1 p-5">
                            <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                                <h2 className="text-[10px] font-black tracking-[0.4em] uppercase text-[#00f0ff] font-mono">Core_Nexus_Subsystems</h2>
                                <div className="flex gap-1">
                                    {(['ALL', 'CRITICAL_ONLY', 'LOW_EFFICIENCY'] as const).map(option => (
                                        <button 
                                            key={option} 
                                            onClick={() => setTelemetryFilter(option)}
                                            className={`text-[7px] px-1.5 py-0.5 rounded font-mono font-bold border transition-all cursor-pointer ${
                                                telemetryFilter === option 
                                                    ? 'bg-[#00f0ff]/20 border-[#00f0ff]/50 text-[#00f0ff]' 
                                                    : 'text-gray-500 border-transparent hover:text-white hover:bg-white/5'
                                            }`}
                                        >
                                            {option === 'ALL' ? 'ALL' : option === 'CRITICAL_ONLY' ? 'CRIT' : 'DEGR'}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <SubsystemsGrid telemetry={telemetry} filter={telemetryFilter} />
                        </Holostage>
                     </div>

                     {/* Middle Gauge Rings */}
                     <div className="grid grid-rows-2 gap-4">
                        <Holostage className="p-4 shadow-inner min-h-[250px]"><LiveIngestion telemetry={telemetry} /></Holostage>
                        <Holostage className="p-4 shadow-inner min-h-[250px]"><SystemResourceGauges telemetry={telemetry} /></Holostage>
                     </div>

                     {/* Right Logs & Anomalies */}
                     <div className="flex flex-col gap-4">
                        <Holostage className="flex-1 min-h-[300px]"><LiveSystemLogs /></Holostage>
                        <Holostage className="h-48 font-mono text-[8px]"><RealTimeAlerts telemetry={telemetry} /></Holostage>
                     </div>
                  </section>
                )}

                {dashboardWorkspace === 'tactical' && (
                  <section className={`grid grid-cols-1 gap-4 ${
                    tacticalLayout === "STANDARD" ? "lg:grid-cols-[1fr_320px]" :
                    tacticalLayout === "GRID" ? "lg:grid-cols-[1fr_1fr]" :
                    "lg:grid-cols-[3fr_1fr]"
                  }`}>
                     {/* Left Web Recon Engine */}
                     <div className="grid grid-rows-[minmax(250px,auto)_1fr] gap-4">
                        <Holostage className="p-3 shadow-inner min-h-[250px]"><WebIntelligenceBrowser /></Holostage>
                        <Holostage className="p-3 shadow-inner min-h-[300px]"><AIIntelligenceTools /></Holostage>
                     </div>

                     {/* Right Controls Panel */}
                     <div className="flex flex-col gap-4">
                        <Holostage className="p-5 flex-1 flex flex-col justify-between min-h-[400px]">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-[10px] font-black tracking-widest uppercase text-gray-400">Controls_Center</h3>
                                <div className="flex gap-1 font-mono">
                                    {(["STANDARD", "GRID", "COMPACT"] as const).map(layout => (
                                        <button
                                            key={layout}
                                            onClick={() => { handleUpdateTacticalLayout(layout); }}
                                            className={`text-[6px] px-1 py-0.5 rounded font-mono font-bold transition-all border cursor-pointer ${
                                                tacticalLayout === layout ? "bg-[#00f0ff]/15 text-[#00f0ff] border-[#00f0ff]/40" : "text-gray-500 border-transparent hover:text-white hover:bg-white/5"
                                            }`}
                                        >
                                            {layout}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex-1 mt-4">
                                <QuickActions />
                            </div>
                        </Holostage>
                     </div>
                  </section>
                )}

                {dashboardWorkspace === 'anomaly' && (
                  <section>
                      <QuantumAnomalyDashboard />
                  </section>
                )}
                  </div>
               </div>
              </motion.div>
            } />

            <Route path="/hcvis" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <HCVISView />
              </motion.div>
            } />

            <Route path="/cognitive-fabric" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <CognitiveFabricView telemetry={telemetry} />
              </motion.div>
            } />

            <Route path="/nexus-executor" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden h-full flex flex-col">
                  <NexusRealExecutor />
              </motion.div>
            } />

            <Route path="/memory-os" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <MemoryOSView />
              </motion.div>
            } />

            <Route path="/agents" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <AgentMatrixView telemetry={telemetry} />
              </motion.div>
            } />

            <Route path="/security" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <SecurityView />
              </motion.div>
            } />

            <Route path="/infrastructure" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <InfrastructureView telemetry={telemetry} />
              </motion.div>
            } />

            <Route path="/engine" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <EvolutionEngineView telemetry={telemetry} />
              </motion.div>
            } />

            <Route path="/analytics" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <AnalyticsView telemetry={telemetry} />
              </motion.div>
            } />

            <Route path="/ai-core" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <AIControlCenter />
              </motion.div>
            } />
            <Route path="/autonomous-intelligence" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <AutonomousIntelligenceView />
              </motion.div>
            } />

            <Route path="/database-matrix" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <SovereignDatabaseManager />
              </motion.div>
            } />
            <Route path="/devops-pipeline" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col md:px-8 py-5">
                  <DevopsPipelineView />
              </motion.div>
            } />
            <Route path="/api-explorer" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col md:px-8 py-5">
                  <APIExplorerView />
              </motion.div>
            } />
            <Route path="/executive-calculator" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <ExecutiveCoreCalculator />
              </motion.div>
            } />
            <Route path="/quantum-executive-matrix" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <QuantumExecutiveMatrix />
              </motion.div>
            } />
            <Route path="/regenerator" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <RegenerativeControl telemetry={telemetry} onRefresh={() => window.dispatchEvent(new CustomEvent("nexus-refresh-telemetry"))} />
              </motion.div>
            } />
            <Route path="/proactive-search" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <ProactiveDiscoveryPage />
              </motion.div>
            } />
            <Route path="/research-architect" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <OmegaResearchArchitect />
              </motion.div>
            } />
            <Route path="/entropy-autopilot" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <EntropyAutopilot />
              </motion.div>
            } />
            <Route path="/diagnostics" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <DiagnosticsCenter />
              </motion.div>
            } />
            <Route path="/cabinet-briefing" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <CabinetBriefing telemetry={telemetry} />
              </motion.div>
            } />
            <Route path="/humanitarian-sentinel" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <HumanitarianSentinel />
              </motion.div>
            } />
            <Route path="/sandbox-execution" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <SandboxExecutionCenter />
              </motion.div>
            } />
            <Route path="/discovery-loop" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <DiscoveryLoop />
              </motion.div>
            } />
            <Route path="/monitor-layer" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <ScreenMonitorLayer />
              </motion.div>
            } />
            <Route path="/sovereign" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[100]">
                  <SovereignAIPage />
              </motion.div>
            } />
            <Route path="/profile" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <UserProfileView />
              </motion.div>
            } />
            <Route path="/realtime-workspace" element={
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="flex-1 overflow-hidden pt-4 h-full flex flex-col">
                  <RealTimeWorkspace telemetry={telemetry} user={user} />
              </motion.div>
            } />
            <Route path="/chat-matrix" element={
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] bg-[#020202] flex flex-col w-screen h-screen overflow-hidden">
                  <ConversationalChatMatrix />
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
        </AetherisDashboard>
      </div>

      <SystemFooter telemetry={telemetry} />
      <NotificationManager notifications={[...(telemetry?.notifications || []), ...realtimeNotifications]} />
      <GlobalAIOverlay />
      <SandboxSafetyShield />
      <VoiceCommandLayer />
      <IncidentBriefDisplay />
      
      <AnimatePresence>
         {healthScore < 70 && !isAlertBypassed && (
            <SovereignOverrideAlert 
               healthScore={healthScore} 
               onReinitialized={async () => {
                  const data = await api.getSystemStatus();
                  setTelemetryBatched(data);
                  if (data.telemetry.stability >= 0.7) {
                     setIsAlertBypassed(false);
                  }
               }} 
            />
         )}
      </AnimatePresence>
    </div>
    </OmegaOrchestrator>
    </ErrorBoundary>
  );
}

function TelemetryCard({ label, value, sub, color, icon: Icon }: { label: string, value: string, sub: string, color: string, icon: any }) {
  return (
    <Holostage 
      className="p-4 flex items-center gap-4 group shadow-lg cursor-pointer hover:border-white/10"
      maxTilt={12}
    >
      <div 
        style={{ transform: "translateZ(30px)" }}
        className={`p-3 rounded-2xl bg-black/60 border border-white/10 ${color} shadow-inner group-hover:scale-110 transition-transform`}
      >
          <Icon size={20} />
      </div>
      <div 
        style={{ transform: "translateZ(25px)" }}
        className="flex flex-col min-w-0"
      >
          <div className="text-[8px] font-black uppercase text-gray-500 tracking-[0.3em] mb-1">{label}</div>
          <div className={`text-lg font-black tracking-tighter ${color} glow-text truncate leading-tight`}>{value}</div>
          <div className="text-[7px] font-mono text-gray-400 mt-0.5 uppercase opacity-40">{sub}</div>
      </div>
    </Holostage>
  );
}

function HealthRow({ label, value, color = "text-white/80" }: { label: string, value: string, color?: string }) {
    return (
        <div className="flex justify-between items-center py-2 border-b border-white/5">
            <span className="text-[8px] font-black uppercase tracking-widest text-gray-600">{label}</span>
            <span className={`text-[10px] font-mono font-black ${color} tracking-tight`}>{value}</span>
        </div>
    );
}

