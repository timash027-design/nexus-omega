import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import MeshLoadChart from "./MeshLoadChart";
import { useStatePersistence } from "../lib/statePersistence";
import { EventBus } from "../lib/RealTimeEventBus";
import {
  MessageSquare,
  Users,
  Radio,
  FileText,
  Edit3,
  Trash2,
  Plus,
  RefreshCw,
  Sliders,
  Database,
  Cpu,
  Zap,
  Sparkles,
  Activity,
  Send,
  UserCheck,
  CheckCircle,
  AlertTriangle,
  FileCheck2,
  Lock
} from "lucide-react";

interface RealTimeWorkspaceProps {
  telemetry: any;
  user: any;
}

interface ChatMessage {
  id: string;
  user: string;
  text: string;
  timestamp: string;
}

interface ContentDoc {
  id: string;
  title: string;
  body: string;
  authorId: string;
  authorName: string;
  category: "RESEARCH" | "GRID" | "SYSTEM" | "NEWS";
  createdAt: string;
  updatedAt: string;
}

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt?: string;
}

interface SectorMetrics {
  id: string;
  name: string;
  status: "OPTIMAL" | "STABLE" | "DEGRADED" | "CRITICAL";
  load_pct: number;
  efficiency: number;
  nodes_active: number;
}

