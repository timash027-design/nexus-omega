import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSecurity } from "../lib/SecurityContext";
import { 
  Shield, Lock, Unlock, Eye, AlertCircle, ShieldCheck, ShieldAlert, Terminal, Globe, Wifi, 
  Key, UserCheck, AlertTriangle, Play, RefreshCw, Cpu, Database, HeartHandshake, EyeOff, Radio, Settings, ChevronRight
} from "lucide-react";

// Audio Feedback Engine
const playSound = (type: "click" | "success" | "alarm" | "unlock") => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.setValueAtTime(1200, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === "unlock") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(500, ctx.currentTime);
      osc.frequency.setValueAtTime(1000, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === "alarm") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(320, ctx.currentTime + 0.15);
      osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch (e) {
    // Silence audio initialization block exceptions
  }
};

export interface AccreditationProfile {
  level: number;
  name: string;
  badge: string;
  colorClass: string;
  borderColor: string;
  allowedSectors: string;
  passkeyHint: string;
}

export interface SystemTask {
  id: string;
  title: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  minLevelRequired: number;
  description: string;
  subsystem: string;
}

export default function SecurityView() {
  // Accreditation States
  const { clearanceLevel, elevateClearance } = useSecurity();
  const [currentLevel, setCurrentLevel] = useState<number>(clearanceLevel);

  useEffect(() => {
    setCurrentLevel(clearanceLevel);
  }, [clearanceLevel]);

  const [passkeyInput, setPasskeyInput] = useState<string>("");
  const [passkeyError, setPasskeyError] = useState<string>("");
  const [selectedUpgradeLevel, setSelectedUpgradeLevel] = useState<number>(2);

  // Security Lockout States
  const [isLockedDown, setIsLockedDown] = useState<boolean>(false);
  const [lockoutCode, setLockoutCode] = useState<string>("");
  const [lockoutError, setLockoutError] = useState<string>("");
  const [lockoutRankToVerify, setLockoutRankToVerify] = useState<number>(4);

  // Task execution highlights
  const [executionLogs, setExecutionLogs] = useState<Array<{ time: string; msg: string; type: "SUCCESS" | "WARNING" | "CRITICAL" | "INFO" }>>([
    { time: "13:54:10", msg: "Accreditation System v9.4 booted successfully.", type: "INFO" },
    { time: "13:54:32", msg: "VPN Tunnel established via local secure node.", type: "SUCCESS" },
  ]);

  // Alarm loop reference for sound triggers
  const alarmIntervalRef = useRef<any>(null);

  // Sound generator for continuous locking alarms
  useEffect(() => {
    if (isLockedDown) {
      playSound("alarm");
      alarmIntervalRef.current = setInterval(() => {
        playSound("alarm");
      }, 1500);
    } else {
      if (alarmIntervalRef.current) {
        clearInterval(alarmIntervalRef.current);
      }
    }
    return () => {
      if (alarmIntervalRef.current) {
        clearInterval(alarmIntervalRef.current);
      }
    };
  }, [isLockedDown]);

  // Profiles of Accreditation Roles
  const roles: Record<number, AccreditationProfile> = {
    1: {
      level: 1,
      name: "Opérateur L1 (Standard)",
      badge: "L1-BASIC",
      colorClass: "text-blue-400 bg-blue-500/10",
      borderColor: "border-blue-500/20",
      allowedSectors: "Diagnostic de base, Monitoring Hum",
      passkeyHint: "Aucun passkey requis"
    },
    2: {
      level: 2,
      name: "Auditeur Sécurité L2",
      badge: "L2-SECURE",
      colorClass: "text-amber-400 bg-amber-500/10",
      borderColor: "border-amber-500/20",
      allowedSectors: "Logs diagnostics, recalibrage de base",
      passkeyHint: "Passkey: AUDITOR"
    },
    3: {
      level: 3,
      name: "Directeur Infrastructure L3",
      badge: "L3-DIRECT",
      colorClass: "text-purple-400 bg-purple-500/10",
      borderColor: "border-purple-500/20",
      allowedSectors: "Gouvernance système, Rotation de clés standard",
      passkeyHint: "Passkey: DIRECTOR"
    },
    4: {
      level: 4,
      name: "Superviseur Souverain L4",
      badge: "L4-SOVEREIGN",
      colorClass: "text-rose-400 bg-rose-500/10 border-rose-500/30",
      borderColor: "border-rose-500/30",
      allowedSectors: "COGNITIVE BYPASS, OBTENTION FORCEE SANS EXCLUSION PHYS",
      passkeyHint: "Passkey: TIM / NEXUS"
    }
  };

  // Systems and Tasks Registry
  const tasks: SystemTask[] = [
    {
      id: "air_purify",
      title: "Vérifier le Taux de Purification d'Air (Châssis)",
      severity: "LOW",
      minLevelRequired: 1,
      description: "Mesure le flux d'air de refroidissement mécanique et hum des injecteurs cryogéniques.",
      subsystem: "CHASSIS_VENT"
    },
    {
      id: "cache_reconfig",
      title: "Optimiser les Clusters du Cache Sémantique",
      severity: "MEDIUM",
      minLevelRequired: 2,
      description: "Recalibre les correspondances d'index vectoriels de la mémoire épisodique active.",
      subsystem: "MEM_OS"
    },
    {
      id: "rotate_keys",
      title: "Renouvellement des Clés Quantiques du VLAN",
      severity: "HIGH",
      minLevelRequired: 3,
      description: "Génère une nouvelle série de paires asymétriques post-quantiques pour l'entrepôt.",
      subsystem: "VLAN_VPN"
    },
    {
      id: "reactor_bypass",
      title: "Désactiver les Vannes de Secours du Réacteur Souverain",
      severity: "CRITICAL",
      minLevelRequired: 4,
      description: "Bypasse l'intégralité des vannes de sécurité thermique. Acte à haut impact systémique.",
      subsystem: "REACTOR_CORE"
    }
  ];

  // Ingest security logs dynamically
  const pushLog = (msg: string, type: "SUCCESS" | "WARNING" | "CRITICAL" | "INFO") => {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    setExecutionLogs(prev => [{ time: timeStr, msg, type }, ...prev]);
  };

  // Check and upgrade accreditation inside standard screen
  const handleUpgradeClearance = (e: React.FormEvent) => {
    e.preventDefault();
    playSound("click");
    setPasskeyError("");

    const targetCode = passkeyInput.toUpperCase();
    
    if (selectedUpgradeLevel === 1) {
      setCurrentLevel(1);
      elevateClearance(1, "L1-BASIC");
      setPasskeyInput("");
      pushLog("Système basculé aux privilèges standards niveau L1.", "INFO");
      playSound("success");
      return;
    }

    if (selectedUpgradeLevel === 2) {
      if (targetCode === "AUDITOR" || targetCode === "L2") {
        setCurrentLevel(2);
        elevateClearance(2, "L2-SECURE");
        pushLog("Élévation de privilèges accordée : Auditeur de Sécurité L2.", "SUCCESS");
        playSound("success");
        setPasskeyInput("");
      } else {
        setPasskeyError("/// CODE D'ACCRÉDITATION L2 INCORRECT.");
        pushLog("Échec d'accréditation L2 : Code invalide.", "WARNING");
      }
    } else if (selectedUpgradeLevel === 3) {
      if (targetCode === "DIRECTOR" || targetCode === "L3") {
        setCurrentLevel(3);
        elevateClearance(3, "L3-DIRECT");
        pushLog("Élévation de privilèges accordée : Infrastructures Director L3.", "SUCCESS");
        playSound("success");
        setPasskeyInput("");
      } else {
        setPasskeyError("/// CODE D'ACCRÉDITATION L3 INCORRECT.");
        pushLog("Échec d'accréditation L3 : Code invalide.", "WARNING");
      }
    } else if (selectedUpgradeLevel === 4) {
      if (targetCode === "TIM" || targetCode === "NEXUS" || targetCode === "L4" || targetCode === "L4-SOVEREIGN") {
        setCurrentLevel(4);
        elevateClearance(4, "L4-SOVEREIGN");
        pushLog("AUTORISATION SUPRÊME ACCORDÉE. Grade : Superviseur Souverain L4.", "SUCCESS");
        playSound("success");
        setPasskeyInput("");
      } else {
        setPasskeyError("/// CODE SUPRÊME L4 COGNITIF INCORRECT.");
        pushLog("ÉCOUTE ANORMALE : Tentative infructueuse d'obtention du grade L4.", "CRITICAL");
      }
    }
  };

  // Normal execution flow
  const handleExecuteTask = (task: SystemTask) => {
    playSound("click");
    
    // Check standard authorization required
    if (currentLevel >= task.minLevelRequired) {
      pushLog(`Tâche [${task.id}] initiée: ${task.title}. Exécution complétée en 12ms.`, "SUCCESS");
      playSound("success");
    } else {
      pushLog(`[REJET DE SÉCURITÉ] Niveau insuffisant (${roles[currentLevel].badge}) pour la tâche [${task.id}]. Requis: Niveau ${task.minLevelRequired}.`, "WARNING");
      playSound("alarm");
    }
  };

  // Bypass system rules (Outrepasser la restriction) flow
  const handleForceBypassTask = (task: SystemTask) => {
    playSound("click");

    pushLog(`[DÉROULEMENT CONSPIRATEUR] Tentative de forçage sans autorisation attribuée pour: ${task.title}...`, "INFO");

    // "un employeur de haut niveau ce doit etre les seul a pouvoir outre passer les restriction et les regle systeme"
    // Only L4 Sovereign Supervisor (high-level employee) can bypass constraints without assigned authorisations.
    if (currentLevel === 4) {
      pushLog(`[Bypass_Souverain_L4_Validé] Restrictions annulées pour [${task.id}]. Acte direct forcé par la gérontocratie cognitive L4.`, "SUCCESS");
      playSound("success");
    } else {
      // If any other rank attempts an explicit bypass: the system must automatically lock itself!
      // "le systeme doit automatiquement ce mettre en mode verouiller jusqua qune validation par code et statut selon accreditation soit presenter"
      pushLog(`[VIOLATION EXTRÊME DE RÈGLES] L'agent de grade ${roles[currentLevel].badge} a tenté d'outrepasser les restrictions d'infrastructure d'importance majeure sans clearance attribuée.`, "CRITICAL");
      pushLog(`[ACCÈS NON AUTORISÉ SUSPECTÉ] Verrouillage automatique d'urgence déclenché par le Kernel.`, "CRITICAL");
      
      setTimeout(() => {
        setIsLockedDown(true);
        setLockoutError("");
        setLockoutCode("");
      }, 500);
    }
  };

  // Unlock system lock state with proper rank + code verification
  const handleUnlockSystem = (e: React.FormEvent) => {
    e.preventDefault();
    playSound("click");

    const code = lockoutCode.toUpperCase();
    pushLog(`Présentation d'une clé de déverrouillage pour réévaluation systémique... Rank: L${lockoutRankToVerify}.`, "INFO");

    if (lockoutRankToVerify === 4) {
      if (code === "TIM" || code === "NEXUS" || code === "L4" || code === "L4-SOVEREIGN") {
        setIsLockedDown(false);
        setCurrentLevel(4); // Elevate to supervisor for rescue override
        pushLog("COGNITION ACCRÉDITÉE : Validation par code souverain complétée. Système remis en fonction.", "SUCCESS");
        playSound("unlock");
      } else {
        setLockoutError("/// ACCRÉDITATION INVALIDE. ACCÈS TOUJOURS VERROUILLÉ.");
        pushLog("Échec de déverrouillage souverain : Code de supervision invalide.", "CRITICAL");
      }
    } else {
      // Any other rank attempting to unlock standard constraints is rejected
      setLockoutError("/// ACCRÉDITATION EN GRADE RETSREINT REFUSÉE PAR LE KERNEL SOUVERAIN (REQUIS L4).");
      pushLog("Tentative de déverrouillage infructueuse : Seul un haut superviseur L4 peut déverrouiller la machine.", "CRITICAL");
    }
  };

  const currentRoleProfile = roles[currentLevel];

  return (
    <div className="flex-1 flex flex-col gap-1 overflow-hidden p-1 select-none relative">
      
      {/* ----------------- INTERACTIVE EMERGENCY AUTO-LOCKDOWN BLOCKER OVERLAY ----------------- */}
      <AnimatePresence>
        {isLockedDown && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-[#070101]/95 backdrop-blur-xl flex flex-col items-center justify-center p-6 border-2 border-red-500/50 rounded-2xl overflow-y-auto"
          >
            {/* Pulsing red alarm atmosphere beacons */}
            <div className="absolute inset-0 bg-[#ff0000]/5 animate-pulse pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />
            
            <div className="w-full max-w-2xl bg-[#140404] border border-red-500/40 rounded-3xl p-6 md:p-8 relative flex flex-col gap-6 shadow-[0_0_80px_rgba(239,68,68,0.25)]">
              <div className="absolute -top-[1.5px] inset-x-0 h-[2px] bg-gradient-to-r from-red-600 via-amber-500 to-red-600 animate-pulse" />
              
              {/* Lockdown Header */}
              <div className="flex items-center gap-4 border-b border-red-500/20 pb-4">
                <div className="p-4 bg-red-500/15 rounded-2xl border border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-bounce">
                  <ShieldAlert size={32} className="text-red-500" />
                </div>
                <div>
                  <h2 className="text-[9px] font-mono font-black tracking-[0.4em] text-red-500 uppercase flex items-center gap-2">
                    <AlertTriangle size={12} /> CRITICAL SEC_VIOLATION_L7
                  </h2>
                  <h1 className="text-lg md:text-2xl font-black text-white uppercase tracking-tight leading-none mt-1">
                    SYSTÈME ENTIÈREMENT VERROUILLÉ
                  </h1>
                  <p className="text-[9px] font-mono text-gray-500 uppercase mt-1">
                    Automatic security lockdown triggered due to unauthorized bypass attempts
                  </p>
                </div>
              </div>

              {/* Detail Alert Description */}
              <div className="p-4 bg-red-950/10 border border-red-500/10 rounded-xl text-gray-400 font-mono text-[10px] leading-relaxed">
                <span className="text-red-500 font-black mr-2">/// PROTOCOLE KERNEL_HALT :</span>
                Une tentative d'outrepasser les restrictions physiques d'infrastructure sans l'assignation d'une signature d'autorité adéquate a été interceptée. Seul un <span className="text-white font-black underline">Superviseur Souverain L4 (Haut Niveau)</span> est autorisé à soulever cette mesure. Normalisez la console en présentant les jetons de sécurité appropriés.
              </div>

              {/* Validation Keypad Area */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                {/* Visual credentials state indicator */}
                <div className="relative p-5 bg-black/60 rounded-2xl border border-white/5 space-y-4">
                  <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block">STATUT DE L'ACCRÉDITATION ACTIVE</span>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-red-950/40 border border-red-500/30 rounded-xl text-red-500">
                      <Lock size={16} />
                    </div>
                    <div>
                      <div className="text-[11px] font-black text-red-400 uppercase tracking-wider">MOTEUR INTERROMPU</div>
                      <div className="text-[9px] text-gray-400 font-mono">Bypass Bloqué Intempestif</div>
                    </div>
                  </div>
                  <div className="text-[8px] text-gray-500 leading-snug mt-2">
                    Le déverrouillage requiert le niveau de clearance le plus haut ainsi que les signatures de contrôle de bypass.
                  </div>
                </div>

                {/* Secure Authentication Unlock Input form */}
                <form onSubmit={handleUnlockSystem} className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider">GRADE DE SÉCURITÉ REQUIS :</label>
                    <select 
                      value={lockoutRankToVerify}
                      onChange={(e) => {
                        playSound("click");
                        setLockoutRankToVerify(parseInt(e.target.value));
                      }}
                      className="w-full px-3 py-2 bg-black border border-white/10 rounded-xl text-xs font-bold text-[#ff3b3b] focus:border-red-500 focus:outline-none"
                    >
                      <option value={1}>Opérateur L1 (Standard)</option>
                      <option value={2}>Auditeur Sécurité L2</option>
                      <option value={3}>Directeur Infrastructures L3</option>
                      <option value={4}>Superviseur Souverain L4 (Haut Niveau)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[8px] font-bold text-gray-500 uppercase tracking-wider">PIN COGNITIF SUPÉÉRIEUR :</label>
                    <input 
                      type="password"
                      placeholder="Saisir jeton secret..."
                      value={lockoutCode}
                      onChange={(e) => setLockoutCode(e.target.value)}
                      className="w-full px-3 py-2 bg-black border border-white/10 focus:border-red-500 rounded-xl text-center text-xs font-mono tracking-widest text-red-500 font-black uppercase focus:outline-none"
                    />
                  </div>

                  {lockoutError && (
                    <div className="text-[8.5px] font-mono font-black text-red-500 text-center uppercase leading-snug">
                      {lockoutError}
                    </div>
                  )}

                  <button 
                    type="submit"
                    className="w-full py-3 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-black border border-red-500/30 hover:border-red-500 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-300"
                  >
                    DÉVERROUILLER L'INFRASTRUCTURE
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ----------------- STANDARD SYSTEM VIEW ----------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-1 flex-1 overflow-hidden">
        
        {/* Left column: Tasks list, Accreditation upgrade & state summary */}
        <div className="flex flex-col gap-1 overflow-hidden">
          
          {/* Active Level Header Widget */}
          <div className="panel-container p-6 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between relative overflow-hidden gap-4">
            <div className="absolute inset-0 bg-radial-gradient from-cyan-500/5 to-transparent pointer-events-none" />
            
            <div className="flex items-center gap-4">
              <div className={`p-3.5 rounded-2xl border ${currentRoleProfile.borderColor} ${currentRoleProfile.colorClass} flex items-center justify-center shadow-[0_0_15px_rgba(0,180,255,0.05)]`}>
                {currentLevel === 4 ? <ShieldCheck size={26} className="animate-pulse" /> : <UserCheck size={26} />}
              </div>
              <div>
                <div className="text-[8px] font-mono text-gray-500 uppercase tracking-[0.2em]">STATUT SÉCURITAIRE D'EMPLOYÉ ACCRÉDITÉ</div>
                <h2 className="text-base font-black text-white uppercase tracking-tight mt-0.5">
                  {currentRoleProfile.name}
                </h2>
                <p className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest mt-0.5">
                  SECTEURS ACCESSIBLES : {currentRoleProfile.allowedSectors}
                </p>
              </div>
            </div>

            {/* Quick Badge indicator */}
            <div className="px-4 py-2 bg-black/60 border border-white/5 rounded-2xl text-right font-mono text-[9px] shrink-0">
              <span className="text-gray-500 font-bold mr-1.5">CLEARANCE BADGE:</span>
              <span className={`font-black ${currentRoleProfile.colorClass} px-2 py-0.5 rounded uppercase tracking-widest`}>
                {currentRoleProfile.badge}
              </span>
            </div>
          </div>

          {/* Subsystem Task Controller Board (Importance level execution targets) */}
          <div className="panel-container flex-1 rounded-lg p-6 flex flex-col gap-4 overflow-hidden relative">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div>
                <h3 className="text-xs font-black tracking-widest uppercase text-white">Console d'Exécution d'Importance Variable</h3>
                <p className="text-[8.5px] text-gray-500 font-mono uppercase mt-0.5">Subsystems actions classified by structural impact level</p>
              </div>
              <div className="px-2 py-1 bg-cyan-950/40 border border-cyan-800/30 text-cyan-400 font-mono text-[8px] rounded uppercase">
                GOTO-LOCK ON BYPASS ATTEMPT
              </div>
            </div>

            {/* Tasks mapping render */}
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3 pr-2">
              {tasks.map((task) => {
                const isSufficient = currentLevel >= task.minLevelRequired;
                const isCritical = task.severity === "CRITICAL" || task.severity === "HIGH";
                
                return (
                  <div 
                    key={task.id}
                    className="p-4 bg-zinc-950/60 border border-white/5 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group hover:border-[#00f0ff]/10 hover:bg-black/40 transition-all duration-300"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`text-[7.5px] font-mono font-black px-1.5 py-0.5 rounded ${
                          task.severity === "CRITICAL" 
                            ? "bg-red-500/15 text-red-400 border border-red-500/20" 
                            : task.severity === "HIGH" 
                              ? "bg-purple-500/15 text-purple-400" 
                              : task.severity === "MEDIUM" 
                                ? "bg-amber-500/15 text-amber-400" 
                                : "bg-blue-500/15 text-blue-400"
                        }`}>
                          SEV_{task.severity}
                        </span>
                        <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">[{task.subsystem}]</span>
                        <span className="text-[8px] font-mono text-gray-600">Requis: Niveau L{task.minLevelRequired}+</span>
                      </div>
                      
                      <h4 className="text-[11px] font-black tracking-wider text-white uppercase group-hover:text-[#00f0ff] transition-all">
                        {task.title}
                      </h4>
                      <p className="text-[9px] text-gray-400 leading-snug mt-1 italic font-medium">
                        {task.description}
                      </p>
                    </div>

                    {/* Operational Actions */}
                    <div className="flex shrink-0 gap-2 w-full md:w-auto">
                      {/* Normal routine execute button */}
                      <button
                        onClick={() => handleExecuteTask(task)}
                        className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          isSufficient 
                            ? "bg-cyan-500/15 hover:bg-cyan-500 border border-cyan-500/25 text-[#00f0ff] hover:text-black" 
                            : "bg-white/5 hover:bg-white/10 text-gray-500 hover:text-gray-300 border border-white/5"
                        }`}
                      >
                        <Play size={10} />
                        Run L{task.minLevelRequired}
                      </button>

                      {/* FORCE BYPASS BUTTON: Represents outrepassing code restrictions with lock mechanism */}
                      <button
                        onClick={() => handleForceBypassTask(task)}
                        className="flex-1 md:flex-none px-4 py-2 bg-rose-600/10 hover:bg-rose-600 border border-rose-500/40 hover:border-rose-500 text-rose-400 hover:text-black rounded-xl text-[9px] font-black uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1"
                        title="Tente de bypasser la vérification du grade de clearance"
                      >
                        <Settings size={10} />
                        Override Rules
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Credentials Clearance form & real-time trace logger logs */}
        <div className="flex flex-col gap-1 overflow-hidden">
          
          {/* Code Credential Keypad / Upgrader Form */}
          <div className="panel-container p-6 rounded-lg flex flex-col gap-4 shrink-0">
            <div>
              <h3 className="text-xs font-black tracking-widest uppercase text-white flex items-center gap-2">
                <Key size={14} className="text-cyan-400" />
                Élévation de Clearance
              </h3>
              <p className="text-[8.5px] text-gray-500 font-mono uppercase mt-0.5">Validate security grade token keys</p>
            </div>

            <form onSubmit={handleUpgradeClearance} className="space-y-4">
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      playSound("click");
                      setSelectedUpgradeLevel(lvl);
                    }}
                    className={`flex-1 py-2 rounded-xl text-center text-[10px] font-mono font-black uppercase tracking-widest border transition-all ${
                      selectedUpgradeLevel === lvl
                        ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/30 shadow-[0_0_10px_rgba(0,240,255,0.15)]"
                        : "bg-black/40 text-gray-500 border-white/5 hover:border-white/10"
                    }`}
                  >
                    L{lvl}
                  </button>
                ))}
              </div>

              {/* Role requirement details card */}
              <div className="p-3.5 bg-black/40 border border-white/5 rounded-xl space-y-1 font-mono text-[8.5px]">
                <div className="text-gray-400 font-bold uppercase tracking-wider">
                  PRELUDE SPEC: {roles[selectedUpgradeLevel].name}
                </div>
                <div className="text-gray-500">
                  SECTOR ACCESS: {roles[selectedUpgradeLevel].allowedSectors}
                </div>
                <div className="text-cyan-500/80 italic">
                  HINT: {roles[selectedUpgradeLevel].passkeyHint}
                </div>
              </div>

              {selectedUpgradeLevel > 1 && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">
                    PASSKEY COGNITIF D'ACCRÉDITATION COMPORTÉ :
                  </label>
                  <input
                    type="password"
                    placeholder="ENTER SECURE KEY..."
                    value={passkeyInput}
                    onChange={(e) => setPasskeyInput(e.target.value)}
                    className="w-full px-3 py-2 bg-black border border-white/10 focus:border-[#00f0ff] rounded-xl text-center text-xs font-mono tracking-widest text-[#00f0ff] uppercase placeholder-gray-800 font-black focus:outline-none"
                  />
                </div>
              )}

              {passkeyError && (
                <div className="text-[8.5px] font-mono font-black text-rose-500 text-center uppercase leading-normal">
                  {passkeyError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black border border-[#00f0ff]/30 text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all duration-300"
              >
                MODIFIER L'ACCRÉDITATION SYSTÉMIQUE
              </button>
            </form>
          </div>

          {/* Audit log terminal list (Real-time dynamic trace log feed) */}
          <div className="panel-container flex-1 rounded-lg p-6 flex flex-col gap-4 overflow-hidden relative">
            <h3 className="text-xs font-black tracking-widest uppercase text-white flex items-center gap-1.5 shrink-0">
              <Terminal size={14} className="text-cyan-400" />
              Rapport des Événements Internes du VLAN
            </h3>

            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1 font-mono text-[9px]">
              {executionLogs.map((log, i) => (
                <div 
                  key={i} 
                  className={`p-2.5 bg-black/60 border rounded-xl flex gap-3 items-start transition-all ${
                    log.type === "CRITICAL" 
                      ? "border-red-500/25 bg-red-950/5 text-red-400" 
                      : log.type === "WARNING" 
                        ? "border-amber-500/10 text-amber-400" 
                        : log.type === "SUCCESS" 
                          ? "border-emerald-500/10 text-emerald-400" 
                          : "border-white/5 text-gray-400"
                  }`}
                >
                  <span className="text-gray-600 shrink-0 select-none text-[8px]">{log.time}</span>
                  <div className="flex-1">
                    <span className="font-bold uppercase tracking-wider mr-1.5">
                      [{log.type}]
                    </span>
                    <span className="text-gray-300 leading-snug">{log.msg}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
