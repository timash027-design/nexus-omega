import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Database, 
  Users, 
  Radio, 
  Activity, 
  ShieldAlert, 
  Trash2, 
  Plus, 
  Edit3, 
  RefreshCw, 
  Play, 
  Send, 
  Server, 
  CheckCircle, 
  AlertCircle, 
  Maximize2 
} from "lucide-react";
import { api } from "../lib/api";

interface UserRecord {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  createdAt?: any;
  updatedAt?: any;
}

interface InfrastructureSector {
  id: string;
  name: string;
  status: "OPTIMAL" | "STABLE" | "DEGRADED" | "CRITICAL";
  load_pct: number;
  efficiency: number;
  nodes_active: number;
  last_optimization?: any;
}

interface WebSoketLog {
  id: string;
  timestamp: string;
  message: string;
  level: string;
}

export default function SovereignDatabaseManager() {
  // DB States
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [sectors, setSectors] = useState<InfrastructureSector[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingSectors, setLoadingSectors] = useState(true);

  // WS Stream and Stats
  const [wsStatus, setWsStatus] = useState<"CONNECTED" | "CONNECTING" | "DISCONNECTED">("DISCONNECTED");
  const [activeConnections, setActiveConnections] = useState(1);
  const [subscribedChannelsCount, setSubscribedChannelsCount] = useState(0);
  const [liveStreamLogs, setLiveStreamLogs] = useState<WebSoketLog[]>([]);
  const [activeChannel, setActiveChannel] = useState<string>("all");

  // Interaction / Form States
  const [newUser, setNewUser] = useState({ uid: "", email: "", displayName: "", photoURL: "" });
  const [editingUser, setEditingUser] = useState<UserRecord | null>(null);
  
  const [newSector, setNewSector] = useState({ name: "", status: "STABLE", load_pct: 0.5, efficiency: 0.95, nodes_active: 5000 });
  const [editingSector, setEditingSector] = useState<InfrastructureSector | null>(null);

  const [transactionStatus, setTransactionStatus] = useState<{ type: "SUCCESS" | "FAILURE" | null; msg: string | null }>({ type: null, msg: null });
  const logEndRef = useRef<HTMLDivElement>(null);

  // WS Reference
  const wsRef = useRef<WebSocket | null>(null);

  // Load Initial DB states
  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const data = await api.getUsers();
      setUsers(data);
    } catch (err: any) {
      triggerTxStatus("FAILURE", `Fetch Users failed: ${err.message}`);
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchSectors = async () => {
    setLoadingSectors(true);
    try {
      const data = await api.getInfrastructure();
      setSectors(data);
    } catch (err: any) {
      triggerTxStatus("FAILURE", `Fetch Sectors failed: ${err.message}`);
    } finally {
      setLoadingSectors(false);
    }
  };

  const triggerTxStatus = (type: "SUCCESS" | "FAILURE", msg: string) => {
    setTransactionStatus({ type, msg });
    setTimeout(() => {
      setTransactionStatus({ type: null, msg: null });
    }, 6000);
  };

  // Connect WebSockets
  useEffect(() => {
    connectWS();
    fetchUsers();
    fetchSectors();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  const connectWS = () => {
    setWsStatus("CONNECTING");
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const host = window.location.host;
    const wsUrl = `${protocol}//${host}/ws/pubsub`;

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setWsStatus("CONNECTED");
        appendLocalLog("ENGINE_WSS", "Real-time communication bridge successfully synchronized.", "SUCCESS");
        
        // Subscribe to standard data streams
        subscribeToChannel("presence_stream", ws);
        subscribeToChannel("users_stream", ws);
        subscribeToChannel("infrastructure_stream", ws);
        subscribeToChannel("logs_stream", ws);
      };

      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          
          if (payload.channel === "presence_stream" && payload.data) {
            setActiveConnections(payload.data.concurrentConnections || 1);
            setSubscribedChannelsCount(payload.data.activeSubscribedChannelsCount || 0);
          }

          if (payload.channel === "logs_stream" && payload.data) {
            appendLocalLog(payload.data.level || "INFO", payload.data.message, payload.data.level || "INFO");
          }

          if (payload.channel === "users_stream" && payload.data) {
            const { action, data, uid } = payload.data;
            if (action === "create") {
              setUsers(prev => {
                if (prev.some(u => u.uid === data.uid)) return prev;
                return [data, ...prev];
              });
              appendLocalLog("ACID_TX", `Detected atomic creation of profile: ${data.uid}`, "SUCCESS");
            } else if (action === "update") {
              setUsers(prev => prev.map(u => u.uid === data.uid ? data : u));
              appendLocalLog("ACID_TX", `Detected atomic update of profile: ${data.uid}`, "INFO");
            } else if (action === "delete") {
              setUsers(prev => prev.filter(u => u.uid !== uid));
              appendLocalLog("ACID_TX", `Purged profile registry for user UID: ${uid}`, "WARNING");
            }
          }

          if (payload.channel === "infrastructure_stream" && payload.data) {
            const { action, data, id } = payload.data;
            if (action === "update") {
              setSectors(prev => {
                if (prev.some(s => s.id === data.id)) {
                  return prev.map(s => s.id === data.id ? data : s);
                }
                return [...prev, data];
              });
              appendLocalLog("ACID_TX", `Ontology metrics updated for sector: ${data.name || data.id}`, "INFO");
            } else if (action === "delete") {
              setSectors(prev => prev.filter(s => s.id !== id));
              appendLocalLog("ACID_TX", `Purged infrastructure sector document: ${id}`, "WARNING");
            }
          }

        } catch (e) {
          console.error("Failed to parse WS live packet:", e);
        }
      };

      ws.onclose = () => {
        setWsStatus("DISCONNECTED");
        appendLocalLog("SYSTEM", "Real-time communication bridge disconnected. Retrying in 5 seconds...", "ERROR");
        setTimeout(connectWS, 5000);
      };

      ws.onerror = (err) => {
        console.error("WebSocket connection failure:", err);
        ws.close();
      };

    } catch (e) {
      console.error("WS initialize exception:", e);
      setWsStatus("DISCONNECTED");
    }
  };

  const subscribeToChannel = (channel: string, ws: WebSocket) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ action: "subscribe", channel }));
    }
  };

  const appendLocalLog = (source: string, message: string, level = "INFO") => {
    const newLogItem: WebSoketLog = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleTimeString(),
      message: `[${source}] ${message}`,
      level
    };
    setLiveStreamLogs(prev => {
      const n = [...prev, newLogItem];
      return n.length > 100 ? n.slice(n.length - 100) : n;
    });
  };

  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [liveStreamLogs]);

  // CRUD Core Triggers
  // 1. Create User (ACID Tx)
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.uid.trim() || !newUser.email.trim()) {
      triggerTxStatus("FAILURE", "UID and Email fields are strictly required");
      return;
    }
    try {
      const res = await api.createUser(newUser);
      triggerTxStatus("SUCCESS", `ACID TX: User "${res.displayName}" created atomically with audit logging!`);
      setNewUser({ uid: "", email: "", displayName: "", photoURL: "" });
      fetchUsers();
    } catch (err: any) {
      triggerTxStatus("FAILURE", `ACID Creation failed: ${err.message}`);
    }
  };

  // 2. Set Up Editing states
  const startEditUser = (usr: UserRecord) => {
    setEditingUser(usr);
  };

  // 3. Update User (ACID Tx)
  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      const res = await api.updateUser(editingUser.uid, {
        displayName: editingUser.displayName,
        photoURL: editingUser.photoURL,
        email: editingUser.email
      });
      triggerTxStatus("SUCCESS", `ACID TX: User "${res.displayName}" profile updated!`);
      setEditingUser(null);
      fetchUsers();
    } catch (err: any) {
      triggerTxStatus("FAILURE", `ACID Update failed: ${err.message}`);
    }
  };

  // 4. Delete User (Purge ACID Tx)
  const handleDeleteUser = async (uid: string) => {
    if (!window.confirm(`Initiate ACID Transaction to delete user profile "${uid}" and purge associated dependencies?`)) return;
    try {
      await api.deleteUser(uid);
      triggerTxStatus("SUCCESS", `ACID TX: Purged user profile "${uid}" and recorded cryptographic logs.`);
      fetchUsers();
    } catch (err: any) {
      triggerTxStatus("FAILURE", `ACID Purging failed: ${err.message}`);
    }
  };

  // 5. Create Sector (ACID TX)
  const handleCreateSector = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSector.name.trim()) {
      triggerTxStatus("FAILURE", "Sector Name/Id is required");
      return;
    }
    try {
      const res = await api.createInfrastructure(newSector);
      triggerTxStatus("SUCCESS", `ACID TX: Infrastructure sector "${res.name}" registered to matrix!`);
      setNewSector({ name: "", status: "STABLE", load_pct: 0.5, efficiency: 0.95, nodes_active: 5000 });
      fetchSectors();
    } catch (err: any) {
      triggerTxStatus("FAILURE", `ACID Sector Create failed: ${err.message}`);
    }
  };

  // 6. Save Editing Sector status (ACID TX)
  const handleUpdateSector = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSector) return;
    try {
      const res = await api.updateInfrastructure(editingSector.id, {
        status: editingSector.status,
        load_pct: parseFloat(editingSector.load_pct as any),
        efficiency: parseFloat(editingSector.efficiency as any),
        nodes_active: parseInt(editingSector.nodes_active as any)
      });
      triggerTxStatus("SUCCESS", `ACID TX: Sector "${res.name}" status re-aligned and broadcast!`);
      setEditingSector(null);
      fetchSectors();
    } catch (err: any) {
      triggerTxStatus("FAILURE", `ACID Sector Update failed: ${err.message}`);
    }
  };

  // 7. Delete Sector
  const handleDeleteSector = async (id: string) => {
    if (!window.confirm(`Execute ACID transaction to delete sector document: "${id}"?`)) return;
    try {
      await api.deleteInfrastructure(id);
      triggerTxStatus("SUCCESS", `ACID TX: Purged database documents for sector: "${id}"`);
      fetchSectors();
    } catch (err: any) {
      triggerTxStatus("FAILURE", `ACID Sector purge failed: ${err.message}`);
    }
  };

  // Color mappings
  const getLogColor = (level: string) => {
    switch (level.toUpperCase()) {
      case "SUCCESS": return "text-[#10b981]";
      case "WARNING": return "text-yellow-400";
      case "ERROR": return "text-red-500 animate-pulse";
      case "CRITICAL": return "text-purple-400 font-bold";
      default: return "text-sky-400";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "OPTIMAL": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "STABLE": return "bg-sky-500/10 text-sky-400 border-sky-500/30";
      case "DEGRADED": return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30";
      case "CRITICAL": return "bg-red-500/10 text-red-400 border-red-500/30 animate-pulse";
      default: return "bg-gray-500/10 text-gray-400 border-gray-500/30";
    }
  };

  const filteredLogs = liveStreamLogs.filter(log => {
    if (activeChannel === "all") return true;
    if (activeChannel === "acid") return log.message.includes("[ACID");
    if (activeChannel === "errors") return log.message.includes("[ERROR") || log.level === "ERROR";
    if (activeChannel === "general") return !log.message.includes("[ACID") && !log.message.includes("[ERROR") && log.level !== "ERROR";
    return true;
  });

  return (
    <div className="flex-1 overflow-hidden grid grid-cols-1 xl:grid-cols-12 gap-6 min-h-0 pt-4">
      
      {/* LEFT COLUMN (7 Cols): Core ACID Database Managers */}
      <div className="xl:col-span-8 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar min-h-0">
        
        {/* API Handshake and ACID Transation Banner */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#00f0ff]/5 blur-[70px] -mr-16 -mt-16 group-hover:bg-[#00f0ff]/10 transition-all pointer-events-none" />
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="text-[10px] font-black tracking-[0.5em] text-[#00f0ff] uppercase mb-1">DATA_PERSISTENCE_L7</div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <Database size={20} className="text-[#00f0ff]" />
                ACID Database & Document State Manager
              </h2>
            </div>
            
            {/* WS Live Indicator */}
            <div className="flex items-center gap-4 bg-white/5 px-4 py-2 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${wsStatus === "CONNECTED" ? "bg-emerald-500 animate-pulse" : wsStatus === "CONNECTING" ? "bg-yellow-500 animate-spin" : "bg-red-500"} shadow-lg`} />
                <span className="text-[10px] font-mono font-black text-gray-300">{wsStatus}</span>
              </div>
              <div className="h-4 w-[1px] bg-white/10" />
              <div className="text-[10px] font-mono text-gray-400">
                Active Client Concurrency: <span className="text-[#00f0ff] font-extrabold">{activeConnections}</span>
              </div>
            </div>
          </div>

          {/* ACID State notifications */}
          <AnimatePresence mode="wait">
            {transactionStatus.msg && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className={`mt-4 p-4 rounded-xl border flex items-center gap-3 ${
                  transactionStatus.type === "SUCCESS" 
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                    : "bg-red-500/10 border-red-500/30 text-red-500"
                }`}
              >
                {transactionStatus.type === "SUCCESS" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                <p className="text-xs font-mono font-bold leading-relaxed">{transactionStatus.msg}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 1. USERS CRUD CONTAINER */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 relative">
          <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
            <h3 className="text-[11px] font-black tracking-[0.3em] uppercase text-[#00f0ff] flex items-center gap-2">
              <Users size={14} />
              ACID_Document: User_Profiles
            </h3>
            <span className="text-[10px] font-mono text-gray-500">
              Total Count: <span className="text-white font-bold">{users.length}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* User register/edit form */}
            <div className="lg:col-span-5 bg-white/[0.02] p-5 rounded-2xl border border-white/5 self-start">
              <h4 className="text-[10px] font-black tracking-[0.2em] text-white uppercase mb-4 flex items-center gap-2">
                {editingUser ? <Edit3 size={12} className="text-yellow-400" /> : <Plus size={12} className="text-[#00f0ff]" />}
                {editingUser ? "Edit User Profile (Tx)" : "Register New User (Tx)"}
              </h4>

              <form onSubmit={editingUser ? handleUpdateUser : handleCreateUser} className="space-y-4">
                <div>
                  <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">User Unique UID</label>
                  <input 
                    type="text" 
                    placeholder="e.g. core_admin_user" 
                    value={editingUser ? editingUser.uid : newUser.uid}
                    disabled={!!editingUser}
                    onChange={(e) => editingUser ? setEditingUser({...editingUser, uid: e.target.value}) : setNewUser({...newUser, uid: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff] disabled:opacity-40"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="e.g. operator@aeternum.core" 
                    value={editingUser ? editingUser.email : newUser.email}
                    onChange={(e) => editingUser ? setEditingUser({...editingUser, email: e.target.value}) : setNewUser({...newUser, email: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Display Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Sovereign Watcher" 
                    value={editingUser ? editingUser.displayName : newUser.displayName}
                    onChange={(e) => editingUser ? setEditingUser({...editingUser, displayName: e.target.value}) : setNewUser({...newUser, displayName: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff]"
                  />
                </div>

                <div>
                  <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Avatar Image / URL</label>
                  <input 
                    type="text" 
                    placeholder="Leave empty for custom svg seed" 
                    value={editingUser ? editingUser.photoURL || "" : newUser.photoURL}
                    onChange={(e) => editingUser ? setEditingUser({...editingUser, photoURL: e.target.value}) : setNewUser({...newUser, photoURL: e.target.value})}
                    className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff]"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button 
                    type="submit" 
                    className={`flex-1 text-[10px] font-black tracking-widest uppercase p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      editingUser 
                        ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-500 hover:bg-yellow-500 hover:text-white" 
                        : "bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                    }`}
                  >
                    <Play size={10} />
                    {editingUser ? "APPLY_TRANS_UPDATE" : "ISSUE_TRANS_COMM"}
                  </button>
                  {editingUser && (
                    <button 
                      type="button" 
                      onClick={() => setEditingUser(null)}
                      className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-3 text-[10px] uppercase font-black tracking-wider rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List of active users in system */}
            <div className="lg:col-span-7 flex flex-col gap-3 max-h-[360px] overflow-y-auto custom-scrollbar">
              {loadingUsers ? (
                <div className="text-center font-mono py-12 text-gray-500 text-xs flex flex-col items-center gap-4">
                  <RefreshCw className="animate-spin text-[#00f0ff]" size={18} />
                  RETRIEVING_DATABASE_USERS_MATRIX...
                </div>
              ) : users.length === 0 ? (
                <div className="text-center font-mono text-xs text-gray-500 py-12 border border-dashed border-white/5 rounded-2xl">
                  No active users profiles. Add one using the ACID terminal.
                </div>
              ) : (
                users.map(usr => (
                  <div key={usr.uid} className="bg-white/[0.01] border border-white/5 hover:border-white/10 p-4 rounded-xl flex items-center justify-between gap-4 transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl border border-white/10 overflow-hidden bg-black relative">
                        <img 
                          src={usr.photoURL || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${usr.uid}`} 
                          alt={usr.displayName} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-white">{usr.displayName}</span>
                        <span className="text-[10px] font-mono text-[#00f0ff]">{usr.uid}</span>
                        <span className="text-[9px] font-mono text-gray-500">{usr.email}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => startEditUser(usr)}
                        className="bg-yellow-500/10 hover:bg-yellow-500 text-yellow-500 hover:text-white border border-yellow-500/20 p-2 rounded-lg transition-all cursor-pointer"
                        title="Edit User settings"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(usr.uid)}
                        className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 p-2 rounded-lg transition-all cursor-pointer"
                        title="Delete User atomically"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            
          </div>
        </div>

        {/* 2. INFRASTRUCTURE SECTORS CRUD CONTAINER */}
        <div className="panel-container p-6 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 relative">
          <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
            <h3 className="text-[11px] font-black tracking-[0.3em] uppercase text-[#00f0ff] flex items-center gap-2">
              <Server size={14} />
              ACID_Document: Infrastructure_Sectors
            </h3>
            <span className="text-[10px] font-mono text-gray-500">
              Sectors Tracked: <span className="text-white font-bold">{sectors.length}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Sector form fields */}
            <div className="lg:col-span-5 bg-white/[0.02] p-5 rounded-2xl border border-white/5 self-start">
              <h4 className="text-[10px] font-black tracking-[0.2em] text-white uppercase mb-4 flex items-center gap-2">
                {editingSector ? <Edit3 size={12} className="text-yellow-400" /> : <Plus size={12} className="text-[#00f0ff]" />}
                {editingSector ? "Edit Sector Ontology" : "Register Infrastructure Sector"}
              </h4>

              <form onSubmit={editingSector ? handleUpdateSector : handleCreateSector} className="space-y-4">
                <div>
                  <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Sector ID/Name (Uppercase)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. TELECOM" 
                    value={editingSector ? editingSector.name : newSector.name}
                    disabled={!!editingSector}
                    onChange={(e) => editingSector ? setEditingSector({...editingSector, name: e.target.value.toUpperCase()}) : setNewSector({...newSector, name: e.target.value.toUpperCase()})}
                    className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff] disabled:opacity-40"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Thermal load (0-1)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      min="0"
                      max="1"
                      placeholder="e.g. 0.45" 
                      value={editingSector ? editingSector.load_pct : newSector.load_pct}
                      onChange={(e) => editingSector ? setEditingSector({...editingSector, load_pct: parseFloat(e.target.value)}) : setNewSector({...newSector, load_pct: parseFloat(e.target.value)})}
                      className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Efficiency (0-1)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      min="0"
                      max="1"
                      placeholder="e.g. 0.99" 
                      value={editingSector ? editingSector.efficiency : newSector.efficiency}
                      onChange={(e) => editingSector ? setEditingSector({...editingSector, efficiency: parseFloat(e.target.value)}) : setNewSector({...newSector, efficiency: parseFloat(e.target.value)})}
                      className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Nodes count</label>
                    <input 
                      type="number" 
                      min="0"
                      value={editingSector ? editingSector.nodes_active : newSector.nodes_active}
                      onChange={(e) => editingSector ? setEditingSector({...editingSector, nodes_active: parseInt(e.target.value)}) : setNewSector({...newSector, nodes_active: parseInt(e.target.value)})}
                      className="w-full bg-black/60 border border-white/10 p-2.5 rounded-xl text-xs font-mono text-white focus:outline-none focus:border-[#00f0ff]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-black text-gray-500 uppercase tracking-widest mb-1.5">Current Status</label>
                    <select 
                      value={editingSector ? editingSector.status : newSector.status}
                      onChange={(e: any) => editingSector ? setEditingSector({...editingSector, status: e.target.value}) : setNewSector({...newSector, status: e.target.value})}
                      className="w-full bg-black/60 border border-[#222] p-2 rounded-xl text-xs font-mono text-white focus:outline-none"
                    >
                      <option value="OPTIMAL">OPTIMAL</option>
                      <option value="STABLE">STABLE</option>
                      <option value="DEGRADED">DEGRADED</option>
                      <option value="CRITICAL">CRITICAL</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button 
                    type="submit" 
                    className={`flex-1 text-[10px] font-black tracking-widest uppercase p-3 rounded-xl border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      editingSector 
                        ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-500 hover:bg-yellow-500 hover:text-white" 
                        : "bg-[#00f0ff]/10 border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                    }`}
                  >
                    <Play size={10} />
                    {editingSector ? "ALIGN_ONTOLOGY_STATUS" : "REGISTER_ON_DB_PERSIST"}
                  </button>
                  {editingSector && (
                    <button 
                      type="button" 
                      onClick={() => setEditingSector(null)}
                      className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-3 text-[10px] uppercase font-black tracking-wider rounded-xl cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* List of active sectors in db */}
            <div className="lg:col-span-7 flex flex-col gap-3 max-h-[360px] overflow-y-auto custom-scrollbar">
              {loadingSectors ? (
                <div className="text-center font-mono py-12 text-gray-500 text-xs flex flex-col items-center gap-4">
                  <RefreshCw className="animate-spin text-[#00f0ff]" size={18} />
                  CONNECTING_INFRASTRUCTURE_DATA...
                </div>
              ) : sectors.length === 0 ? (
                <div className="text-center font-mono text-xs text-gray-500 py-12 border border-dashed border-white/5 rounded-2xl">
                  No active sectors found. Create one.
                </div>
              ) : (
                sectors.map(sec => (
                  <div key={sec.id} className="bg-white/[0.01] border border-white/5 hover:border-white/10 p-4 rounded-xl space-y-3 transition-all">
                    <div className="flex lg:flex-row flex-col justify-between items-start lg:items-center gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-black text-white tracking-widest">{sec.name}</span>
                        <div className={`px-2 py-0.5 text-[7px] font-black rounded border ${getStatusColor(sec.status)}`}>
                          {sec.status}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end">
                        <button 
                          onClick={() => setEditingSector(sec)}
                          className="bg-yellow-500/10 hover:bg-yellow-500 text-yellow-500 hover:text-white border border-yellow-500/20 p-1.5 rounded-lg transition-all text-[10px]"
                          title="Modify sector sliders"
                        >
                          <Edit3 size={11} />
                        </button>
                        <button 
                          onClick={() => handleDeleteSector(sec.id)}
                          className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 p-1.5 rounded-lg transition-all text-[10px]"
                          title="Wipe sector document"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    </div>

                    {/* Sector Sliders details */}
                    <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-2 text-[10px] font-mono">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 uppercase font-black">Load Level</span>
                        <span className="text-gray-300 font-extrabold">{(sec.load_pct * 100).toFixed(1)}%</span>
                        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
                          <div className="bg-amber-400 h-full" style={{ width: `${sec.load_pct * 100}%` }} />
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 uppercase font-black">Efficiency</span>
                        <span className="text-[#00f0ff] font-extrabold">{(sec.efficiency * 100).toFixed(2)}%</span>
                        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1">
                          <div className="bg-[#00f0ff] h-full" style={{ width: `${sec.efficiency * 100}%` }} />
                        </div>
                      </div>

                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-500 uppercase font-black">Nodes Active</span>
                        <span className="text-gray-400 font-extrabold">{sec.nodes_active?.toLocaleString() || 0}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN (4 Cols): Live WebSockets Pub/Sub Console & Subscribed Streams */}
      <div className="xl:col-span-4 flex flex-col gap-6 min-h-0">
        
        {/* WS Stream controls and Subscription logs */}
        <div className="flex-1 panel-container rounded-3xl bg-black/40 backdrop-blur-xl border border-white/5 overflow-hidden flex flex-col min-h-0">
          <div className="p-5 border-b border-white/5 flex flex-col gap-2 flex-none">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-black tracking-[0.3em] uppercase text-white flex items-center gap-2">
                <Radio className="text-[#00f0ff] animate-pulse" size={14} />
                L7_WebSockets_Broadcaster
              </h3>
              <div className="text-[8px] bg-[#00f0ff]/10 text-[#00f0ff] px-2 py-1 rounded font-black font-mono">
                PUB_SUB_READY
              </div>
            </div>

            <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
              Live broadcast messages streaming straight from standard Pub/Sub events. Click filters to isolate threads.
            </p>

            {/* Stream Channel Isolation Tags */}
            <div className="flex flex-wrap gap-1.5 mt-2 pt-2 border-t border-white/5">
              <button 
                onClick={() => setActiveChannel("all")}
                className={`px-2.5 py-1 text-[8px] font-black tracking-widest font-mono rounded cursor-pointer transition-all ${
                  activeChannel === "all" ? "bg-[#00f0ff] text-black shadow-md" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                ALL_THREADS
              </button>
              <button 
                onClick={() => setActiveChannel("acid")}
                className={`px-2.5 py-1 text-[8px] font-black tracking-widest font-mono rounded cursor-pointer transition-all ${
                  activeChannel === "acid" ? "bg-emerald-500 text-black shadow-md" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                ACID_AUDITS
              </button>
              <button 
                onClick={() => setActiveChannel("errors")}
                className={`px-2.5 py-1 text-[8px] font-black tracking-widest font-mono rounded cursor-pointer transition-all ${
                  activeChannel === "errors" ? "bg-red-500 text-white shadow-md" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                SYS_ERRORS
              </button>
              <button 
                onClick={() => setActiveChannel("general")}
                className={`px-2.5 py-1 text-[8px] font-black tracking-widest font-mono rounded cursor-pointer transition-all ${
                  activeChannel === "general" ? "bg-sky-500 text-black shadow-md" : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                NET_SOCKETS
              </button>
            </div>
          </div>

          {/* WS console logs stream lines */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3 font-mono text-[10px] custom-scrollbar min-h-0">
            {filteredLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-600 gap-2">
                <Radio size={18} className="opacity-40 animate-pulse" />
                Listening to synchronized socket telemetry...
              </div>
            ) : (
              filteredLogs.map(log => (
                <div key={log.id} className="border-b border-white/[0.02] pb-2 last:border-none">
                  <div className="flex justify-between text-[8px] text-gray-500 mb-0.5 font-bold">
                    <span>{log.timestamp}</span>
                    <span className={getLogColor(log.level)}>{log.level}</span>
                  </div>
                  <p className="text-gray-300 font-medium leading-relaxed break-all">
                    {log.message}
                  </p>
                </div>
              ))
            )}
            <div ref={logEndRef} />
          </div>

          {/* Quick ping button */}
          <div className="p-4 bg-white/[0.01] border-t border-white/5 flex items-center justify-between flex-none">
            <span className="text-[8px] font-mono font-bold text-gray-600 uppercase tracking-widest">
              WS Channel Count: <span className="text-white font-extrabold">{subscribedChannelsCount} Active</span>
            </span>
            <button 
              onClick={() => {
                if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
                  wsRef.current.send(JSON.stringify({
                    action: "publish",
                    channel: "logs_stream",
                    data: { level: "SUCCESS", message: "Manual Ping echoed from client dashboard!" }
                  }));
                } else {
                  triggerTxStatus("FAILURE", "WebSocket client disconnected");
                }
              }}
              className="bg-[#00f0ff]/10 hover:bg-[#00f0ff] border border-[#00f0ff]/30 text-[#00f0ff] hover:text-black hover:shadow-[0_0_12px_#00f0ff] text-[8px] font-black tracking-widest uppercase px-3 py-1.5 rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Send size={8} />
              Manual_Ping_Echo
            </button>
          </div>
        </div>

        {/* ACID Transactions Safety parameters info panel */}
        <div className="panel-container p-6 rounded-3xl bg-emerald-950/10 border border-emerald-500/20 relative flex-none">
          <div className="flex gap-4">
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 self-start">
              <ShieldAlert size={18} />
            </div>
            <div className="space-y-1 bg-transparent">
              <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Guaranteed_ACID_Compliance</h4>
              <p className="text-[10px] text-gray-400 leading-relaxed font-mono">
                All database registers undergo atomic execution loops using transactions. Multi-document changes (such as automatic audit log linkage to profiles or atomic dependent cleanup) succeed or fail as a single unit, guaranteeing absolute data consistency inside our platform.
              </p>
            </div>
          </div>
        </div>

      </div>
      
    </div>
  );
}
