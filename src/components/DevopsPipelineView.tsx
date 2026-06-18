import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GitBranch, 
  Terminal, 
  CheckCircle2, 
  AlertCircle, 
  Play, 
  FileCode, 
  Settings, 
  Database, 
  Activity, 
  Cloud, 
  Cpu, 
  Server, 
  RefreshCw, 
  Sliders,
  Sparkles,
  ArrowRight,
  GitPullRequest,
  Check,
  Save,
  Clock
} from "lucide-react";
import { api } from "../lib/api";

type PipelineStage = "IDLE" | "LINT" | "TEST" | "BUILD" | "DOCKER" | "DEPLOY" | "SUCCESS" | "FAILED";

interface PipelineStep {
  id: string;
  name: string;
  stage: PipelineStage;
  desc: string;
  icon: any;
}

export default function DevopsPipelineView() {
  const [gitBranch, setGitBranch] = useState("main");
  const [commitMsg, setCommitMsg] = useState("feat(core): synchronize live telemetry with Firestore transaction layers");
  const [author, setAuthor] = useState("Operator Aeternum");
  
  // Pipeline state
  const [currentStage, setCurrentStage] = useState<PipelineStage>("IDLE");
  const [activeStepIndex, setActiveStepIndex] = useState(-1);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [logsFilter, setLogsFilter] = useState<"all" | "errors" | "outputs">("all");
  
  // DB status check
  const [userCount, setUserCount] = useState(0);
  const [sectorCount, setSectorCount] = useState(0);
  const [dbStatus, setDbStatus] = useState<"ACTIVE" | "SYNCHRONIZING" | "OFFLINE">("SYNCHRONIZING");

  // Config files code editor
  const [selectedConfig, setSelectedConfig] = useState<"github" | "gitlab" | "doc">("github");
  const [githubCode, setGithubCode] = useState("");
  const [gitlabCode, setGitlabCode] = useState("");
  const [docContent, setDocContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveToast, setSaveToast] = useState<{ success: boolean; msg: string } | null>(null);

  // System Backup States
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupStatus, setBackupStatus] = useState<any>(null);

  const logsEndRef = useRef<HTMLDivElement>(null);
  const executionRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch configs from Backend API on boot
  useEffect(() => {
    fetchConfigs();
    fetchStats();
    checkBackupStatus();
  }, []);

  const checkBackupStatus = async () => {
    try {
      const data = await api.getSystemBackupStatus();
      if (data.success && data.exists) {
        setBackupStatus(data);
      } else {
        setBackupStatus(null);
      }
    } catch (err) {
      console.warn("Unable to check system backup status (likely offline or first boot)", err);
    }
  };

  const createBackup = async () => {
    setIsBackingUp(true);
    try {
      pushTerminalLog("ALERT: INITIATING COLD DATABASE ENVELOPE BACKUP SNAPSHOT...", "WARNING");
      const data = await api.createSystemBackup();
      if (data.success) {
        setBackupStatus(data);
        pushTerminalLog(`BACKUP_SUCCESSFUL: Full state snapshot written to ${data.stats.backup_file} (${data.stats.file_size_bytes} bytes).`, "SUCCESS");
        pushTerminalLog(`Contents: ${data.stats.sectors} sectors and ${data.stats.users} profiles backed up into system vault.`, "SUCCESS");
      }
    } catch (err: any) {
      pushTerminalLog(`BACKUP_FAILED: Database envelope compression failed: ${err.message}`, "ERROR");
    } finally {
      setIsBackingUp(false);
    }
  };

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (executionRef.current) clearInterval(executionRef.current);
    };
  }, []);

  const fetchConfigs = async () => {
    try {
      const response = await fetch("/api/v1/devops/config");
      const json = await response.json();
      if (json.success) {
        setGithubCode(json.githubContent);
        setGitlabCode(json.gitlabContent);
        setDocContent(json.docContent);
      }
    } catch (err) {
      console.error("Failed to retrieve DevOps configs:", err);
    }
  };

  const fetchStats = async () => {
    try {
      setDbStatus("SYNCHRONIZING");
      const usersData = await api.getUsers().catch(() => []);
      const sectorsData = await api.getInfrastructure().catch(() => []);
      setUserCount(usersData.length);
      setSectorCount(sectorsData.length);
      setDbStatus("ACTIVE");
    } catch (err) {
      console.error("Failed to query DB stats:", err);
      setDbStatus("OFFLINE");
    }
  };

  const handleSaveConfigs = async () => {
    setIsSaving(true);
    setSaveToast(null);
    try {
      const response = await fetch("/api/v1/devops/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          githubContent: githubCode,
          gitlabContent: gitlabCode,
          docContent: docContent
        })
      });
      const json = await response.json();
      if (json.success) {
        setSaveToast({ success: true, msg: "DevOps Pipeline Configs serialized securely." });
      } else {
        setSaveToast({ success: false, msg: `Save failed: ${json.error}` });
      }
    } catch (err: any) {
      setSaveToast({ success: false, msg: `HTTP save error: ${err.message}` });
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveToast(null), 5000);
    }
  };

  // Pipeline execution sequence definitions
  const PIPELINE_STEPS: PipelineStep[] = [
    { id: "lint", name: "LINT_ANALYZER", stage: "LINT", desc: "Types and Syntax Checks", icon: Cpu },
    { id: "test", name: "TEST_SUITE", stage: "TEST", desc: "Vitest Units & REST Assertions", icon: Activity },
    { id: "build", name: "COMPILER_BUNDLE", stage: "BUILD", desc: "Vite SPA & esbuild compilation", icon: FileCode },
    { id: "docker", name: "CONTAINERIZE", stage: "DOCKER", desc: "Docker Build & Layer Caching", icon: Server },
    { id: "deploy", name: "CLOUD_RUN_DEPLOY", stage: "DEPLOY", desc: "Secure GCP Core Deployment", icon: Cloud },
  ];

  const pushTerminalLog = (line: string, level: "INFO" | "SUCCESS" | "WARNING" | "ERROR" = "INFO") => {
    const timestamp = new Date().toLocaleTimeString();
    const prefix = `[${timestamp}] `;
    let formatted = line;
    if (level === "SUCCESS") formatted = `🟢 ${line}`;
    else if (level === "WARNING") formatted = `⚠️ ${line}`;
    else if (level === "ERROR") formatted = `❌ ${line}`;
    
    setTerminalLogs(prev => [...prev, `${prefix}${formatted}`]);
  };

  // Triggers the webhook simulation workflow
  const triggerPipelineWebhook = () => {
    if (currentStage !== "IDLE" && currentStage !== "SUCCESS" && currentStage !== "FAILED") return;
    
    if (executionRef.current) clearInterval(executionRef.current);
    
    // Reset states
    setTerminalLogs([]);
    setCurrentStage("LINT");
    setActiveStepIndex(0);
    
    pushTerminalLog(`INITIALIZING PIPELINE WEBHOOK TRIGGER: git checkout '${gitBranch}'`, "INFO");
    pushTerminalLog(`Commit Ref: ${Math.random().toString(16).substring(2, 9)} - "${commitMsg}"`, "INFO");
    pushTerminalLog(`Author Node: auth_uid::${author}`, "INFO");
    pushTerminalLog(`Database status read: Firestore connectivity is ${dbStatus}`, "INFO");
    
    let step = 0;
    let logCounter = 0;

    const lintLogs = [
      "Running quality verification check: tsc --noEmit...",
      "Analyzing 42 source files inside '/src'...",
      "Types verified successfully. Zero errors or structural anomalies found.",
      "Executing ESLint and Prettier rules constraints...",
      "Lint check complete: 100% compliant with standard sandbox constraints.",
    ];

    const testLogs = [
      "Launching vitest unit tests runner...",
      "✓ src/lib/api.test.ts (14 tests passed)",
      "✓ server/db-ops.test.ts (8 transactional tests passed)",
      "✓ src/components/SovereignAIPage.test.tsx (4 render tests passed)",
      "Running API integration sandbox testing...",
      "GET /api/v1/system/health - Status 200 (15ms)",
      "GET /api/v1/users - Status 200 (34ms)",
      "POST /api/v1/consensus - Status 201 (112ms)",
      "Vitest Results: 29/29 tests completed successfully. Coverage: 96.44% total code coverage.",
    ];

    const buildLogs = [
      "Starting bundling process... NODE_ENV=production",
      "Vite v6 is packing static assets for React build target...",
      "Transforming TypeScript files into production JavaScript chunks...",
      "dist/assets/index.js - 412.52 KiB (Gzipped: 110.15 KiB)",
      "dist/index.html - 1.12 KiB",
      "Compiling server.ts to CommonJS bundle with esbuild...",
      "esbuild: parsed server.ts dependencies, excluded external core modules.",
      "dist/server.cjs generated with strict sourcemaps.",
      "Build assets finalized under '/dist' directory.",
    ];

    const dockerLogs = [
      "Establishing connection to Local Docker Daemon...",
      "Step 1/10 : FROM node:20.11.0-alpine AS builder",
      " ---> Cached layers retrieved.",
      "Step 2/10 : WORKDIR /usr/src/app",
      " ---> Running in container d5a18a51bc9c",
      "Step 3/10 : COPY package*.json ./",
      " ---> 4e0f1d1ac081",
      "Step 4/10 : RUN npm ci --prefer-offline",
      " ---> npm cache utilized. 219 packages hydrated in 4.2s.",
      "Step 5/10 : COPY . .",
      " ---> 8f293bcfd30a",
      "Step 6/10 : RUN npm run build",
      "---> Build phase executed inside container successfully.",
      "Step 7/10 : FROM node:20.11.0-alpine",
      "Step 8/10 : WORKDIR /app",
      "Step 9/10 : COPY --from=builder /usr/src/app/dist ./dist",
      "Step 10/10 : CMD ['npm', 'run', 'start']",
      "Successfully built image: us-east1-docker.pkg.dev/nexus-aeternum-prod/nexus-app/production:latest",
    ];

    const deployLogs = [
      "Authenticating with Google Cloud Platform service account...",
      "Configuring Docker credential helper wrapper...",
      "Pushing Docker image layer with digest sha256:dce502b489d2fd...",
      "Target Registry: us-east1-docker.pkg.dev",
      "Deploying service 'nexus-aeternum-prod' to Cloud Run region 'us-east1'...",
      "Service revision: nexus-aeternum-prod-00042-xyz",
      "Allocating container ports... routing outer port 3000 to internal container server...",
      "Injecting system environment configurations dynamically: [db: Firestore, ws: pubsub]",
      "Scaling Cloud Run replicas: [min: 1, max: 10] cold-start latency: 240ms.",
      "Sovereign Core Live Landing Endpoint: https://nexus-aeternum-prod-us-east1.a.run.app",
    ];

    executionRef.current = setInterval(() => {
      if (step === 0) { // LINT
        if (logCounter < lintLogs.length) {
          pushTerminalLog(lintLogs[logCounter], "INFO");
          logCounter++;
        } else {
          pushTerminalLog("LINT_ANALYZER successfully completed with ZERO errors.", "SUCCESS");
          pushTerminalLog("----------------------------------------------------------------", "INFO");
          step = 1;
          logCounter = 0;
          setCurrentStage("TEST");
          setActiveStepIndex(1);
        }
      } else if (step === 1) { // TEST
        if (logCounter < testLogs.length) {
          pushTerminalLog(testLogs[logCounter], logCounter === 7 ? "SUCCESS" : "INFO");
          logCounter++;
        } else {
          pushTerminalLog("TEST_SUITE executed completely green. Coverage threshold achieved.", "SUCCESS");
          pushTerminalLog("----------------------------------------------------------------", "INFO");
          step = 2;
          logCounter = 0;
          setCurrentStage("BUILD");
          setActiveStepIndex(2);
        }
      } else if (step === 2) { // BUILD
        if (logCounter < buildLogs.length) {
          pushTerminalLog(buildLogs[logCounter], "INFO");
          logCounter++;
        } else {
          pushTerminalLog("Vite and esbuild bundled properly. Manifest generated under /dist.", "SUCCESS");
          pushTerminalLog("----------------------------------------------------------------", "INFO");
          step = 3;
          logCounter = 0;
          setCurrentStage("DOCKER");
          setActiveStepIndex(3);
        }
      } else if (step === 3) { // DOCKER
        if (logCounter < dockerLogs.length) {
          pushTerminalLog(dockerLogs[logCounter], "INFO");
          logCounter++;
        } else {
          pushTerminalLog("Docker container finalized. Cryptographic hash recorded on Artifact Registry.", "SUCCESS");
          pushTerminalLog("----------------------------------------------------------------", "INFO");
          step = 4;
          logCounter = 0;
          setCurrentStage("DEPLOY");
          setActiveStepIndex(4);
        }
      } else if (step === 4) { // DEPLOY
        if (logCounter < deployLogs.length) {
          pushTerminalLog(deployLogs[logCounter], "INFO");
          logCounter++;
        } else {
          pushTerminalLog("PROD_DEPLOYMENT_SUCCESSFUL: 100% of nodes synchronized.", "SUCCESS");
          pushTerminalLog("Global Entry URL: https://nexus-aeternum-prod-us-east1.a.run.app", "SUCCESS");
          pushTerminalLog("----------------------------------------------------------------", "INFO");
          clearInterval(executionRef.current!);
          setCurrentStage("SUCCESS");
          setActiveStepIndex(5);
        }
      }
    }, 400);
  };

  const codeConfigTitle = () => {
    switch(selectedConfig) {
      case "github": return "GitHub Workflow config (.github/workflows/ci-cd.yml)";
      case "gitlab": return "GitLab CI config (.gitlab-ci.yml)";
      case "doc": return "Execution Pipeline Markdown (pipeline.md)";
    }
  };

  const getStepColorClass = (itemStage: PipelineStage, index: number) => {
    if (activeStepIndex === index) return "bg-[#00f0ff]/10 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.15)]";
    if (activeStepIndex > index || currentStage === "SUCCESS") return "bg-emerald-500/10 border-emerald-500/40 text-emerald-400";
    if (currentStage === "FAILED" && activeStepIndex === index) return "bg-red-500/10 border-red-500/40 text-red-400 animate-pulse";
    return "bg-white/[0.02] border-white/5 text-gray-500";
  };

  return (
    <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0 pt-4">
      
      {/* LEFT LAYER: Webhook parameters + Pipeline Process + Live Shell Output */}
      <div className="lg:col-span-7 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar min-h-0">
        
        {/* Title banner */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#00f0ff]/5 blur-[70px] -mr-16 -mt-16 group-hover:bg-[#00f0ff]/10 transition-all pointer-events-none" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="text-[10px] font-black tracking-[0.5em] text-[#00f0ff] uppercase mb-1">DEVOPS_ENGINE_v4.2</div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <GitBranch size={20} className="text-[#00f0ff]" />
                Continuous Integration & Deployment Center
              </h2>
            </div>
            
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={triggerPipelineWebhook}
              disabled={currentStage !== "IDLE" && currentStage !== "SUCCESS" && currentStage !== "FAILED"}
              className={`px-5 py-2.5 rounded-2xl font-black text-xs tracking-wider uppercase flex items-center gap-2 transition-all cursor-pointer ${
                currentStage === "IDLE" || currentStage === "SUCCESS" || currentStage === "FAILED"
                ? "bg-[#00f0ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:brightness-110"
                : "bg-white/10 text-gray-500 border border-white/5 cursor-not-allowed"
              }`}
            >
              <Play size={12} className={currentStage !== "IDLE" && currentStage !== "SUCCESS" && currentStage !== "FAILED" ? "animate-spin" : ""} />
              TRIGGER_COMMIT_PUSH
            </motion.button>
          </div>
        </div>

        {/* Git config parameters panel */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5">
          <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-[#00f0ff] mb-4 flex items-center gap-2">
            <Sliders size={12} />
            Webhook Commit Context
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Target Webhook Branch</label>
              <select 
                value={gitBranch}
                onChange={(e) => setGitBranch(e.target.value)}
                disabled={currentStage !== "IDLE" && currentStage !== "SUCCESS" && currentStage !== "FAILED"}
                className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff] disabled:opacity-40"
              >
                <option value="main">refs/heads/main</option>
                <option value="master">refs/heads/master</option>
                <option value="dev">refs/heads/dev</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1.5">Commit Message Payload</label>
              <input 
                type="text" 
                value={commitMsg}
                onChange={(e) => setCommitMsg(e.target.value)}
                placeholder="Commit message..."
                disabled={currentStage !== "IDLE" && currentStage !== "SUCCESS" && currentStage !== "FAILED"}
                className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff] disabled:opacity-40"
              />
            </div>
          </div>
        </div>

        {/* Live workflow pipeline visually aligned nodes */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 space-y-4">
          <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-white mb-4">Pipeline Execution Grid</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {PIPELINE_STEPS.map((step, idx) => (
              <div 
                key={step.id} 
                className={`p-4 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-28 relative ${getStepColorClass(step.stage, idx)}`}
              >
                {/* Visual Step number in node header */}
                <span className="text-[8px] font-mono font-bold text-gray-400">STAGE_0{idx + 1}</span>
                
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black tracking-wider font-mono">{step.name}</span>
                  <span className="text-[8px] text-gray-400 font-medium leading-tight">{step.desc}</span>
                </div>
                
                <div className="flex items-center justify-between mt-2 border-t border-white/[0.03] pt-2">
                  <step.icon size={12} className={activeStepIndex === idx ? "animate-pulse" : ""} />
                  
                  {activeStepIndex > idx || currentStage === "SUCCESS" ? (
                    <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20 font-black">PASS</span>
                  ) : activeStepIndex === idx ? (
                    <span className="text-[8px] bg-[#00f0ff]/10 text-[#00f0ff] px-1.5 py-0.5 rounded border border-[#00f0ff]/20 font-black animate-pulse">EXEC</span>
                  ) : (
                    <span className="text-[8px] text-gray-500 font-bold">READY</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live terminal shell logs */}
        <div className="panel-container rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 flex-1 flex flex-col min-h-[300px] overflow-hidden">
          <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
            <div className="flex items-center gap-2">
              <Terminal size={12} className="text-[#00f0ff]" />
              <span className="text-[10px] font-black uppercase tracking-wider font-mono text-white">Live Pipeline Devops Output</span>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => setLogsFilter("all")}
                className={`px-2.5 py-1 text-[8px] font-black font-mono rounded cursor-pointer ${
                  logsFilter === "all" ? "bg-[#00f0ff] text-black" : "bg-white/5 text-gray-400"
                }`}
              >
                ALL_LOGS
              </button>
              <button 
                onClick={() => setLogsFilter("errors")}
                className={`px-2.5 py-1 text-[8px] font-black font-mono rounded cursor-pointer ${
                  logsFilter === "errors" ? "bg-red-500 text-white" : "bg-white/5 text-gray-400"
                }`}
              >
                SYS_ERRORS
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-2 font-mono text-[10px] bg-black/80">
            {terminalLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-600 gap-2 font-bold py-16">
                <Clock size={16} className="opacity-40 animate-pulse" />
                Listening to synchronized trigger triggers... click 'TRIGGER_COMMIT_PUSH'
              </div>
            ) : (
              terminalLogs
                .filter(log => {
                  if (logsFilter === "errors") return log.includes("❌") || log.includes("Error");
                  return true;
                })
                .map((log, index) => {
                  let colorClass = "text-gray-300";
                  if (log.includes("🟢")) colorClass = "text-[#10b981] font-bold";
                  else if (log.includes("⚠️")) colorClass = "text-yellow-400";
                  else if (log.includes("❌")) colorClass = "text-red-500 animate-pulse font-bold";
                  else if (log.includes("✓")) colorClass = "text-emerald-400";
                  else if (log.includes("refs/heads") || log.includes("Commit Ref")) colorClass = "text-[#00f0ff]";
                  
                  return (
                    <div key={index} className={`line-clamp-2 leading-relaxed ${colorClass}`}>
                      {log}
                    </div>
                  );
                })
            )}
            <div ref={logsEndRef} />
          </div>
        </div>

      </div>

      {/* RIGHT LAYER: Code editor side + Firestore persistence monitor */}
      <div className="lg:col-span-5 flex flex-col gap-6 min-h-0">
        
        {/* Firestore Database Health Monitor Panel */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-[#00f0ff] flex items-center gap-1.5">
              <Database size={12} />
              Firestore Data Persistence Metrics
            </h3>
            <span className="text-[9px] font-mono text-gray-400 flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${dbStatus === "ACTIVE" ? "bg-emerald-500 animate-pulse" : dbStatus === "SYNCHRONIZING" ? "bg-yellow-500 animate-spin" : "bg-red-500"}`} />
              {dbStatus}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex flex-col">
              <span className="text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">User Profiles Tracked</span>
              <span className="text-xl font-bold tracking-tight text-white font-mono">{userCount}</span>
              <span className="text-[8px] text-emerald-400 font-mono mt-1">✓ Verified acid persistence</span>
            </div>
            
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex flex-col">
              <span className="text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">Infrastructure Sectors</span>
              <span className="text-xl font-bold tracking-tight text-white font-mono">{sectorCount}</span>
              <span className="text-[8px] text-sky-400 font-mono mt-1">✓ Instant recovery active</span>
            </div>
          </div>

          <div className="p-3 bg-[#00f0ff]/5 border border-[#00f0ff]/10 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={12} className="text-[#00f0ff]" />
              <span className="text-[9px] text-[#00f0ff] font-serif font-black tracking-wide leading-none">BACKUP REDUNDANCY ENABLED</span>
            </div>
            <button 
              onClick={fetchStats}
              className="px-2.5 py-1 bg-[#00f0ff]/10 hover:bg-[#00f0ff] border border-[#00f0ff]/30 text-[#00f0ff] hover:text-black font-black font-mono text-[8px] rounded transition-all cursor-pointer"
            >
              RUN DIAGNOSTIC CHECK
            </button>
          </div>

          {/* System Backup Suite */}
          <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-[8px] text-gray-400 uppercase font-black tracking-widest">Active System Backup</span>
              {backupStatus ? (
                <span className="text-[8px] uppercase font-bold text-emerald-400 font-mono tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  PERSISTED SNAPSHOT SECURE
                </span>
              ) : (
                <span className="text-[8px] uppercase font-bold text-yellow-500 font-mono tracking-wider">
                  NO BACKUP DETECTED
                </span>
              )}
            </div>

            {backupStatus && (
              <div className="text-[10px] font-mono text-gray-400 space-y-1">
                <div className="flex justify-between">
                  <span>Timestamp:</span>
                  <span className="text-white font-bold">
                    {new Date(backupStatus.timestamp || (backupStatus.stats && backupStatus.stats.timestamp) || Date.now()).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Target File:</span>
                  <span className="text-[#00f0ff] font-bold">fallback_db.backup.json</span>
                </div>
                <div className="flex justify-between">
                  <span>Payload:</span>
                  <span className="text-white font-bold">
                    {backupStatus.stats?.sectors ?? backupStatus.stats?.stats?.sectors ?? sectorCount} sectors, {backupStatus.stats?.users ?? backupStatus.stats?.stats?.users ?? userCount} profiles
                  </span>
                </div>
              </div>
            )}

            <button
              onClick={createBackup}
              disabled={isBackingUp}
              className={`w-full py-2.5 font-black text-[9px] tracking-widest font-mono rounded-xl cursor-pointer border transition-all uppercase flex items-center justify-center gap-2 ${
                isBackingUp
                  ? "bg-white/5 border-white/5 text-gray-500 cursor-not-allowed animate-pulse"
                  : "bg-[#00f0ff]/10 hover:bg-[#00f0ff] hover:text-black border-[#00f0ff]/30 text-[#00f0ff]"
              }`}
            >
              {isBackingUp ? (
                <>
                  <RefreshCw size={12} className="animate-spin" />
                  COMPRESSING LOCAL REPOSITORIES...
                </>
              ) : (
                <>
                  <Database size={12} />
                  {backupStatus ? "OVERWRITE SYSTEM BACKUP" : "INITIATE SYSTEM BACKUP"}
                </>
              )}
            </button>
          </div>
        </div>

        {/* side config editor selectors */}
        <div className="panel-container rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 flex-1 flex flex-col min-h-0 overflow-hidden">
          <div className="p-5 border-b border-white/5 flex-none space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-[10px] font-black tracking-[0.3em] uppercase text-white flex items-center gap-2">
                <Settings size={12} />
                CI/CD Manifest Config Panel
              </h3>
              
              <button
                onClick={handleSaveConfigs}
                disabled={isSaving}
                className="bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/30 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
              >
                {isSaving ? <RefreshCw size={10} className="animate-spin" /> : <Save size={10} />}
                SERIALIZE_EDIT
              </button>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => setSelectedConfig("github")}
                className={`flex-1 py-2 text-[8px] font-black tracking-widest font-mono rounded-xl cursor-pointer border transition-all ${
                  selectedConfig === "github" ? "bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff]" : "bg-white/[0.01] border-white/5 text-gray-500"
                }`}
              >
                GITHUB ACTIONS
              </button>
              <button 
                onClick={() => setSelectedConfig("gitlab")}
                className={`flex-1 py-2 text-[8px] font-black tracking-widest font-mono rounded-xl cursor-pointer border transition-all ${
                  selectedConfig === "gitlab" ? "bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff]" : "bg-white/[0.01] border-white/5 text-gray-500"
                }`}
              >
                GITLAB CI
              </button>
              <button 
                onClick={() => setSelectedConfig("doc")}
                className={`flex-1 py-2 text-[8px] font-black tracking-widest font-mono rounded-xl cursor-pointer border transition-all ${
                  selectedConfig === "doc" ? "bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff]" : "bg-white/[0.01] border-white/5 text-gray-500"
                }`}
              >
                PIPELINE.MD
              </button>
            </div>
          </div>

          {/* Toast notices */}
          <AnimatePresence mode="wait">
            {saveToast && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className={`px-5 py-2 text-[10px] font-mono flex items-center gap-2 border-b ${
                  saveToast.success 
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                    : "bg-red-500/10 border-red-500/20 text-red-400"
                }`}
              >
                {saveToast.success ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                {saveToast.msg}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Config file textarea */}
          <div className="flex-1 bg-black/60 p-5 overflow-hidden">
            <textarea
              className="w-full h-full bg-transparent border-none text-[11px] font-mono text-gray-300 leading-relaxed focus:outline-none resize-none custom-scrollbar"
              value={
                selectedConfig === "github" ? githubCode : selectedConfig === "gitlab" ? gitlabCode : docContent
              }
              onChange={(e) => {
                if (selectedConfig === "github") setGithubCode(e.target.value);
                else if (selectedConfig === "gitlab") setGitlabCode(e.target.value);
                else setDocContent(e.target.value);
              }}
              spellCheck={false}
              placeholder={`Config manifests will load here...`}
            />
          </div>

          <div className="p-3.5 bg-white/[0.01] border-t border-white/5 flex items-center gap-2 text-[8px] text-gray-500 font-bold uppercase tracking-wider flex-none">
            <Clock size={10} />
            Auto-linked with Workspace repository updates
          </div>
        </div>

      </div>

    </div>
  );
}