export default function RealTimeWorkspace({ telemetry, user }: RealTimeWorkspaceProps) {
  // Navigation tabs inside the Real-Time workspace
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<"collaboration" | "crud-users" | "crud-content" | "crud-sectors" | "swarm-telemetry" | "time-machine">("collaboration");

  const {
    persistedState,
    saveCustomSnapshot,
    rollbackToSnapshot,
    removeSnapshot,
    toggleAutosave,
    executeAutosave,
    logSessionEvent
  } = useStatePersistence();

  // New states for Global Event Bus and Persistence Layers v8.0 target
  const [eventBusLogs, setEventBusLogs] = useState<Array<{ id: string; timestamp: number; channel: string; data: any; sender: string }>>([
    {
      id: "eb_init_" + Date.now(),
      timestamp: Date.now(),
      channel: "system_heartbeat",
      sender: "NEXUS_OMEGA_EVENT_CORE",
      data: { status: "COGNITIVE_MESH_ARMED", load_factor: 0.12 }
    }
  ]);
  const [customPayload, setCustomPayload] = useState('{\n  "status": "EVALUATING",\n  "currentTask": "Tuning hyperparameter weights",\n  "confidence": 0.98\n}');
  const [targetChannel, setTargetChannel] = useState("agent_cognition");
  const [snapshotNameInput, setSnapshotNameInput] = useState("");
  const [flashRollback, setFlashRollback] = useState(false);
  const [autosaveSecondsRemaining, setAutosaveSecondsRemaining] = useState(30);

  // Live Agent Telemetry - 10 Core Autonomous Agents with simulated real-time drift
  const [liveAgents, setLiveAgents] = useState([
    { id: "agt_supervisor", name: "Supervisor Master", role: "REASONING", status: "THINKING", cpu: 42, memory: 51, currentTask: "Orchestrating Regional Swarm Coordinators", confidence: 0.99, progress: 88 },
    { id: "agt_researcher", name: "Deep Researcher", role: "RESEARCH", status: "EXECUTING", cpu: 85, memory: 76, currentTask: "Ingesting academic pre-prints & vectorizing", confidence: 0.95, progress: 41 },
    { id: "agt_coder", name: "Autonomous Builder", role: "CODING", status: "OPTIMIZING", cpu: 91, memory: 62, currentTask: "Refining L7 Policy Matrix code generation", confidence: 0.97, progress: 65 },
    { id: "agt_critic", name: "Self-Critique Hub", role: "CRITIC", status: "EVALUATING", cpu: 15, memory: 34, currentTask: "Auditing output against GDPR ex-post safety rules", confidence: 0.99, progress: 100 },
    { id: "agt_optimizer", name: "Core Auto-Attuner", role: "OPTIMIZER", status: "OPTIMIZING", cpu: 66, memory: 48, currentTask: "Resolving transaction pipeline lock conflicts", confidence: 0.92, progress: 52 },
    { id: "agt_db_syncer", name: "Ontology Sync Master", role: "MEMORY", status: "IDLE", cpu: 5, memory: 28, currentTask: "Awaiting local memory index writes", confidence: 0.99, progress: 100 },
    { id: "agt_security", name: "Sub-zero Guard", role: "CRITIC", status: "EVALUATING", cpu: 22, memory: 40, currentTask: "Running static threat code signatures scans", confidence: 0.98, progress: 95 },
    { id: "agt_synthesizer", name: "Aeterna Synthesizer", role: "CODING", status: "EXECUTING", cpu: 74, memory: 68, currentTask: "Compiling telemetry reports for human supervisor", confidence: 0.94, progress: 15 },
    { id: "agt_oracle", name: "Global Oracle", role: "RESEARCH", status: "THINKING", cpu: 50, memory: 55, currentTask: "Retrieving Web Grounding context blocks", confidence: 0.91, progress: 77 },
    { id: "agt_architect", name: "Mesh Designer", role: "OPTIMIZER", status: "IDLE", cpu: 2, memory: 30, currentTask: "Awaiting structural chaos triggers", confidence: 0.96, progress: 100 }
  ]);

  // Simulated Collaborative Peers Presence state
  const collaborativePeers = [
    { name: "Amélie_NEXUS_Lead", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop", state: "Active Writing", task: "Reviewing Ontology SDK types", memoryUpdate: "#EPISODIC_MATRIX_V4", searchProcess: "Palantir Foundry schema docs" },
    { name: "Liam_Ontology_Analyst", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop", state: "Tuning Model", task: "Setting hyper-params in grid sweep", memoryUpdate: "#SEMANTIC_MEMORY_GLOBAL", searchProcess: "Vector database indexing speeds" },
    { name: "Sovereign_AI_Supervisor", avatar: "🤖", state: "Subscribing Bus", task: "AREE system health audit", memoryUpdate: "#COLLECTIVE_LEDGER_UPDATE", searchProcess: "Auto-attunement latency targets" }
  ];

  // WebSocket connection & status state
  const [wsConnected, setWsConnected] = useState(false);
  const [connectionStats, setConnectionStats] = useState({
    connectionsCount: 1,
    channelsCount: 0,
    latency: 0
  });
  const wsRef = useRef<WebSocket | null>(null);

  // Common User profile for operations (defaults to logged-in user or custom agent identity)
  const currentUserId = user?.uid || "operator_alpha";
  const currentUserName = user?.displayName || user?.email || "Singularity_System_Operator";

  // --- Real-time Chat States ---
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typedMessage, setTypedMessage] = useState("");
  const [typingIndicator, setTypingIndicator] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // --- Collaborative Canvas/Notepad States ---
  const [sharedNoteText, setSharedNoteText] = useState("");
  const [lastNoteUpdater, setLastNoteUpdater] = useState("");
  const noteChangeTimerRef = useRef<any>(null);

  // --- CRUD Models States ---
  // USERS LIST
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [newUserModel, setNewUserModel] = useState({
    uid: "",
    email: "",
    displayName: "",
    photoURL: ""
  });
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);

  // CONTENT LIST
  const [contentList, setContentList] = useState<ContentDoc[]>([]);
  const [newContentModel, setNewContentModel] = useState({
    title: "",
    body: "",
    category: "RESEARCH" as "RESEARCH" | "GRID" | "SYSTEM" | "NEWS"
  });
  const [selectedContent, setSelectedContent] = useState<ContentDoc | null>(null);

  // INFRASTRUCTURE LIST
  const [sectorsList, setSectorsList] = useState<SectorMetrics[]>([]);
  const [selectedSector, setSelectedSector] = useState<SectorMetrics | null>(null);
  const [sectorUpdateModel, setSectorUpdateModel] = useState({
    status: "STABLE" as "OPTIMAL" | "STABLE" | "DEGRADED" | "CRITICAL",
    load_pct: 0.5,
    efficiency: 0.95,
    nodes_active: 1000
  });

  // REST operation loaders / feed indicators
  const [operationLogs, setOperationLogs] = useState<string[]>([]);
  const [isFetchingData, setIsFetchingData] = useState(false);

  const addLocalOpLog = (msg: string) => {
    setOperationLogs((prev) => [
      `[REST_AUDIT - ${new Date().toLocaleTimeString()}] ${msg}`,
      ...prev.slice(0, 49)
    ]);
  };

  // --- WEBSOCKET CONNECTION AND REGISTRATION ---
  useEffect(() => {
    connectWebSocket();

    // Fetch initial REST data for users, content, and infrastructure
    fetchInitialData();

    // Set up local EventBus subscription to capture any published actions
    const unsubscribeBus = EventBus.subscribe("agent_cognition", (payload) => {
      setEventBusLogs((prev) => [
        {
          id: "eb_" + Date.now() + "_" + Math.random().toString(36).substring(2, 5),
          timestamp: Date.now(),
          channel: "agent_cognition",
          sender: payload.sender || "EXTERNAL_NODE",
          data: payload
        },
        ...prev.slice(0, 49)
      ]);
    });

    const unsubscribeWildcard = EventBus.subscribe("global_broadcast", (payload) => {
      setEventBusLogs((prev) => [
        {
          id: "eb_" + Date.now() + "_" + Math.random().toString(36).substring(2, 5),
          timestamp: Date.now(),
          channel: "global_broadcast",
          sender: "SYSTEM_BROADCASTER",
          data: payload
        },
        ...prev.slice(0, 49)
      ]);
    });

    // Listen to custom window events for snapshots rollback or completed autosaves
    const handleRollbackEvent = (e: Event) => {
      const customEvent = e as CustomEvent;
      setFlashRollback(true);
      addLocalOpLog(`PERSISTENCE: Success. Time-machine rollbacked state to snap "${customEvent.detail?.name}"`);
      setTimeout(() => setFlashRollback(false), 2000);
    };

    const handleAutosaveEvent = () => {
      addLocalOpLog("PERSISTENCE: 30s Database Autosave cycle committed successfully to warm Firestore.");
    };

    window.addEventListener("nexus-state-rollback", handleRollbackEvent);
    window.addEventListener("nexus-autosave-completed", handleAutosaveEvent);

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (noteChangeTimerRef.current) {
        clearTimeout(noteChangeTimerRef.current);
      }
      unsubscribeBus();
      unsubscribeWildcard();
      window.removeEventListener("nexus-state-rollback", handleRollbackEvent);
      window.removeEventListener("nexus-autosave-completed", handleAutosaveEvent);
    };
  }, []);

  // Timer loop for Autosave 30 seconds interval
  useEffect(() => {
    const timer = setInterval(() => {
      setAutosaveSecondsRemaining((prev) => {
        if (prev <= 1) {
          // Trigger executeAutosave with dynamic active states
          executeAutosave({
            id: `auto_${Date.now()}`,
            name: `AutoSave Checkpoint ${new Date().toLocaleTimeString()}`,
            timestamp: Date.now(),
            agents: liveAgents,
            telemetry: {
              stabilityOffset: persistedState.stabilityOffset,
              energyDensity: persistedState.energyDensity,
              globalEntropy: 0.04
            }
          });
          return 30; // reset
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [liveAgents, persistedState, executeAutosave]);

  // Simulated Autonomous Agent Swarm Activity - Drifts metrics and triggers EventBus publications representing live actions
  useEffect(() => {
    const agentActivityInterval = setInterval(() => {
      setLiveAgents((prevAgents) => {
        const randomIndex = Math.floor(Math.random() * prevAgents.length);
        const nextAgents = [...prevAgents];
        const target = nextAgents[randomIndex];

        // Random status drift
        const statuses = ["THINKING", "EXECUTING", "EVALUATING", "OPTIMIZING", "IDLE"];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Mutate metrics slightly
        const cpuDrift = Math.min(100, Math.max(0, target.cpu + Math.floor(Math.random() * 21) - 10));
        const memoryDrift = Math.min(100, Math.max(0, target.memory + Math.floor(Math.random() * 11) - 5));
        const progressDrift = randomStatus === "IDLE" ? 100 : Math.min(100, target.progress + Math.floor(Math.random() * 15));
        const confidenceDrift = Math.min(1.0, Math.max(0.7, target.confidence + (Math.random() * 0.08 - 0.04)));

        nextAgents[randomIndex] = {
          ...target,
          status: randomStatus,
          cpu: cpuDrift,
          memory: memoryDrift,
          progress: progressDrift,
          confidence: parseFloat(confidenceDrift.toFixed(2))
        };

        // Publish live actions to global cognitive event bus!
        if (Math.random() > 0.4) {
          const actionDetails = [
            `Scanned pipeline for latent CCPA boundary validations: confidence matches ${confidenceDrift.toFixed(3)}L`,
            `Committed #EPISODIC_MATRIX block revision following evaluation telemetry audits`,
            `Restoring memory segment references for active cluster optimizations`,
            `Dispatched real-time heartbeat status validation signals across communications mesh`
          ];
          const randomAction = actionDetails[Math.floor(Math.random() * actionDetails.length)];

          EventBus.publish("agent_cognition", {
            agentId: target.id,
            agentName: target.name,
            action: randomStatus,
            detail: randomAction,
            sender: target.name,
            timestamp: Date.now()
          });
        }

        return nextAgents;
      });
    }, 4500); // Trigger every 4.5 seconds for a lively, realistic simulation

    return () => clearInterval(agentActivityInterval);
  }, []);

  const connectWebSocket = () => {
    try {
      if (wsRef.current) {
        wsRef.current.close();
      }

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const wsUrl = `${protocol}//${window.location.host}/ws/pubsub`;
      
      console.log("[WORKSPACE_SOCKET] Connecting to real ws endpoint:", wsUrl);
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      const pingStartTime = Date.now();

      ws.onopen = () => {
        setWsConnected(true);
        addLocalOpLog("WEBSOCKETS: Active websocket pipeline established successfully");
        
        // Subscribe to standard stream channels
        subscribeToChannel("presence_stream", ws);
        subscribeToChannel("chat_stream", ws);
        subscribeToChannel("collaboration_stream", ws);
        subscribeToChannel("users_stream", ws);
        subscribeToChannel("content_stream", ws);
        subscribeToChannel("infrastructure_stream", ws);
        subscribeToChannel("logs_stream", ws);

        const latencyCalculated = Date.now() - pingStartTime;
        setConnectionStats((prev) => ({ ...prev, latency: latencyCalculated }));

        // Send a greetings chat event so other users see us join
        publishWebSocketMessage("chat_stream", {
          id: `greet_${Math.random().toString(36).substring(7)}`,
          user: "SYSTEM_MONITOR",
          text: `Operator "${currentUserName}" joined the real-time collaborative workspace.`,
          timestamp: new Date().toISOString()
        });
      };

      ws.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          if (parsed.action === "publish" && parsed.channel) {
            handleIncomingBroadcastPayload(parsed.channel, parsed.data);
          }
        } catch (jsonErr) {
          console.error("[WORKSPACE_SOCKET] Invalid JSON packet:", event.data);
        }
      };

      ws.onclose = () => {
        setWsConnected(false);
        addLocalOpLog("WEBSOCKETS: Out of sync. Attempting scheduled reconnect...");
        setTimeout(() => connectWebSocket(), 5000); // Backoff retry
      };

      ws.onerror = (err) => {
        console.error("[WORKSPACE_SOCKET] Handshake or transport error:", err);
        setWsConnected(false);
      };
    } catch (err) {
      console.error("[WORKSPACE_SOCKET] Init failure:", err);
      setWsConnected(false);
    }
  };

  const subscribeToChannel = (channelName: string, activeWs: WebSocket) => {
    if (activeWs.readyState === WebSocket.OPEN) {
      activeWs.send(
        JSON.stringify({
          action: "subscribe",
          channel: channelName
        })
      );
    }
  };

  const publishWebSocketMessage = (channelName: string, dataPayload: any) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({
          action: "publish",
          channel: channelName,
          data: dataPayload
        })
      );
    } else {
      console.warn(`[WORKSPACE_SOCKET] Cannot pub on [${channelName}]. Client disconnected.`);
    }
  };

  // --- BROADCAST ROUTER FOR INBOUND WEB-SOCKET PAYLOADS ---
  const handleIncomingBroadcastPayload = (channel: string, data: any) => {
    switch (channel) {
      case "presence_stream":
        if (data.concurrentConnections !== undefined) {
          setConnectionStats((prev) => ({
            ...prev,
            connectionsCount: data.concurrentConnections,
            channelsCount: data.activeSubscribedChannelsCount || prev.channelsCount
          }));
        }
        break;

      case "chat_stream":
        if (data.id && data.user && data.text) {
          // Idempotent guard to prevent duplicate messages
          setMessages((prev) => {
            if (prev.some((m) => m.id === data.id)) return prev;
            return [...prev, data].slice(-100); // Hold last 100
          });
          // Scroll to bottom of chat
          setTimeout(() => {
            chatEndRef.current?.scrollIntoView({ behavior: "auto" });
          }, 100);
        }
        break;

      case "collaboration_stream":
        // Guard against updating our own edits in loops
        if (data.senderId !== currentUserId) {
          setSharedNoteText(data.text || "");
          setLastNoteUpdater(data.lastUpdatedBy || "Collaborator");
        }
        break;

      case "users_stream":
        // Handle instantaneous CRUD updates for users list
        const userAction = data.action;
        const userData = data.data;
        addLocalOpLog(`WEBSOCKET_RECEIVE [/api/v1/users]: Real-time update "${userAction}" broadcast`);
        if (userAction === "create") {
          setUsersList((prev) => {
            if (prev.some((u) => u.uid === userData.uid)) return prev;
            return [...prev, userData];
          });
        } else if (userAction === "update") {
          setUsersList((prev) =>
            prev.map((u) => (u.uid === userData.uid ? { ...u, ...userData } : u))
          );
        } else if (userAction === "delete") {
          setUsersList((prev) => prev.filter((u) => u.uid !== data.uid));
        }
        break;

      case "content_stream":
        // Handle instantaneous CRUD updates for content documents list
        const contentAction = data.action;
        const contentData = data.data;
        addLocalOpLog(`WEBSOCKET_RECEIVE [/api/v1/content]: Real-time state "${contentAction}" broadcast`);
        if (contentAction === "create") {
          setContentList((prev) => {
            if (prev.some((c) => c.id === contentData.id)) return prev;
            return [contentData, ...prev];
          });
        } else if (contentAction === "update") {
          setContentList((prev) =>
            prev.map((c) => (c.id === contentData.id ? { ...c, ...contentData } : c))
          );
        } else if (contentAction === "delete") {
          setContentList((prev) => prev.filter((c) => c.id !== data.id));
        }
        break;

      case "infrastructure_stream":
        // Handle instantaneous CRUD updates for infrastructure sectors list
        const infraAction = data.action;
        const sectorData = data.data;
        addLocalOpLog(`WEBSOCKET_RECEIVE [/api/v1/infrastructure]: Real-time telemetry "${infraAction}" broadcast`);
        if (infraAction === "update" || infraAction === "create") {
          setSectorsList((prev) => {
            const exists = prev.some((s) => s.id === sectorData.id);
            if (exists) {
              return prev.map((s) => (s.id === sectorData.id ? { ...s, ...sectorData } : s));
            } else {
              return [...prev, sectorData];
            }
          });
        } else if (infraAction === "delete") {
          setSectorsList((prev) => prev.filter((s) => s.id !== data.id));
        }
        break;

      case "logs_stream":
        if (data.message) {
          addLocalOpLog(`SYSTEM_BROADCAST: ${data.message}`);
        }
        break;

      default:
        break;
    }
  };

  // --- REST DATA FETCHERS ---
  const fetchInitialData = async () => {
    setIsFetchingData(true);
    addLocalOpLog("REST_CLIENT: Pulling raw Firestore arrays from Express REST API endpoints...");
    try {
      // 1. Fetch Users
      const usersRes = await fetch("/api/v1/users");
      if (usersRes.ok) {
        const usersData = await usersRes.json();
        setUsersList(usersData || []);
        addLocalOpLog(`REST_CLIENT: Successfully mapped ${usersData?.length || 0} users profiles`);
      }

      // 2. Fetch Content
      const contentRes = await fetch("/api/v1/content");
      if (contentRes.ok) {
        const contentData = await contentRes.json();
        setContentList(contentData || []);
        addLocalOpLog(`REST_CLIENT: Successfully mapped ${contentData?.length || 0} content documents`);
      }

      // 3. Fetch Sectors
      const sectorsRes = await fetch("/api/v1/infrastructure");
      if (sectorsRes.ok) {
        const sectorsData = await sectorsRes.json();
        setSectorsList(sectorsData || []);
        addLocalOpLog(`REST_CLIENT: Successfully mapped ${sectorsData?.length || 0} sector models`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_CLIENT_ERROR: Failed to fetch arrays: ${err.message}`);
    } finally {
      setIsFetchingData(false);
    }
  };

  // --- REST ACTION HANDLERS ---
  // A. USER CRUD
  const handleCreateUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserModel.uid || !newUserModel.email) {
      alert("Uid and Email are critical required fields");
      return;
    }
    addLocalOpLog(`REST_CLIENT [POST /api/v1/users]: Dispatching body: ${JSON.stringify(newUserModel)}`);

    try {
      const res = await fetch("/api/v1/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUserModel)
      });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: Profile created atomically for UID "${newUserModel.uid}"`);
        setNewUserModel({ uid: "", email: "", displayName: "", photoURL: "" });
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Failed to create"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Request crashed: ${err.message}`);
    }
  };

  const handleUpdateUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    addLocalOpLog(`REST_CLIENT [PUT /api/v1/users/${selectedUser.uid}]: Modifying settings...`);

    try {
      const updatePayload = {
        email: selectedUser.email,
        displayName: selectedUser.displayName,
        photoURL: selectedUser.photoURL || ""
      };

      const res = await fetch(`/api/v1/users/${selectedUser.uid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatePayload)
      });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: User settings updated for UID "${selectedUser.uid}"`);
        setSelectedUser(null);
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Update rejected"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Request crashed: ${err.message}`);
    }
  };

  const handleDeleteUser = async (uid: string) => {
    if (!confirm(`Are you absolutely sure you want to purge profile "${uid}"? This uses transactional ACID cascade.`)) return;
    addLocalOpLog(`REST_CLIENT [DELETE /api/v1/users/${uid}]: Initiating user erasure...`);

    try {
      const res = await fetch(`/api/v1/users/${uid}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: User UID "${uid}" and notification configurations erased.`);
        if (selectedUser?.uid === uid) setSelectedUser(null);
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Purge rejected"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Request failed: ${err.message}`);
    }
  };

  // B. CONTENT CRUD
  const handleCreateContentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContentModel.title || !newContentModel.body) {
      alert("Title and Body are required to post content");
      return;
    }

    const payload = {
      ...newContentModel,
      authorId: currentUserId,
      authorName: currentUserName
    };

    addLocalOpLog(`REST_CLIENT [POST /api/v1/content]: Publishing document...`);

    try {
      const res = await fetch("/api/v1/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: Document "${newContentModel.title}" saved. Broadcast dispatched.`);
        setNewContentModel({ title: "", body: "", category: "RESEARCH" });
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Rejected by schema validation"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Content creation failed: ${err.message}`);
    }
  };

  const handleUpdateContentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContent) return;
    addLocalOpLog(`REST_CLIENT [PUT /api/v1/content/${selectedContent.id}]: Overwriting document fields...`);

    try {
      const updatePayload = {
        title: selectedContent.title,
        body: selectedContent.body,
        category: selectedContent.category
      };

      const res = await fetch(`/api/v1/content/${selectedContent.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatePayload)
      });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: Document updated for ID "${selectedContent.id}"`);
        setSelectedContent(null);
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Update rejected"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Update failed: ${err.message}`);
    }
  };

  const handleDeleteContent = async (id: string, title: string) => {
    if (!confirm(`Purge document "${title}" from the collaborative library?`)) return;
    addLocalOpLog(`REST_CLIENT [DELETE /api/v1/content/${id}]: Erasing document...`);

    try {
      const res = await fetch(`/api/v1/content/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: Document ID "${id}" deleted.`);
        if (selectedContent?.id === id) setSelectedContent(null);
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Purge rejected"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Purge failed: ${err.message}`);
    }
  };

  // C. INFRASTRUCTURE CRUD
  const handleUpdateSectorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSector) return;
    addLocalOpLog(`REST_CLIENT [PUT /api/v1/infrastructure/${selectedSector.id}]: Updating telemetric sector layout...`);

    try {
      const res = await fetch(`/api/v1/infrastructure/${selectedSector.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sectorUpdateModel)
      });
      const data = await res.json();
      if (res.ok) {
        addLocalOpLog(`REST_SUCCESS: Sector "${selectedSector.id}" optimized atomically inside database transaction.`);
        setSelectedSector(null);
      } else {
        addLocalOpLog(`REST_ERROR: ${data.error || "Transaction failed"}`);
      }
    } catch (err: any) {
      addLocalOpLog(`REST_ERROR: Network failed to finalize optimization transaction: ${err.message}`);
    }
  };

  // --- CHAT SUBMITTER ---
  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const messageId = `msg_${Math.random().toString(36).substring(7)}`;
    const newMsg: ChatMessage = {
      id: messageId,
      user: currentUserName,
      text: typedMessage.trim(),
      timestamp: new Date().toISOString()
    };

    // Synchronous feed updates locally first (optimistic render)
    setMessages((prev) => [...prev, newMsg]);
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "auto" });
    }, 100);

    // Broadcast across other connected clients via WebSocket
    publishWebSocketMessage("chat_stream", newMsg);

    setTypedMessage("");
  };

  // --- COLLABORATIVE TEXT NOTEPAD CHANGE ---
  const handleNoteContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textVal = e.target.value;
    setSharedNoteText(textVal);
    setLastNoteUpdater(currentUserName);

    // Throttled WebSocket publish to restrict data loops on keyboard stroke stream
    if (noteChangeTimerRef.current) {
      clearTimeout(noteChangeTimerRef.current);
    }

    noteChangeTimerRef.current = setTimeout(() => {
      publishWebSocketMessage("collaboration_stream", {
        text: textVal,
        senderId: currentUserId,
        lastUpdatedBy: currentUserName
      });
    }, 400); // 400ms throttle guard
  };

  return (
    <div id="realtime_workspace_container" className="flex-1 overflow-hidden grid grid-cols-12 gap-5 p-2 h-full text-white/90">
      
      {/* 1. TOP PIPELINE STATUS BAR: WEBSOCKET TELEMETRY */}
      <section id="websocket_telemetry_strip" className="col-span-12 bg-black/60 border border-white/5 backdrop-blur-xl rounded-lg p-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={`w-3 h-3 rounded-full ${wsConnected ? "bg-[#00f0ff] animate-pulse" : "bg-red-500"}`} />
            {wsConnected && <div className="absolute inset-0 bg-[#00f0ff] blur-sm opacity-60 rounded-full animate-ping" />}
          </div>
          <div>
            <h1 className="text-xs font-black tracking-[0.2em] uppercase text-gray-400">
              REAL-TIME_HUBS_COMMUNICATION_MESH
            </h1>
            <p className="text-[9px] font-mono text-gray-500 mt-0.5">
              PROTOCOL_VERSION: L10_WS_PUBSUB // GATEWAY: ws/pubsub
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <div className="text-[8px] font-black uppercase text-gray-500 tracking-widest">Active_Sessions</div>
            <div className="text-[14px] font-mono font-bold text-[#00f0ff] flex items-center gap-1.5 mt-0.5">
              <Users className="w-3.5 h-3.5 text-gray-500" />
              {connectionStats.connectionsCount} <span className="text-[8px] text-gray-500">peers</span>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="text-[8px] font-black uppercase text-gray-500 tracking-widest">Active_Rooms</div>
            <div className="text-[14px] font-mono font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
              <Radio className="w-3.5 h-3.5 text-gray-500" />
              {connectionStats.channelsCount || 7} <span className="text-[8px] text-gray-500">subs</span>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="text-[8px] font-black uppercase text-gray-500 tracking-widest">WSS_Latency</div>
            <div className="text-[14px] font-mono font-bold text-amber-400 mt-0.5">
              {wsConnected ? `${connectionStats.latency} ms` : "OFFLINE"}
            </div>
          </div>

          <button
            onClick={connectWebSocket}
            className="p-1 px-3 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 text-[9px] font-black uppercase tracking-widest rounded transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-2.5 h-2.5" /> Reconnect
          </button>
        </div>
      </section>

      {/* 2. LEFT GRID PANEL (7 Cols): CO-LAB CHAT AND COLLABORATIVE CANVAS PANEL */}
      <section id="collab_chat_stage" className="col-span-12 xl:col-span-7 flex flex-col gap-6 overflow-hidden h-full">
        
        {/* ROW 1: REAL-TIME TEAM CHAT (3/5 space) */}
        <div className="flex-1 bg-black/60 border border-purple-500/20 rounded-2xl flex flex-col overflow-hidden min-h-[300px] shadow-2xl">
          
          <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-purple-400" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] font-sans text-white">
                TEAM_DECISION_CHAT_MESH
              </span>
            </div>
            <span className="text-[9px] font-mono px-3 py-1 bg-purple-900/30 text-purple-300 border border-purple-500/20 rounded-full">
              #{currentUserName.slice(0, 15)}
            </span>
          </div>

          {/* CHAT MESSAGES SCROLLER */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs scrollbar-thin scrollbar-thumb-purple-900/50">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-10">
                <Radio className="w-10 h-10 text-white/5 animate-pulse mb-3" />
                <p className="font-mono text-[10px] uppercase tracking-widest">
                  Awaiting websocket transmission...
                </p>
              </div>
            ) : (
              messages.map((msg, index) => {
                const isSystem = msg.user === "SYSTEM_MONITOR";
                const isMe = msg.user === currentUserName;
                return (
                  <motion.div
                    key={`${msg.id}_${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-3 rounded-2xl border relative ${
                        isSystem
                          ? "bg-amber-900/10 border-amber-900/30 text-amber-500 w-full text-center p-2"
                          : isMe
                          ? "bg-purple-900/30 border-purple-500/30 text-purple-100"
                          : "bg-white/5 border-white/5 text-gray-300"
                      }`}
                    >
                      {!isSystem && (
                        <div className="flex items-center justify-between gap-6 mb-2 text-[10px] font-black text-gray-500 uppercase">
                          <span className={isMe ? "text-purple-400" : "text-blue-400"}>
                            {msg.user}
                          </span>
                          <span className="opacity-50 font-mono">
                            {new Date(msg.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      )}
                      <p className={`font-sans leading-relaxed ${isSystem ? "font-mono text-[10px] italic" : "text-[12px]"}`}>
                        {msg.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })
            )}
            <div ref={chatEndRef} />
          </div>

          {/* MESSAGE FORM INJECTOR */}
          <form onSubmit={handleSendChat} className="p-4 bg-black/60 border-t border-purple-500/20 flex gap-3">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder={`Send message as ${currentUserName}...`}
              className="flex-1 bg-white/5 hover:bg-white/10 focus:bg-white/10 focus:ring-1 focus:ring-purple-500 border border-white/10 text-xs rounded-xl px-4 py-3 text-white outline-none transition-all placeholder-gray-600"
            />
            <button
              type="submit"
              disabled={!typedMessage.trim()}
              className="p-3 bg-purple-600/20 hover:bg-purple-600/40 disabled:opacity-30 disabled:hover:bg-purple-600/20 border border-purple-500/30 text-purple-400 active:scale-95 transition-all rounded-xl flex items-center justify-center w-12 shrink-0"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* ROW 2: SHARED WHITEBOARD / NOTE CO-LAB (2/5 space) */}
        <div className="bg-black/40 border border-white/5 rounded-lg flex flex-col overflow-hidden h-[180px]">
          <div className="p-2.5 bg-white/5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Edit3 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                SOVEREIGN_AETERNUM_SHARED_COLLABORATIVE_DRAFTPAD
              </span>
            </div>
            {lastNoteUpdater && (
              <span className="text-[8px] font-mono text-emerald-400 flex items-center gap-1">
                <CheckCircle className="w-2.5 h-2.5" /> Checked_In: {lastNoteUpdater.slice(0, 15)}...
              </span>
            )}
          </div>
          <div className="flex-1 p-2 flex flex-col h-full bg-black/25">
            <textarea
              value={sharedNoteText}
              onChange={handleNoteContentChange}
              placeholder="Start drafting findings here... This text area utilizes an interactive 400ms throttle timer to synchronize live keys and updates across connected users instantly via the WebSocket collaboration_stream block without caret resets."
              className="flex-1 bg-transparent border-0 text-[10px] font-mono outline-none resize-none text-white/90 leading-relaxed scrollbar-thin scrollbar-thumb-white/10"
            />
          </div>
        </div>
      </section>

      {/* 3. RIGHT GRID PANEL (5 Cols): REST CRUD CONTROL PANEL AND LIST ARRAYS */}
      <section id="crud_dashboard" className="col-span-12 xl:col-span-5 flex flex-col bg-black/40 border border-white/5 rounded-lg overflow-hidden h-full min-h-[490px]">
        {/* TABS SELECTOR */}
        <div className="flex border-b border-white/5 bg-white/5">
          <button
            onClick={() => setActiveWorkspaceTab("collaboration")}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider border-r border-white/5 transition-all text-center flex items-center justify-center gap-1.5 ${
              activeWorkspaceTab === "collaboration"
                ? "bg-black/60 text-[#00f0ff] border-b-2 border-b-[#00f0ff]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Activity className="w-3 h-3" /> Audit_Trail
          </button>
          <button
            onClick={() => setActiveWorkspaceTab("crud-users")}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider border-r border-white/5 transition-all text-center flex items-center justify-center gap-1.5 ${
              activeWorkspaceTab === "crud-users"
                ? "bg-black/60 text-cyan-400 border-b-2 border-b-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Users className="w-3 h-3" /> Users_REST
          </button>
          <button
            onClick={() => setActiveWorkspaceTab("crud-content")}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider border-r border-white/5 transition-all text-center flex items-center justify-center gap-1.5 ${
              activeWorkspaceTab === "crud-content"
                ? "bg-black/60 text-purple-400 border-b-2 border-b-purple-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <FileText className="w-3 h-3" /> Content_REST
          </button>
           <button
            onClick={() => setActiveWorkspaceTab("crud-sectors")}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider border-r border-white/5 transition-all text-center flex items-center justify-center gap-1.5 ${
              activeWorkspaceTab === "crud-sectors"
                ? "bg-black/60 text-amber-400 border-b-2 border-b-amber-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Sliders className="w-3 h-3" /> Grid_Sectors
          </button>
          <button
            onClick={() => setActiveWorkspaceTab("swarm-telemetry")}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider border-r border-white/5 transition-all text-center flex items-center justify-center gap-1.5 ${
              activeWorkspaceTab === "swarm-telemetry"
                ? "bg-black/60 text-emerald-400 border-b-2 border-b-emerald-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Cpu className="w-3 h-3" /> Swarm_Live
          </button>
          <button
            onClick={() => setActiveWorkspaceTab("time-machine")}
            className={`flex-1 py-3 text-[10px] font-black uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5 ${
              activeWorkspaceTab === "time-machine"
                ? "bg-black/60 text-cyan-400 border-b-2 border-b-cyan-400"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Database className="w-3 h-3" /> Snapshots
          </button>
        </div>

        {/* TAB WORKSPACE PANEL SCREEN */}
        <div className="flex-1 p-4 overflow-y-auto h-full space-y-4">
          
          {/* A. TAB: COLLABORATION AUDIT LOG */}
          {activeWorkspaceTab === "collaboration" && (
            <div id="collab-audit-view" className="space-y-3 h-full flex flex-col">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-widest text-[#00f0ff] flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-gray-400" /> REALTIME_COMMUNICATION_AUDIT_LOG
                </h3>
                <button
                  onClick={fetchInitialData}
                  disabled={isFetchingData}
                  className="p-1 px-2.2 bg-white/5 border border-white/10 hover:bg-white/10 rounded transition-all text-[9.5px] font-mono text-gray-400 flex items-center gap-1 inline-flex"
                >
                  <RefreshCw className={`w-2.5 h-2.5 ${isFetchingData ? "animate-spin text-[#00f0ff]" : ""}`} /> Sync_Cache
                </button>
              </div>

              {/* D3 TREND CHART */}
              <div className="bg-black/60 border border-white/5 rounded p-3">
                 <h4 className="text-[9px] font-bold uppercase text-gray-400 mb-2">Future Mesh Load Forecast</h4>
                 <MeshLoadChart data={sectorsList.map(s => s.load_pct).concat([0.8, 0.9, 0.75, 0.85, 0.95])} />
              </div>

              <div className="flex-1 bg-black/60 border border-white/5 rounded p-3 h-[200px] overflow-y-auto space-y-2 font-mono text-[9px] text-gray-400 scrollbar-thin">
                {operationLogs.length === 0 ? (
                  <div className="py-20 text-center text-gray-600 uppercase tracking-widest">
                    No active REST logs mapped. Trigger a CRUD operation.
                  </div>
                ) : (
                  operationLogs.map((log, lidx) => (
                    <div
                      key={lidx}
                      className={`p-1 bg-white/5 border-l border-white/15 ${
                        log.includes("REST_SUCCESS")
                          ? "text-emerald-400 border-l-emerald-500"
                          : log.includes("REST_ERROR")
                          ? "text-red-400 border-l-red-500"
                          : log.includes("WEBSOCKET")
                          ? "text-cyan-400 border-l-cyan-500"
                          : "text-gray-400"
                      }`}
                    >
                      {log}
                    </div>
                  ))
                )}
              </div>

              {/* STATS FOOTER */}
              <div className="p-3 bg-white/5 border border-white/5 rounded grid grid-cols-2 gap-2 text-[9px] font-mono text-gray-500">
                <div>CONNECTED CLIENTS COUNTER: <span className="text-[#00f0ff] font-bold">{connectionStats.connectionsCount}</span></div>
                <div>SECURE BACKEND ENGINES: <span className="text-emerald-400 font-bold">ONLINE</span></div>
                <div>FIRESTORE INTEGRATION DB: <span className="text-cyan-400 font-bold">STABLE</span></div>
                <div>WEBSOCKET BUS BROADCASTER: <span className="text-amber-400 font-bold">ARMED</span></div>
              </div>
            </div>
          )}

          {/* B. TAB: USERS CRUD */}
          {activeWorkspaceTab === "crud-users" && (
            <div id="users-crud-view" className="space-y-4 font-sans">
              
              {/* READ / USERS LIST */}
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-[#00f0ff]">
                  Registered_Users_Array ({usersList.length})
                </h3>
                <div className="bg-black/50 border border-white/5 rounded h-[150px] overflow-y-auto text-[10px]">
                  {usersList.length === 0 ? (
                    <p className="p-4 text-center text-gray-500 uppercase tracking-widest">
                      None. Use form below to transactionalize credentials.
                    </p>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {usersList.map((usr) => (
                        <div key={usr.uid} className="p-2 flex items-center justify-between hover:bg-white/5">
                          <div>
                            <span className="font-mono text-cyan-400 font-bold font-mono">{usr.displayName}</span>
                            <span className="text-gray-500 block text-[9px]">{usr.email}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setSelectedUser(usr)}
                              className="p-1 hover:bg-cyan-500/10 text-cyan-400 border border-transparent hover:border-cyan-500/20 rounded transition-all"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(usr.uid)}
                              className="p-1 hover:bg-red-500/10 text-red-400 border border-transparent hover:border-red-500/20 rounded transition-all"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* CREATE / UPDATE USER MODULE */}
              {selectedUser ? (
                <form onSubmit={handleUpdateUserSubmit} className="p-3 bg-cyan-950/20 border border-cyan-500/20 rounded space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10.5px] font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1">
                      <UserCheck className="w-3 h-3" /> Edit User Settings
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSelectedUser(null)}
                      className="text-[9px] font-mono text-gray-500 hover:text-white"
                    >
                      [Cancel]
                    </button>
                  </div>
                  <div className="space-y-2 text-[10px]">
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">UID profile (Immutable)</span>
                      <input
                        type="text"
                        disabled
                        value={selectedUser.uid}
                        className="w-full bg-white/5 border border-white/10 rounded px-2.5 py-1 text-gray-400"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">E-mail</span>
                      <input
                        type="email"
                        required
                        value={selectedUser.email}
                        onChange={(e) => setSelectedUser({ ...selectedUser, email: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-cyan-500 rounded px-2.5 py-1 text-white"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">Display Name</span>
                      <input
                        type="text"
                        value={selectedUser.displayName}
                        onChange={(e) => setSelectedUser({ ...selectedUser, displayName: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-cyan-500 rounded px-2.5 py-1 text-white"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-cyan-600/30 hover:bg-cyan-600/55 border border-cyan-500 text-cyan-300 font-black uppercase text-[10px] tracking-widest rounded transition-all"
                  >
                    Commit User Update
                  </button>
                </form>
              ) : (
                <form onSubmit={handleCreateUserSubmit} className="p-3 bg-black/50 border border-white/5 rounded space-y-3">
                  <h4 className="text-[10.5px] font-black uppercase tracking-wider text-gray-400 flex items-center gap-1">
                    <Plus className="w-3 h-3" /> Create User Profile (Transactional)
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">UID ID</span>
                      <input
                        type="text"
                        required
                        placeholder="e.g. user_alpha"
                        value={newUserModel.uid}
                        onChange={(e) => setNewUserModel({ ...newUserModel, uid: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-[#00f0ff] rounded px-2.5 py-1 text-white"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">E-mail Address</span>
                      <input
                        type="email"
                        required
                        placeholder="e.g. test@cyber.org"
                        value={newUserModel.email}
                        onChange={(e) => setNewUserModel({ ...newUserModel, email: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-[#00f0ff] rounded px-2.5 py-1 text-white"
                      />
                    </div>
                  </div>
                  <div className="text-[10px]">
                    <span className="font-mono text-gray-500 uppercase block mb-1">User Identifier Name</span>
                    <input
                      type="text"
                      placeholder="e.g. John Doe, Agent-004"
                      value={newUserModel.displayName}
                      onChange={(e) => setNewUserModel({ ...newUserModel, displayName: e.target.value })}
                      className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-[#00f0ff] rounded px-2.5 py-1 text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 active:scale-95 border border-[#00f0ff]/30 text-[#00f0ff] font-black uppercase text-[10px] tracking-widest rounded transition-all"
                  >
                    Transactional Register User
                  </button>
                </form>
              )}
            </div>
          )}

          {/* C. TAB: CONTENT CRUD */}
          {activeWorkspaceTab === "crud-content" && (
            <div id="content-crud-view" className="space-y-4 font-sans">
              
              {/* READ / CONTENT DATABASE LIST */}
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-[#00f0ff]">
                  Author_Shared_Content_Catalog ({contentList.length})
                </h3>
                <div className="bg-black/50 border border-white/5 rounded h-[150px] overflow-y-auto text-[10px] scrollbar-thin">
                  {contentList.length === 0 ? (
                    <p className="p-4 text-center text-gray-500 uppercase tracking-widest">
                      Empty. Draft and seed content using modules.
                    </p>
                  ) : (
                    <div className="divide-y divide-white/5 font-sans">
                      {contentList.map((cnt) => (
                        <div key={cnt.id} className="p-2 flex items-center justify-between hover:bg-white/5 gap-2">
                          <div className="overflow-hidden">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-purple-400 font-sans">{cnt.title}</span>
                              <span className="text-[8px] font-mono px-1 py-0.2 bg-purple-500/10 text-purple-300 border border-purple-500/20 rounded">
                                {cnt.category}
                              </span>
                            </div>
                            <span className="text-gray-400 block text-[9px] truncate max-w-[200px] mt-0.5">{cnt.body}</span>
                            <span className="text-gray-500 block text-[8px] mt-0.5">Contributor: {cnt.authorName}</span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => setSelectedContent(cnt)}
                              className="p-1 hover:bg-purple-500/10 text-purple-300 border border-transparent hover:border-purple-500/20 rounded transition-all"
                            >
                              <Edit3 className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => handleDeleteContent(cnt.id, cnt.title)}
                              className="p-1 hover:bg-red-500/10 text-red-500 border border-transparent hover:border-red-500/20 rounded transition-all"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* CREATE / UPDATE CONTENT MODULE */}
              {selectedContent ? (
                <form onSubmit={handleUpdateContentSubmit} className="p-3 bg-purple-950/20 border border-purple-500/20 rounded space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10.5px] font-black uppercase tracking-wider text-purple-400 flex items-center gap-1">
                      <FileCheck2 className="w-3.5 h-3.5" /> Re-Auth Document Fields
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSelectedContent(null)}
                      className="text-[9px] font-mono text-gray-500 hover:text-white"
                    >
                      [Cancel]
                    </button>
                  </div>
                  <div className="space-y-2 text-[10px]">
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">Document Title</span>
                      <input
                        type="text"
                        required
                        value={selectedContent.title}
                        onChange={(e) => setSelectedContent({ ...selectedContent, title: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-purple-500 rounded px-2.5 py-1 text-white"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">Category Classification</span>
                      <select
                        value={selectedContent.category}
                        onChange={(e) => setSelectedContent({ ...selectedContent, category: e.target.value as any })}
                        className="w-full bg-black/60 focus:bg-white/10 outline-none border border-white/10 focus:border-purple-500 rounded px-2 py-1 text-white"
                      >
                        <option value="RESEARCH">RESEARCH</option>
                        <option value="GRID">GRID</option>
                        <option value="SYSTEM">SYSTEM</option>
                        <option value="NEWS">NEWS</option>
                      </select>
                    </div>
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">Content description body</span>
                      <textarea
                        required
                        rows={3}
                        value={selectedContent.body}
                        onChange={(e) => setSelectedContent({ ...selectedContent, body: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-purple-500 rounded px-2.5 py-1 text-white font-sans text-[10.5px] leading-relaxed"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-purple-600/30 hover:bg-purple-600/55 border border-purple-500 text-purple-300 font-black uppercase text-[10px] tracking-widest rounded transition-all"
                  >
                    Commit Content Change
                  </button>
                </form>
              ) : (
                <form onSubmit={handleCreateContentSubmit} className="p-3 bg-black/50 border border-white/5 rounded space-y-3">
                  <h4 className="text-[10.5px] font-black uppercase tracking-wider text-gray-400 flex items-center gap-1">
                    <Plus className="w-3 h-3" /> Publish Content Material (REST API)
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">Document Title</span>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Energy Grid Anomaly"
                        value={newContentModel.title}
                        onChange={(e) => setNewContentModel({ ...newContentModel, title: e.target.value })}
                        className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-purple-500 rounded px-2.5 py-1 text-white"
                      />
                    </div>
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1">Classification Category</span>
                      <select
                        value={newContentModel.category}
                        onChange={(e) => setNewContentModel({ ...newContentModel, category: e.target.value as any })}
                        className="w-full bg-black/60 focus:bg-white/10 outline-none border border-white/10 focus:border-purple-500 rounded px-2.5 py-1 text-white"
                      >
                        <option value="RESEARCH">RESEARCH</option>
                        <option value="GRID">GRID</option>
                        <option value="SYSTEM">SYSTEM</option>
                        <option value="NEWS">NEWS</option>
                      </select>
                    </div>
                  </div>
                  <div className="text-[10px]">
                    <span className="font-mono text-gray-500 uppercase block mb-1">Report Description Body</span>
                    <textarea
                      required
                      placeholder="Enter detailed content body here..."
                      rows={2.5}
                      value={newContentModel.body}
                      onChange={(e) => setNewContentModel({ ...newContentModel, body: e.target.value })}
                      className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-purple-500 rounded px-2.5 py-1 text-white font-sans text-[10.5px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-purple-600/10 hover:bg-purple-600/20 active:scale-95 border border-purple-500/30 text-purple-300 font-black uppercase text-[10px] tracking-widest rounded transition-all"
                  >
                    Broadcast REST Content
                  </button>
                </form>
              )}
            </div>
          )}

          {/* D. TAB: GRID / INFRASTRUCTURE SECTOR OPTIMIZER */}
          {activeWorkspaceTab === "crud-sectors" && (
            <div id="sectors-view" className="space-y-4 font-sans">
              
              {/* READ / SECTOR CARDS */}
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-[#00f0ff]">
                  Infrastructure_Sectors_Transactional_Matrix ({sectorsList.length})
                </h3>
                <div className="grid grid-cols-2 gap-2 h-[155px] overflow-y-auto pr-1 text-[10px] scrollbar-thin">
                  {sectorsList.length === 0 ? (
                    <div className="col-span-2 text-center text-gray-500 uppercase py-6 font-mono">
                      Null state. Synchronizing database sectors...
                    </div>
                  ) : (
                    sectorsList.map((sect) => (
                      <div
                        key={sect.id}
                        onClick={() => {
                          setSelectedSector(sect);
                          setSectorUpdateModel({
                            status: sect.status,
                            load_pct: sect.load_pct,
                            efficiency: sect.efficiency,
                            nodes_active: sect.nodes_active || 1000
                          });
                        }}
                        className={`p-2 bg-black/40 border rounded cursor-pointer transition-all hover:bg-white/5 flex flex-col justify-between ${
                          selectedSector?.id === sect.id ? "border-amber-500/50" : "border-white/5"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-300 font-mono uppercase">{sect.name}</span>
                          <span
                            className={`text-[8px] font-mono px-1 rounded ${
                              sect.status === "OPTIMAL"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : sect.status === "STABLE"
                                ? "bg-cyan-500/10 text-cyan-400"
                                : "bg-red-500/10 text-red-400"
                            }`}
                          >
                            {sect.status}
                          </span>
                        </div>
                        <div className="mt-2 space-y-0.5 text-[8.5px] font-mono text-gray-500">
                          <div>LOAD: {(sect.load_pct * 100).toFixed(0)}%</div>
                          <div>EFFICIENCY: {(sect.efficiency * 100).toFixed(2)}%</div>
                          <div>NODES: {sect.nodes_active}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* TX EDIT COMPONENT */}
              {selectedSector ? (
                <form onSubmit={handleUpdateSectorSubmit} className="p-3 bg-amber-950/20 border border-amber-500/20 rounded space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10.5px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1">
                      <Sliders className="w-3.5 h-3.5" /> Sector Grid Calibration: {selectedSector.name}
                    </h4>
                    <button
                      type="button"
                      onClick={() => setSelectedSector(null)}
                      className="text-[9px] font-mono text-gray-500 hover:text-white"
                    >
                      [Cancel]
                    </button>
                  </div>
                  <div className="space-y-2 text-[10px]">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="font-mono text-gray-500 uppercase block mb-1">State Status</span>
                        <select
                          value={sectorUpdateModel.status}
                          onChange={(e) =>
                            setSectorUpdateModel({ ...sectorUpdateModel, status: e.target.value as any })
                          }
                          className="w-full bg-black/60 focus:bg-white/10 outline-none border border-white/10 focus:border-amber-500 rounded px-2 py-0.5 text-white"
                        >
                          <option value="OPTIMAL">OPTIMAL</option>
                          <option value="STABLE">STABLE</option>
                          <option value="DEGRADED">DEGRADED</option>
                          <option value="CRITICAL">CRITICAL</option>
                        </select>
                      </div>
                      <div>
                        <span className="font-mono text-gray-500 uppercase block mb-1">Active Nodes</span>
                        <input
                          type="number"
                          value={sectorUpdateModel.nodes_active}
                          onChange={(e) =>
                            setSectorUpdateModel({ ...sectorUpdateModel, nodes_active: parseInt(e.target.value) || 0 })
                          }
                          className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-amber-500 rounded px-2 py-0.5 text-white font-mono"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="font-mono text-gray-500 uppercase block mb-1">Load Ratio [0-1]</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="1"
                          value={sectorUpdateModel.load_pct}
                          onChange={(e) =>
                            setSectorUpdateModel({ ...sectorUpdateModel, load_pct: parseFloat(e.target.value) || 0 })
                          }
                          className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-amber-500 rounded px-2 py-0.5 text-white font-mono"
                        />
                      </div>
                      <div>
                        <span className="font-mono text-gray-500 uppercase block mb-1">Efficiency Ratio</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          max="1"
                          value={sectorUpdateModel.efficiency}
                          onChange={(e) =>
                            setSectorUpdateModel({ ...sectorUpdateModel, efficiency: parseFloat(e.target.value) || 0 })
                          }
                          className="w-full bg-white/5 focus:bg-white/10 outline-none border border-white/10 focus:border-amber-500 rounded px-2 py-0.5 text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-amber-600/30 hover:bg-amber-600/55 border border-amber-500 text-amber-300 font-black uppercase text-[10px] tracking-widest rounded transition-all"
                  >
                    Atomically Optimize Grid (TX Action)
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-black/25 text-center text-gray-500 border border-dashed border-white/10 rounded uppercase text-[9.5px] font-mono py-12">
                  Select a Sector grid card from array above to trigger structural optimization. All manipulations trigger ACID Transactions atomically.
                </div>
              )}
            </div>
          )}

          {/* C. TAB: SWARM TELEMETRY & COGNITIVE BUS */}
          {activeWorkspaceTab === "swarm-telemetry" && (
            <div id="swarm-telemetry-view" className="space-y-4 font-sans animate-fade-in text-white/95 pb-6">
              
              {/* TOP STRIP: INFRASTRUCTURE & DISPATCH STATUS */}
              <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-3 flex justify-between items-center">
                <div>
                  <h4 className="text-[11px] font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Planet-Scale Swarm Orchestration Active
                  </h4>
                  <p className="text-[8.5px] font-mono text-gray-400 mt-0.5">
                    10 concurrent specialized intelligence modules connected via Global Event Bus.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    97.8% BUS_STABILIZATION
                  </span>
                </div>
              </div>

              {/* BENTO MODULE 1: GLOBAL EVENT BUS COGNITION */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                
                {/* LEFT: EMIT SIGNAL PANEL */}
                <div className="md:col-span-12 xl:col-span-5 bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col space-y-3">
                  <h4 className="text-[9.5px] font-black uppercase text-gray-300 tracking-widest border-b border-white/5 pb-1.5">
                    EventBus.publish() Dispatcher
                  </h4>
                  <div className="space-y-2">
                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1 text-[8px]">Target channel</span>
                      <select
                        value={targetChannel}
                        onChange={(e) => setTargetChannel(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded px-2 py-1 text-[10px] outline-none text-[#00f0ff] font-mono"
                      >
                        <option value="agent_cognition">agent_cognition</option>
                        <option value="system_notifications">system_notifications</option>
                        <option value="global_broadcast">global_broadcast</option>
                        <option value="collaboration_stream">collaboration_stream</option>
                      </select>
                    </div>

                    <div>
                      <span className="font-mono text-gray-500 uppercase block mb-1 text-[8px]">Payload Packet (JSON)</span>
                      <textarea
                        value={customPayload}
                        onChange={(e) => setCustomPayload(e.target.value)}
                        rows={5}
                        className="w-full bg-black/90 focus:bg-black border border-white/10 focus:border-[#00f0ff]/40 rounded p-2 text-[9px] font-mono text-emerald-400 outline-none leading-relaxed"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        try {
                          const parsed = JSON.parse(customPayload);
                          EventBus.publish(targetChannel, {
                            ...parsed,
                            sender: currentUserName,
                            timestamp: Date.now()
                          });
                          addLocalOpLog(`EVENT_BUS: Dispatched packet on channel [${targetChannel}]`);
                          logSessionEvent("EVENT_DISPATCH", `Dispatched manual event bus packet on #${targetChannel}`);
                        } catch (err: any) {
                          addLocalOpLog(`EVENT_BUS_ERROR: Invalid JSON payload: ${err.message}`);
                        }
                      }}
                      className="w-full py-1.5 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 border border-[#00f0ff]/30 text-[#00f0ff] font-black uppercase text-[9.5px] tracking-widest rounded-lg transition-all"
                    >
                      Publish Event Package
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        EventBus.broadcast({
                          message: "CRITICAL_GRID_ATTUNEMENT_BROADCAST",
                          timestamp: Date.now(),
                          sender: currentUserName
                        });
                        addLocalOpLog("EVENT_BUS: Dispatched broadcast signal to all channels");
                        logSessionEvent("EVENT_BROADCAST", "Global wildcard EventBus broadcast executed.");
                      }}
                      className="w-full py-1.5 bg-amber-600/10 hover:bg-amber-600/25 border border-amber-500/20 text-amber-400 font-black uppercase text-[9.5px] tracking-widest rounded-lg transition-all mt-1"
                    >
                      Broadcast Wildcard Signal
                    </button>
                  </div>
                </div>

                {/* RIGHT: BUS INSPECTOR LOGGER STREAM */}
                <div className="md:col-span-12 xl:col-span-7 bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col h-[280px]">
                  <div className="flex items-center justify-between border-b border-white/5 pb-1.5 mb-2">
                    <h4 className="text-[9.5px] font-black uppercase text-gray-300 tracking-widest">
                      Live Event Bus Stream [onEvent]
                    </h4>
                    <span className="text-[7.5px] font-mono text-[#00f0ff] bg-[#00f0ff]/5 border border-[#00f0ff]/10 px-1 py-0.2 rounded uppercase animate-pulse">
                      Live Ticking
                    </span>
                  </div>
                  <div className="flex-1 overflow-y-auto space-y-1.5 font-mono text-[8.5px] scrollbar-thin pr-1">
                    {eventBusLogs.map((log) => (
                      <div key={log.id} className="p-1.5 bg-white/5 border border-white/5 hover:border-white/10 rounded flex flex-col gap-0.5">
                        <div className="flex justify-between items-center text-[7.5px] text-gray-500">
                          <span className="text-[#00f0ff] font-bold">#{log.channel}</span>
                          <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <div className="flex gap-2 text-gray-400">
                          <span className="text-purple-300 font-black italic max-w-[80px] truncate">{log.sender} ›</span>
                          <span className="text-gray-300 flex-1 truncate">{JSON.stringify(log.data)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* BENTO MODULE 2: RECURSIVE SWARM MATRIX AGENTS LIST */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-gray-500" /> Active Autonomous Agents Swarm
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {liveAgents.map((agt) => (
                    <div key={agt.id} className="p-2.5 bg-black/60 border border-white/5 rounded-xl flex flex-col justify-between hover:border-[#00f0ff]/20 transition-all font-mono text-[9px]">
                      <div className="flex justify-between items-center">
                        <span className="font-sans font-black text-white">{agt.name}</span>
                        <span className={`text-[7px] font-black px-1 rounded uppercase ${
                          agt.status === "THINKING" ? "bg-purple-950/40 text-purple-400 border border-purple-500/20" :
                          agt.status === "EXECUTING" ? "bg-[#00f0ff]/5 text-[#00f0ff] border border-[#00f0ff]/20" :
                          agt.status === "EVALUATING" ? "bg-emerald-950/40 text-emerald-400 border border-emerald-500/20" :
                          "bg-gray-850/40 text-gray-500"
                        }`}>{agt.status}</span>
                      </div>
                      
                      <p className="text-[8px] text-gray-400 mt-1.5 h-[24px] line-clamp-2">
                        {agt.currentTask}
                      </p>

                      <div className="mt-2 space-y-1 text-gray-500 text-[8px]">
                        <div className="flex justify-between">
                          <span>CPU UT_CYCLE:</span>
                          <span className="text-white font-bold">{agt.cpu}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500" style={{ width: `${agt.cpu}%` }} />
                        </div>

                        <div className="flex justify-between">
                          <span>CONFIDENCE RATIO:</span>
                          <span className="text-emerald-400 font-bold">{(agt.confidence * 100).toFixed(0)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>SYNC PROGRESS:</span>
                          <span className="text-[#00f0ff] font-bold">{agt.progress}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* BENTO MODULE 3: MULTI-USER REAL-TIME COLLABORATIVE PRESENCE */}
              <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-3">
                <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                  Live Peers Collaboration Matrix
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {collaborativePeers.map((peer, pIdx) => (
                    <div key={pIdx} className="p-2.5 bg-white/5 hover:bg-white/10 rounded-lg flex items-start gap-2.5 transition-all text-[9.5px]">
                      <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 bg-black flex items-center justify-center shrink-0">
                        {peer.avatar.startsWith("http") ? (
                          <img src={peer.avatar} referrerPolicy="no-referrer" alt={peer.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-sm">{peer.avatar}</span>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0 font-sans">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-gray-200 truncate">{peer.name}</span>
                          <span className="text-[7px] font-mono text-[#00f0ff] uppercase">{peer.state}</span>
                        </div>
                        <div className="space-y-0.5 font-mono text-[8px] text-gray-500">
                          <div><span className="text-gray-600 block">TASK: {peer.task}</span></div>
                          <div><span className="text-gray-600">MEMORY_COMMIT: </span><span className="text-emerald-500">{peer.memoryUpdate}</span></div>
                          <div><span className="text-gray-600">SEARCHING: </span><span className="text-purple-400 truncate max-w-[120px] inline-block align-bottom">{peer.searchProcess}</span></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      EventBus.publish("collaboration_stream", {
                        action: "PEER_SYNC",
                        senderId: currentUserId,
                        lastUpdatedBy: currentUserName,
                        text: "Forced collaborative attunement triggered successfully from Operator Suite"
                      });
                      addLocalOpLog("COLLAB: Broadcast synchronization pulse.");
                    }}
                    className="p-1 px-3 bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/20 text-emerald-400 font-bold uppercase text-[8.5px] rounded tracking-wider"
                  >
                    Sync Collaborative State Pulse
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* D. TAB: SNAPSHOTS & TIME MACHINE */}
          {activeWorkspaceTab === "time-machine" && (
            <div id="time-machine-view" className="space-y-4 font-sans animate-fade-in text-white/95 pb-6">
              
              {/* AUTOSAVE PROTOCOL STRIP */}
              <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-3 flex flex-wrap justify-between items-center gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className={`w-3 h-3 rounded-full ${persistedState.autosaveEnabled ? "bg-cyan-400 animate-pulse" : "bg-red-500"}`} />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black uppercase text-cyan-400 tracking-wider">
                      Database Autosave Engine
                    </h4>
                    <p className="text-[8.5px] font-mono text-gray-400 mt-0.5">
                      Cycle runs every 30 seconds to hot-checkpoint active parameters. Next auto-checkpoint in <span className="text-cyan-400 font-bold">{autosaveSecondsRemaining}s</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-24 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${(autosaveSecondsRemaining / 30) * 100}%` }} />
                  </div>

                  <button
                    type="button"
                    onClick={toggleAutosave}
                    className={`p-1 px-3 rounded uppercase font-black text-[9.5px] border cursor-pointer select-none transition-all ${
                      persistedState.autosaveEnabled
                        ? "bg-cyan-600/20 text-cyan-400 border-cyan-400/20 hover:bg-cyan-600/40"
                        : "bg-red-900/10 text-red-500 border-red-500/20 hover:bg-red-950/20"
                    }`}
                  >
                    {persistedState.autosaveEnabled ? "ACTIVE: ENGAGED" : "OFF: SUSPENDED"}
                  </button>
                </div>
              </div>

              {/* SAVE STATE COMMIT CONSOLE */}
              <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-3">
                <h4 className="text-[9.5px] font-black uppercase text-gray-300 tracking-widest border-b border-white/5 pb-1.5">
                  Commit State Snapshot (Git-style)
                </h4>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={snapshotNameInput}
                    onChange={(e) => setSnapshotNameInput(e.target.value)}
                    placeholder="Enter named snapshot tag (e.g. Critical Suite, Stable-Grid Baseline)..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white placeholder-gray-600 outline-none hover:bg-white/10 focus:bg-white/10 focus:ring-1 focus:ring-cyan-500 transition-all font-sans"
                  />
                  <button
                    type="button"
                    disabled={!snapshotNameInput.trim()}
                    onClick={() => {
                      saveCustomSnapshot(snapshotNameInput, {
                        agents: liveAgents,
                        telemetry: {
                          stabilityOffset: persistedState.stabilityOffset,
                          energyDensity: persistedState.energyDensity,
                          globalEntropy: 0.04
                        }
                      });
                      setSnapshotNameInput("");
                    }}
                    className="px-4 bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/30 text-cyan-400 font-bold uppercase text-[10px] tracking-widest rounded-lg active:scale-95 transition-all disabled:opacity-30 disabled:hover:bg-cyan-500/20 shrink-0 font-sans"
                  >
                    Commit Snapshot
                  </button>
                </div>
              </div>

              {/* TIMELINE ARCHIVE / TIME MACHINE GRAPH */}
              <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                    Snapshot Timeline History ({persistedState.snapshots?.length || 0}/15 slots)
                  </h4>
                  <span className="text-[8px] font-mono text-gray-600">
                    Sovereign-grade durable archive
                  </span>
                </div>

                <div className="relative border-l border-white/15 pl-4 ml-2.5 py-1 space-y-4">
                  {(!persistedState.snapshots || persistedState.snapshots.length === 0) ? (
                    <div className="p-4 text-center text-gray-500 uppercase tracking-widest text-[9.5px] font-mono border border-dashed border-white/10 rounded relative -left-4">
                      No snapshots committed yet. Create your first baseline state from input panel.
                    </div>
                  ) : (
                    persistedState.snapshots.map((snap) => {
                      const isActive = persistedState.activeSnapshotId === snap.id;
                      return (
                        <div key={snap.id} className="relative group text-[9.5px]">
                          {/* TIMELINE NODE DOT */}
                          <div className={`absolute -left-[20.5px] top-1 w-2.5 h-2.5 rounded-full border ${
                            isActive ? "bg-cyan-400 border-cyan-400 animate-ping shadow-[0_0_8px_currentColor]" : "bg-black border-white/20 group-hover:border-cyan-400"
                          }`} />
                          
                          <div className={`p-3 rounded-lg border flex flex-col md:flex-row justify-between gap-3 transition-all ${
                            isActive ? "bg-cyan-950/15 border-cyan-500/30" : "bg-white/5 border-white/5 hover:bg-white/10"
                          }`}>
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={`font-sans font-black ${isActive ? "text-cyan-400" : "text-white"}`}>{snap.name}</span>
                                {isActive && (
                                  <span className="text-[7px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-400/20 px-1 py-0.2 rounded font-black uppercase">
                                    ACTIVE STATE
                                  </span>
                                )}
                              </div>
                              <div className="text-[8px] font-mono text-gray-500 flex gap-4">
                                <span>COMMITTED_ID: {snap.id}</span>
                                <span>DATE: {new Date(snap.timestamp).toLocaleTimeString()} ({new Date(snap.timestamp).toLocaleDateString()})</span>
                              </div>
                              <div className="grid grid-cols-3 gap-3 font-mono text-[8px] text-gray-500 mt-2 bg-black/40 p-1.5 border border-white/5 rounded">
                                <div>STABILITY_OFFSET: <span className="text-cyan-400 font-bold">{snap.telemetry?.stabilityOffset ?? "N/A"}</span></div>
                                <div>ENERGY_DENSITY: <span className="text-emerald-400 font-bold">{snap.telemetry?.energyDensity ?? "N/A"}</span></div>
                                <div>AGENTS_MAPPED: <span className="text-purple-400 font-bold">{snap.agents?.length || 10} cores</span></div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end md:self-center font-sans">
                              <button
                                type="button"
                                onClick={() => rollbackToSnapshot(snap.id)}
                                className={`text-[9px] font-black uppercase py-1 px-3.2 rounded transition-all border ${
                                  isActive
                                    ? "bg-transparent border-cyan-400/20 text-cyan-400/50 cursor-not-allowed"
                                    : "bg-cyan-600/20 hover:bg-cyan-600/45 text-cyan-300 border-cyan-500/30 disabled:opacity-40"
                                }`}
                                disabled={isActive}
                              >
                                Rollback / Restore
                              </button>
                              <button
                                type="button"
                                onClick={() => removeSnapshot(snap.id)}
                                className="text-[9px] font-black uppercase py-1 px-2.2 hover:bg-red-500/10 text-red-400 border border-transparent hover:border-red-500/20 rounded transition-all"
                              >
                                Purge
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* DYNAMIC ROLLBACK RECOVERY OVERLAY */}
              <AnimatePresence>
                {flashRollback && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/85 backdrop-blur-md z-[110] flex items-center justify-center font-mono flex-col space-y-4"
                  >
                    <RefreshCw className="w-12 h-12 text-cyan-400 animate-spin" />
                    <h2 className="text-xs font-black uppercase text-cyan-400 tracking-[0.3em] animate-pulse">
                      RECONSTITUTING_NEXUS_MATRIX_Ontology_STATE_FLOWS
                    </h2>
                    <p className="text-[9px] text-gray-500">
                      Re-attuning Swarm nodes, active metrics registers, and restoring warm storage indices...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* TIMEMACHINE HISTORICAL SIMULATION PRESETS */}
              <div className="bg-black/60 border border-white/5 rounded-xl p-3 space-y-2">
                <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                  Time-Machine Sandbox Presets
                </h4>
                <p className="text-[8.5px] font-sans text-gray-500">
                  Select and load virtual presets simulating typical historic stabilization sequences for performance analysis operations.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-mono">
                  <button
                    type="button"
                    onClick={() => {
                      saveCustomSnapshot("Preset - 10 Minutes Ago Baseline", {
                        agents: liveAgents,
                        telemetry: { stabilityOffset: 0.011, energyDensity: 1.48, globalEntropy: 0.038 }
                      });
                      addLocalOpLog("SANDBOX_PRESET: Loaded preset - 10 min ago sequence.");
                    }}
                    className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/5 hover:border-cyan-500/20 rounded text-[8px] uppercase tracking-wider text-gray-400 hover:text-cyan-400 text-left"
                  >
                    • 10 Minutes Ago
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveCustomSnapshot("Preset - 24 Hours Ago Peak Workload", {
                        agents: liveAgents.map(a => ({ ...a, cpu: Math.min(100, a.cpu + 15) })),
                        telemetry: { stabilityOffset: 0.02, energyDensity: 2.1, globalEntropy: 0.08 }
                      });
                      addLocalOpLog("SANDBOX_PRESET: Loaded preset - 24 hours ago peak sequence.");
                    }}
                    className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/5 hover:border-cyan-500/20 rounded text-[8px] uppercase tracking-wider text-gray-400 hover:text-cyan-400 text-left"
                  >
                    • 24h Ago Peak State
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveCustomSnapshot("Preset - 1 Week Ago Optimal", {
                        agents: liveAgents.map(a => ({ ...a, status: "EVALUATING" as const, cpu: 12 })),
                        telemetry: { stabilityOffset: 0.002, energyDensity: 1.1, globalEntropy: 0.012 }
                      });
                      addLocalOpLog("SANDBOX_PRESET: Loaded preset - 1 week ago optimal state sequence.");
                    }}
                    className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/5 hover:border-cyan-500/20 rounded text-[8px] uppercase tracking-wider text-gray-400 hover:text-cyan-400 text-left"
                  >
                    • 1 Week Ago Optimal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveCustomSnapshot("Preset - Genesis Core Out-of-the-box", {
                        agents: liveAgents.map(a => ({ ...a, status: "IDLE" as const, cpu: 1 })),
                        telemetry: { stabilityOffset: 0, energyDensity: 1.0, globalEntropy: 0 }
                      });
                      addLocalOpLog("SANDBOX_PRESET: Loaded preset - genesis blueprint restart sequence.");
                    }}
                    className="p-2 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/5 hover:border-cyan-500/20 rounded text-[8px] uppercase tracking-wider text-gray-400 hover:text-cyan-400 text-left"
                  >
                    • Genesis Startup State
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      </section>

    </div>
  );
}
