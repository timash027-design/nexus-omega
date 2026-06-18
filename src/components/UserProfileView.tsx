import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Settings, Edit2, Save, X, Loader2, Check, Play, Database, RefreshCw, Trash2, AlertCircle, CheckCircle, Key, Activity } from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { updateProfile } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { useSecurity } from '../lib/SecurityContext';

const PREDEFINED_PREFERENCES = [
  { id: 'tactical_mode', label: 'Tactical UI Mode', desc: 'Enable advanced high-density displays' },
  { id: 'motion_blur', label: 'Cinematic Motion Blur', desc: 'Enable WebGL post-processing effects' },
  { id: 'audio_feedback', label: 'Haptic Audio Feedback', desc: 'Synthesized interaction sounds' },
  { id: 'auto_sync', label: 'Auto-Sync Data', desc: 'Keep local telemetry matrix synchronized' },
  { id: 'alerts_enabled', label: 'Critical Overrides', desc: 'Receive level 4 emergency alerts' }
];

export default function UserProfileView() {
  const user = auth.currentUser;
  const { role, clearanceLevel } = useSecurity();
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(user?.displayName || '');
  const [preferences, setPreferences] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      try {
        const userRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userRef);
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.preferences) setPreferences(data.preferences);
          if (data.displayName) setNameInput(data.displayName);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user.uid}`);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  const handleSaveName = async () => {
    if (!user || !nameInput.trim()) return;
    setSaving(true);
    setError(null);
    try {
      if (nameInput.length < 3) throw new Error("Name must be at least 3 characters");
      
      // Update Auth Profile
      await updateProfile(user, { displayName: nameInput });
      
      // Update Firestore Profile
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, { displayName: nameInput });
      
      setEditingName(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePreference = async (prefId: string) => {
    if (!user) return;
    const currentVal = !!preferences[prefId];
    const newPreferences = { ...preferences, [prefId]: !currentVal };
    setPreferences(newPreferences);
    
    try {
      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, { preferences: newPreferences });
    } catch (err) {
      // Revert optimism if failed
      setPreferences({ ...preferences });
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <Loader2 className="animate-spin text-[#00f0ff]" size={32} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto h-full px-4 overflow-y-auto custom-scrollbar pb-20">
      
      <div className="w-full text-center mb-8">
         <h1 className="text-2xl font-black uppercase tracking-[0.3em] text-[#00f0ff] glow-text flex items-center justify-center gap-3">
             <User size={24} />
             Identity_Matrix
         </h1>
         <p className="text-[10px] uppercase font-mono text-gray-500 tracking-widest mt-2 block">Configure core operator parameters</p>
      </div>

      {error && (
        <div className="w-full mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-500 text-xs font-mono uppercase">
          ERROR: {error}
        </div>
      )}

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} 
          className="panel-container relative rounded-2xl border border-white/10 p-6 flex flex-col gap-6"
        >
          <div className="absolute top-0 right-4 -translate-y-1/2 px-2 bg-black text-[#00f0ff] text-[8px] font-black uppercase tracking-widest">
            Primary_Node
          </div>

          <div className="flex items-center gap-6">
             <div className="w-20 h-20 rounded-2xl border border-white/10 p-1 bg-white/5 shrink-0 relative group">
                <img src={user?.photoURL || `https://api.dicebear.com/7.x/pixel-art/svg?seed=${user?.uid}`} alt="User ID" className="w-full h-full rounded-xl object-cover" />
                <div className="absolute inset-0 bg-[#00f0ff]/10 group-hover:bg-transparent transition-colors pointer-events-none" />
             </div>
             
             <div className="flex-1 min-w-0">
               {editingName ? (
                 <div className="flex flex-col gap-2">
                   <input 
                     type="text" 
                     value={nameInput}
                     onChange={e => setNameInput(e.target.value)}
                     className="bg-black/50 border border-[#00f0ff]/50 rounded text-sm px-3 py-1 outline-none font-mono text-white"
                     autoFocus
                   />
                   <div className="flex gap-2">
                     <button onClick={handleSaveName} disabled={saving} className="bg-[#00f0ff]/20 hover:bg-[#00f0ff] hover:text-black text-[#00f0ff] p-1 rounded transition-colors">
                       <Check size={14} />
                     </button>
                     <button onClick={() => setEditingName(false)} disabled={saving} className="bg-red-500/20 hover:bg-red-500 hover:text-black text-red-500 p-1 rounded transition-colors">
                       <X size={14} />
                     </button>
                   </div>
                 </div>
               ) : (
                 <div className="flex items-center justify-between group">
                   <h2 className="text-xl font-black uppercase tracking-widest text-white truncate">{user?.displayName || 'OPERATOR_UNKNOWN'}</h2>
                   <button onClick={() => setEditingName(true)} className="text-gray-500 hover:text-[#00f0ff] opacity-0 group-hover:opacity-100 transition-all p-1">
                     <Edit2 size={14} />
                   </button>
                 </div>
               )}
               <div className="flex items-center gap-2 mt-2 text-[10px] font-mono text-gray-500">
                  <Mail size={12} className="text-[#00f0ff]" />
                  <span>{user?.email}</span>
               </div>
             </div>
          </div>

          <div className="mt-auto border-t border-white/5 pt-4">
            <div className="flex justify-between items-center text-[10px] font-mono">
               <span className="text-gray-500 uppercase tracking-widest">Clearance_Level</span>
               <span className={`font-black uppercase tracking-wider ${
                 clearanceLevel === 1 ? "text-blue-400" :
                 clearanceLevel === 2 ? "text-amber-400" :
                 clearanceLevel === 3 ? "text-purple-400" :
                 "text-rose-400 glow-text"
               }`}>
                 L{clearanceLevel}_{role.replace("L" + clearanceLevel + "-", "").toUpperCase()}
               </span>
            </div>
          </div>
        </motion.div>

        {/* Preferences Matrix */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="panel-container relative rounded-2xl border border-white/10 p-6 flex flex-col"
        >
          <div className="absolute top-0 right-4 -translate-y-1/2 px-2 bg-black text-[#00f0ff] text-[8px] font-black uppercase tracking-widest">
            Tactical_Preferences
          </div>

          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
             <Settings size={16} className="text-[#00f0ff]" />
             <h3 className="text-sm font-black uppercase tracking-[0.2em]">Engine_Configuration</h3>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
             {PREDEFINED_PREFERENCES.map(pref => {
               const isActive = !!preferences[pref.id];
               return (
                 <div 
                   key={pref.id}
                   onClick={() => togglePreference(pref.id)}
                   className={`flex items-center cursor-pointer p-3 rounded-lg border transition-all
                     ${isActive ? 'border-[#00f0ff]/30 bg-[#00f0ff]/5' : 'border-white/5 hover:border-white/20 bg-black/40'}
                   `}
                 >
                   <div className="flex-1 flex flex-col gap-1">
                      <span className={`text-[11px] font-black uppercase tracking-wider ${isActive ? 'text-[#00f0ff]' : 'text-gray-400'}`}>
                        {pref.label}
                      </span>
                      <span className="text-[9px] font-mono text-gray-600 truncate">{pref.desc}</span>
                   </div>
                   <div className={`w-10 h-5 rounded-full relative transition-colors ${isActive ? 'bg-[#00f0ff]/40' : 'bg-gray-800'}`}>
                      <div className={`absolute top-0.5 bottom-0.5 w-4 rounded-full transition-all shadow-md
                        ${isActive ? 'bg-[#00f0ff] right-0.5' : 'bg-gray-500 left-0.5'}
                      `} />
                   </div>
                 </div>
               );
             })}
          </div>
        </motion.div>

      </div>

      {/* REST API & BACKGROUND JOBS INTEGRATION ARENA */}
      <RestApiSandboxPanel />

    </div>
  );
}

// Sub-component: Polished Sandbox Playground to test and monitor Backend REST Auth & Background queues
function RestApiSandboxPanel() {
  const [activeSubTab, setActiveSubTab] = useState<'auth' | 'jobs'>('auth');
  
  // Auth Form State
  const [authEmail, setAuthEmail] = useState('agent@nexus-omega.network');
  const [authPassword, setAuthPassword] = useState('AccessCipher777!');
  const [authName, setAuthName] = useState('COMMANDER_7');
  const [verificationToken, setVerificationToken] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [authResult, setAuthResult] = useState<any>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [jwtToken, setJwtToken] = useState<string>(() => sessionStorage.getItem("REST_JWT_TOKEN") || "");

  // Background Jobs State
  const [jobs, setJobs] = useState<any[]>([]);
  const [jobsStats, setJobsStats] = useState<any>({ total: 0, queued: 0, active: 0, completed: 0, failed: 0 });
  const [pollingRate, setPollingRate] = useState(5000); // 5s poll
  const [jobsError, setJobsError] = useState<string | null>(null);

  const setJwtAndStore = (token: string) => {
    setJwtToken(token);
    if (token) {
      sessionStorage.setItem("REST_JWT_TOKEN", token);
    } else {
      sessionStorage.removeItem("REST_JWT_TOKEN");
    }
  };

  // Helper trigger for REST APIs matching auth.ts
  const callRestApi = async (method: string, endpoint: string, body?: any) => {
    setActionLoading(true);
    setApiError(null);
    setAuthResult(null);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (jwtToken) {
        headers["Authorization"] = `Bearer ${jwtToken}`;
      }
      const response = await fetch(`/api/v1${endpoint}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.error || `HTTP ${response.status} Error`);
      }
      setAuthResult(data);
      if (data.token) {
        setJwtAndStore(data.token);
      }
      if (data.simulatedVerificationToken) {
        setVerificationToken(data.simulatedVerificationToken);
      }
      if (data.simulatedResetToken) {
        setResetToken(data.simulatedResetToken);
      }
      return data;
    } catch (err: any) {
      setApiError(err.message);
    } finally {
      setActionLoading(false);
    }
  };

  // Fetch Jobs List and Aggregates
  const fetchJobsData = async () => {
    if (!jwtToken) {
      setJobsError("Please register/login using the security sandbox under the Auth panel first to acquire a JWT Session Token. Job inspection requires Bearer authorization.");
      return;
    }
    setJobsError(null);
    try {
      // 1. Fetch Stats
      const statsRes = await fetch("/api/v1/jobs/stats", {
        headers: { "Authorization": `Bearer ${jwtToken}` }
      });
      if (!statsRes.ok) throw new Error("Jobs authorization expired. Authenticate again.");
      const statsData = await statsRes.json();
      setJobsStats(statsData);

      // 2. Fetch Jobs Logs
      const listRes = await fetch("/api/v1/jobs", {
        headers: { "Authorization": `Bearer ${jwtToken}` }
      });
      const listData = await listRes.json();
      setJobs(Array.isArray(listData) ? listData : []);
    } catch (err: any) {
      setJobsError(err.message);
    }
  };

  const executeCleanup = async () => {
    if (!jwtToken) return;
    try {
      const res = await fetch("/api/v1/jobs/cleanup", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${jwtToken}` 
        },
        body: JSON.stringify({ maxAgeDays: 3 })
      });
      if (res.ok) {
        fetchJobsData();
      }
    } catch (err) {}
  };

  const dispatchCustomJob = async () => {
    if (!jwtToken) return;
    try {
      const res = await fetch("/api/v1/jobs/custom", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${jwtToken}` 
        },
        body: JSON.stringify({ computationDurationMs: 1500, taskIdentifier: "high_density_calc" })
      });
      if (res.ok) {
        fetchJobsData();
      }
    } catch (err) {}
  };

  const retryJob = async (jobId: string) => {
    if (!jwtToken) return;
    try {
      const res = await fetch(`/api/v1/jobs/${jobId}/retry`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${jwtToken}` }
      });
      if (res.ok) {
        fetchJobsData();
      }
    } catch (err) {}
  };

  // Setup loop to poll background job updates
  useEffect(() => {
    if (jwtToken && activeSubTab === 'jobs') {
      fetchJobsData();
      const interval = setInterval(fetchJobsData, pollingRate);
      return () => clearInterval(interval);
    }
  }, [jwtToken, activeSubTab, pollingRate]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="panel-container relative rounded-2xl border border-white/10 p-6 w-full mt-6 flex flex-col gap-6"
    >
      <div className="absolute top-0 right-4 -translate-y-1/2 px-3 py-0.5 bg-black text-[#00f0ff] border border-[#00f0ff]/30 text-[9px] font-black uppercase tracking-widest rounded">
        L7_REST_PROTOCOL_ARENA
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
           <h3 className="text-md font-black uppercase tracking-[0.2em] text-[#00f0ff]">REST Command Sandbox & Background Queue</h3>
           <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-1">Simulate post-quantum JWT Authenticated Handshakes and Parallel Celery-like task workers</p>
        </div>
        <div className="flex gap-2 bg-black/40 p-1 rounded-xl border border-white/5 self-start sm:self-center">
           <button 
             onClick={() => setActiveSubTab('auth')}
             className={`px-4 py-2 rounded-lg text-[9px] font-black tracking-wider uppercase transition-all ${activeSubTab === 'auth' ? 'bg-[#00f0ff] text-black shadow' : 'text-gray-500 hover:text-white'}`}
           >
             🛡️ Authentication Sandbox
           </button>
           <button 
             onClick={() => setActiveSubTab('jobs')}
             className={`px-4 py-2 rounded-lg text-[9px] font-black tracking-wider uppercase transition-all ${activeSubTab === 'jobs' ? 'bg-[#00f0ff] text-black shadow' : 'text-gray-500 hover:text-white'}`}
           >
             ⚙️ Background Worker Queue
           </button>
        </div>
      </div>

      {activeSubTab === 'auth' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Form: Trigger endpoints */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase font-black tracking-widest text-[#00f0ff] mb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping" /> Dispatch HTTP Request API Coordinates
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Email Parameter</label>
                <input 
                  type="email" 
                  value={authEmail} 
                  onChange={e => setAuthEmail(e.target.value)} 
                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white outline-none focus:border-[#00f0ff]/50"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Cipher Password</label>
                <input 
                  type="text" 
                  value={authPassword} 
                  onChange={e => setAuthPassword(e.target.value)} 
                  className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white outline-none focus:border-[#00f0ff]/50"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Display Node Subsystem Name (Only required for Register)</label>
              <input 
                type="text" 
                value={authName} 
                onChange={e => setAuthName(e.target.value)} 
                className="w-full bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white outline-none focus:border-[#00f0ff]/50"
              />
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              <button 
                onClick={() => callRestApi("POST", "/auth/register", { email: authEmail, password: authPassword, name: authName })}
                disabled={actionLoading}
                className="bg-[#00f0ff]/20 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black font-black text-[9px] py-2.5 rounded-lg border border-[#00f0ff]/30 transition-all uppercase tracking-wider"
              >
                1. REGISTER
              </button>
              <button 
                onClick={() => callRestApi("POST", "/auth/login", { email: authEmail, password: authPassword })}
                disabled={actionLoading}
                className="bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-black font-black text-[9px] py-2.5 rounded-lg border border-emerald-500/30 transition-all uppercase tracking-wider"
              >
                2. SECURE_LOGIN
              </button>
              <button 
                onClick={() => callRestApi("POST", "/auth/forgot-password", { email: authEmail })}
                disabled={actionLoading}
                className="bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-black font-black text-[9px] py-2.5 rounded-lg border border-amber-500/30 transition-all uppercase tracking-wider"
              >
                3. FORGOT_PASS
              </button>
              <button 
                onClick={() => callRestApi("GET", "/auth/profile")}
                disabled={actionLoading}
                className="bg-purple-500/20 hover:bg-purple-500 text-purple-400 hover:text-black font-black text-[9px] py-2.5 rounded-lg border border-purple-500/30 transition-all uppercase tracking-wider"
              >
                4. GET_PROFILE
              </button>
            </div>

            {/* Token Inputs to Submit Actions */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/5">
              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-gray-500 uppercase tracking-widest flex justify-between">Email Verify Token <span>(captured in registers)</span></label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={verificationToken} 
                    onChange={e => setVerificationToken(e.target.value)} 
                    placeholder="Auto-populated verification code"
                    className="flex-1 bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white outline-none focus:border-[#00f0ff]/50 placeholder:text-gray-700"
                  />
                  <button 
                    onClick={() => callRestApi("POST", "/auth/verify-email", { token: verificationToken })}
                    disabled={actionLoading || !verificationToken}
                    className="bg-[#00f0ff] hover:bg-[#00d0ef] text-black px-4 rounded-lg text-[9px] font-black uppercase tracking-wider"
                  >
                    VERIFY
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[8px] font-mono text-gray-500 uppercase tracking-widest flex justify-between">Reset Password Token <span>(recovery links trigger)</span></label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={resetToken} 
                    onChange={e => setResetToken(e.target.value)} 
                    placeholder="Auto-populated recovery token"
                    className="flex-1 bg-black/60 border border-white/10 rounded-lg p-2.5 text-xs font-mono text-white outline-none focus:border-[#00f0ff]/50 placeholder:text-gray-700"
                  />
                  <button 
                    onClick={() => callRestApi("POST", "/auth/reset-password", { token: resetToken, newPassword: authPassword })}
                    disabled={actionLoading || !resetToken}
                    className="bg-amber-500 hover:bg-amber-400 text-black px-4 rounded-lg text-[9px] font-black uppercase tracking-wider"
                  >
                    RESET
                  </button>
                </div>
              </div>
            </div>

            {jwtToken && (
              <div className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-center justify-between text-[10px] font-mono">
                <span className="text-gray-500 uppercase tracking-widest">ACTIVE REST Bearer SESSION</span>
                <span className="text-purple-400 font-extrabold truncate max-w-[200px]">{jwtToken}</span>
                <button 
                  onClick={() => setJwtAndStore("")}
                  className="text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/20 hover:bg-red-400 hover:text-black font-black uppercase tracking-widest text-[8px]"
                >
                  Flush Session
                </button>
              </div>
            )}
          </div>

          {/* Right Console: JSON Response Terminal Output */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center bg-black/40 px-3 py-1.5 border-b border-white/5 rounded-t-lg">
              <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">JSON Response Stream Output</div>
              {actionLoading && <Loader2 className="animate-spin text-[#00f0ff]" size={12} />}
            </div>
            
            <div className="flex-1 min-h-[220px] bg-black/90 rounded-b-lg border border-white/5 p-4 font-mono text-xs overflow-x-auto text-[#10b981] relative">
              {apiError && (
                <div className="text-red-400 mb-2">
                  <span className="font-black">CRITICAL_NETWORK_FAILURE:</span> {apiError}
                </div>
              )}
              {authResult ? (
                <pre className="m-0 text-amber-400">{JSON.stringify(authResult, null, 2)}</pre>
              ) : (
                <span className="text-gray-600 block italic">// Dispatched requests print status blocks and tokens here in real-time. ...</span>
              )}
            </div>

            <a 
              href="/api/v1/docs" 
              target="_blank" 
              rel="noreferrer"
              className="text-center text-[10px] font-bold text-[#00f0ff] hover:underline uppercase tracking-widest mt-2 block bg-white/5 p-2 rounded-lg border border-white/5 hover:border-[#00f0ff]/30 transition-all"
            >
              📖 VIEW FULL REST OpenAPI INTERACTIVE SYSTEM ENDPOINT DOCUMENTATION
            </a>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Top Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Total Enqueued Tasks</span>
              <span className="text-xl font-black text-[#00f0ff] mt-2 font-mono">{jobsStats.total || 0}</span>
            </div>
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Queued/Pending Workers</span>
              <span className="text-xl font-black text-blue-400 mt-2 font-mono">{jobsStats.queued || 0}</span>
            </div>
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Active/Executing Threads</span>
              <span className="text-xl font-black text-amber-400 mt-2 font-mono animate-pulse">{jobsStats.active || 0}</span>
            </div>
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between">
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Successfully Completed</span>
              <span className="text-xl font-black text-emerald-400 mt-2 font-mono">{jobsStats.completed || 0}</span>
            </div>
            <div className="bg-black/60 border border-white/5 rounded-xl p-3 flex flex-col justify-between font-mono">
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Critical Exceptions / Fails</span>
              <span className="text-xl font-black text-rose-500 mt-2">{jobsStats.failed || 0}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-4">
             <div className="flex gap-2">
                <button 
                  onClick={executeCleanup}
                  disabled={!jwtToken}
                  className="bg-amber-400/10 hover:bg-amber-400 hover:text-black text-amber-300 font-black text-[9px] px-3.5 py-2 rounded-lg border border-amber-400/20 transition-all uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Trash2 size={12} /> Force Retention Data Cleanup
                </button>
                <button 
                  onClick={dispatchCustomJob}
                  disabled={!jwtToken}
                  className="bg-[#00f0ff]/10 hover:bg-[#00f0ff] hover:text-black text-[#00f0ff] font-black text-[9px] px-3.5 py-2 rounded-lg border border-[#00f0ff]/20 transition-all uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50"
                >
                  <Play size={12} /> Dispatch Speculative Task Job
                </button>
             </div>
             
             <div className="flex items-center gap-4 text-[9px] font-mono">
                 <label className="text-gray-500 uppercase tracking-widest">Poll Rate:</label>
                 <select 
                   value={pollingRate} 
                   onChange={e => setPollingRate(parseInt(e.target.value))}
                   className="bg-black/60 text-white border border-white/10 rounded px-2 py-1 outline-none focus:border-[#00f0ff]/50 font-bold"
                 >
                   <option value="2000">Fast (2s)</option>
                   <option value="5000">Default (5s)</option>
                   <option value="15000">Slow (15s)</option>
                 </select>
             </div>
          </div>

          {jobsError ? (
            <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-500 text-xs font-mono leading-relaxed">
               ⚠️ {jobsError}
            </div>
          ) : (
            <div className="border border-white/10 rounded-xl overflow-hidden max-h-[300px] overflow-y-auto">
              <table className="w-full border-collapse font-mono text-[10px] text-left">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 uppercase tracking-wider text-gray-500 text-[8px] font-black">
                    <th className="p-3">Job ID</th>
                    <th className="p-3">Type</th>
                    <th className="p-3 flex items-center gap-1">Status</th>
                    <th className="p-3">Result / Payload</th>
                    <th className="p-3">Triggered At</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {jobs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center p-8 text-gray-600 block italic leading-relaxed">
                        No background tasks archived or scheduled in current cluster logs. 
                        Trigger some actions (Register, Reset password, Profile updates, or Data Cleanups) to list entries.
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-3 text-[#00f0ff] font-bold">{job.id}</td>
                        <td className="p-3 uppercase">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                            job.type === 'welcome_email' ? 'bg-indigo-500/20 text-indigo-400' :
                            job.type === 'data_cleanup' ? 'bg-amber-500/20 text-amber-400' :
                            job.type === 'password_reset' ? 'bg-rose-500/20 text-rose-400' :
                            'bg-purple-500/20 text-purple-400'
                          }`}>
                            {job.type}
                          </span>
                        </td>
                        <td className="p-3 uppercase font-black text-[9px]">
                          <span className={`${
                            job.status === 'completed' ? 'text-emerald-400' :
                            job.status === 'failed' ? 'text-rose-500 font-extrabold' :
                            job.status === 'active' ? 'text-amber-400 animate-pulse' :
                            'text-gray-400'
                          }`}>
                            {job.status === 'completed' && '● COMPLETED'}
                            {job.status === 'failed' && '● FAILED'}
                            {job.status === 'active' && '● EXECUTING'}
                            {job.status === 'queued' && '● QUEUED'}
                          </span>
                        </td>
                        <td className="p-3 max-w-xs truncate text-[9px] text-gray-400">
                          {job.status === 'completed' && job.result ? JSON.stringify(job.result) : (job.error || JSON.stringify(job.payload))}
                        </td>
                        <td className="p-3 text-gray-600 font-bold">{new Date(job.createdAt).toLocaleTimeString()}</td>
                        <td className="p-3 text-right">
                          {job.status === 'failed' && (
                            <button 
                              onClick={() => retryJob(job.id)}
                              className="text-xs text-[#00f0ff] hover:underline bg-[#00f0ff]/10 hover:bg-[#00f0ff] hover:text-black px-2 py-0.5 rounded border border-[#00f0ff]/20 transition-all uppercase tracking-widest text-[8px] font-black"
                            >
                              Retry
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

