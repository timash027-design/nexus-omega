import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Terminal, 
  Play, 
  CheckCircle2, 
  AlertTriangle, 
  Cpu, 
  HelpCircle, 
  Layers, 
  Key, 
  Lock, 
  Globe, 
  Code, 
  Copy, 
  ExternalLink,
  BookOpen,
  Send,
  Loader2,
  RefreshCw,
  Server
} from "lucide-react";

interface Endpoint {
  id: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  authRequired: boolean;
  defaultHeaders: Record<string, string>;
  defaultBody?: any;
}

const ENDPOINTS: Endpoint[] = [
  {
    id: "auth-register",
    method: "POST",
    path: "/api/v1/auth/register",
    description: "Register a new user identity profile with email verification workflow.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" },
    defaultBody: {
      name: "COMMANDER_NEXUS",
      email: "commander@nexus.network",
      password: "AccessCipherPass999"
    }
  },
  {
    id: "auth-login",
    method: "POST",
    path: "/api/v1/auth/login",
    description: "Submit email coordinates and password cipher to generate a session JWT.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" },
    defaultBody: {
      email: "commander@nexus.network",
      password: "AccessCipherPass999"
    }
  },
  {
    id: "auth-forgot-pass",
    method: "POST",
    path: "/api/v1/auth/forgot-password",
    description: "Initiate password restoration protocol and queue simulation communications.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" },
    defaultBody: {
      email: "commander@nexus.network"
    }
  },
  {
    id: "auth-reset-pass",
    method: "POST",
    path: "/api/v1/auth/reset-password",
    description: "Apply recovery verification token to secure new password rotation.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" },
    defaultBody: {
      token: "provide_simulated_token_from_forgot_password_step",
      newPassword: "UpdatedAccessCipherPass777"
    }
  },
  {
    id: "auth-profile",
    method: "GET",
    path: "/api/v1/auth/profile",
    description: "Verify session and retrieve operator identity parameters.",
    authRequired: true,
    defaultHeaders: { "Content-Type": "application/json", "Authorization": "Bearer JWT_SESSION_TOKEN_HERE" }
  },
  {
    id: "auth-profile-update",
    method: "PUT",
    path: "/api/v1/auth/profile",
    description: "Modify user's non-immutable database identity metrics.",
    authRequired: true,
    defaultHeaders: { "Content-Type": "application/json", "Authorization": "Bearer JWT_SESSION_TOKEN_HERE" },
    defaultBody: {
      displayName: "GENERAL_AETERNUM",
      profileInfo: {
        sector: "US-EAST-1",
        clearanceLevel: "L5"
      }
    }
  },
  {
    id: "jobs-list",
    method: "GET",
    path: "/api/v1/jobs",
    description: "List parallel workers queues and completed task execution logs.",
    authRequired: true,
    defaultHeaders: { "Content-Type": "application/json", "Authorization": "Bearer JWT_SESSION_TOKEN_HERE" }
  },
  {
    id: "seacm-state",
    method: "GET",
    path: "/api/seacm/state",
    description: "Retrieve SEACM multi-cloud mesh state matrix.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" }
  },
  {
    id: "seacm-shock",
    method: "POST",
    path: "/api/seacm/shock",
    description: "Inject a regional chaos surge and observer autonomic recovery.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" },
    defaultBody: {
      clusterId: "aws-ca-central-1",
      shockType: "load"
    }
  },
  {
    id: "seacm-reset",
    method: "POST",
    path: "/api/seacm/reset",
    description: "Reset multi-cloud routing map back to baseline.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" }
  },
  {
    id: "seacm-history",
    method: "GET",
    path: "/api/seacm/history",
    description: "Fetch dynamic recovery ledger logged on Google Cloud Firestore.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" }
  },
  {
    id: "health-check",
    method: "GET",
    path: "/api/health",
    description: "Acquire global server sector node status.",
    authRequired: false,
    defaultHeaders: { "Content-Type": "application/json" }
  }
];

export default function APIExplorerView() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<Endpoint>(ENDPOINTS[0]);
  const [headers, setHeaders] = useState<string>("");
  const [requestBody, setRequestBody] = useState<string>("");
  const [jwtToken, setJwtToken] = useState<string>("");
  
  // Execution states
  const [executing, setExecuting] = useState(false);
  const [statusCode, setStatusCode] = useState<number | null>(null);
  const [duration, setDuration] = useState<number | null>(null);
  const [responseHeaders, setResponseHeaders] = useState<Record<string, string>>({});
  const [responseBody, setResponseBody] = useState<string>("");
  const [copyAck, setCopyAck] = useState<string | null>(null);

  // Sync token to UI headers when selection changes or token updates
  useEffect(() => {
    let baseHeaders = { ...selectedEndpoint.defaultHeaders };
    if (selectedEndpoint.authRequired && jwtToken) {
      baseHeaders["Authorization"] = `Bearer ${jwtToken}`;
    }
    setHeaders(JSON.stringify(baseHeaders, null, 2));
    
    if (selectedEndpoint.defaultBody) {
      setRequestBody(JSON.stringify(selectedEndpoint.defaultBody, null, 2));
    } else {
      setRequestBody("");
    }
  }, [selectedEndpoint, jwtToken]);

  // Read saved JWT from localStorage on load
  useEffect(() => {
    try {
        if (typeof window !== 'undefined' && window.localStorage) {
            const savedToken = window.localStorage.getItem("NEX_JWT_TOKEN");
            if (savedToken) {
              setJwtToken(savedToken);
            }
        }
    } catch(e) {}
  }, []);

  const handleSelectEndpoint = (endpoint: Endpoint) => {
    setSelectedEndpoint(endpoint);
  };

  const executeRequest = async () => {
    setExecuting(true);
    setStatusCode(null);
    setDuration(null);
    setResponseBody("");
    setResponseHeaders({});

    const startTime = performance.now();
    try {
      let parsedHeaders: Record<string, string> = {};
      try {
        parsedHeaders = JSON.parse(headers);
      } catch (err) {
        throw new Error("Invalid Request Headers format. Must be a valid JSON object.");
      }

      let fetchOpts: RequestInit = {
        method: selectedEndpoint.method,
        headers: parsedHeaders
      };

      if (selectedEndpoint.method !== "GET" && requestBody) {
        try {
          fetchOpts.body = JSON.stringify(JSON.parse(requestBody));
        } catch (err) {
          throw new Error("Invalid Request Body format. Must be a valid JSON payload.");
        }
      }

      const res = await fetch(selectedEndpoint.path, fetchOpts);
      const endTime = performance.now();
      
      setStatusCode(res.status);
      setDuration(Math.round(endTime - startTime));

      // Capture response headers
      const resHeaders: Record<string, string> = {};
      res.headers.forEach((val, key) => {
        resHeaders[key] = val;
      });
      setResponseHeaders(resHeaders);

      // Extract JSON content
      const text = await res.text();
      try {
        const json = JSON.parse(text);
        setResponseBody(JSON.stringify(json, null, 2));
        
        // Auto-capture token if logging in
        if (selectedEndpoint.id === "auth-login" && json.success && json.token) {
          try {
            if (typeof window !== 'undefined' && window.localStorage) {
              window.localStorage.setItem("NEX_JWT_TOKEN", json.token);
            }
          } catch(e) {}
          setJwtToken(json.token);
        }
      } catch (e) {
        setResponseBody(text || "(No response content returned)");
      }
    } catch (err: any) {
      const endTime = performance.now();
      setStatusCode(500);
      setDuration(Math.round(endTime - startTime));
      setResponseBody(JSON.stringify({ 
        error: "SANDBOX_CLIENT_REQUEST_EXCEPTION", 
        message: err.message 
      }, null, 2));
    } finally {
      setExecuting(false);
    }
  };

  const handleCopyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopyAck(type);
    setTimeout(() => setCopyAck(null), 2000);
  };

  const getStatusClass = (status: number) => {
    if (status >= 200 && status < 300) return "text-emerald-400 border-emerald-500/20 bg-emerald-500/10";
    if (status >= 300 && status < 400) return "text-sky-400 border-sky-500/20 bg-sky-500/10";
    if (status >= 400 && status < 500) return "text-yellow-400 border-yellow-500/20 bg-yellow-500/10";
    return "text-red-400 border-red-500/20 bg-red-500/10 animate-pulse";
  };

  return (
    <div className="flex-1 flex flex-col gap-6 overflow-y-auto p-6 custom-scrollbar relative bg-black/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.02)_0%,transparent_60%)] pointer-events-none" />

      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]"></span>
            </span>
            <span className="text-[10px] font-mono text-[#00f0ff] font-extrabold uppercase tracking-widest">Protocol Sandbox Engine Ready</span>
          </div>
          <h1 className="text-[20px] font-black tracking-tight text-white uppercase">
            RESTful API MATRIX <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-purple-400 font-extrabold">EXPLORER</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-semibold tracking-wider max-w-xl">
            Synchronized OpenAPI standard command core. Test custom JWT authentication, parallel workers, and Firestore persistency directly from our sandbox interface.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-white/[0.02] border border-white/5 px-4 py-2 rounded-xl flex items-center gap-3">
            <Key size={13} className="text-[#00f0ff]" />
            <div className="flex flex-col">
              <span className="text-[7px] text-gray-600 font-bold uppercase tracking-widest">Active JWT Session</span>
              <input 
                type="text" 
                value={jwtToken} 
                onChange={(e) => {
                  setJwtToken(e.target.value);
                  try {
                    if (typeof window !== 'undefined' && window.localStorage) {
                        window.localStorage.setItem("NEX_JWT_TOKEN", e.target.value);
                    }
                  } catch(err) {}
                }}
                placeholder="No token (Submit Register/Login)"
                className="bg-transparent border-none outline-none font-mono text-[9px] text-purple-400 font-black tracking-tighter w-36 truncate placeholder:text-gray-700" 
              />
            </div>
            {jwtToken && (
              <button
                onClick={() => {
                  setJwtToken("");
                  try {
                    if (typeof window !== 'undefined' && window.localStorage) {
                        window.localStorage.removeItem("NEX_JWT_TOKEN");
                    }
                  } catch(err) {}
                }}
                className="text-[10px] font-mono text-red-500 font-bold px-1.5 py-0.5 rounded hover:bg-red-500 hover:text-white transition-all cursor-pointer border border-red-500/15"
              >
                VETO
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* Left Side: Endpoint Directory Nav */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 space-y-4">
            <h3 className="text-[10px] font-black tracking-[0.25em] text-white uppercase flex items-center gap-2 border-b border-white/5 pb-3">
              <Layers size={13} className="text-[#00f0ff]" />
              API Endpoint Registry L7
            </h3>

            <div className="space-y-1.5 max-h-[500px] overflow-y-auto custom-scrollbar pr-1">
              {ENDPOINTS.map((endpoint) => {
                const isSelected = selectedEndpoint.id === endpoint.id;
                let methodColor = "text-[#00f0ff]";
                let methodBg = "bg-[#00f0ff]/10";
                if (endpoint.method === "GET") {
                  methodColor = "text-emerald-400";
                  methodBg = "bg-emerald-500/10 border-emerald-500/20";
                } else if (endpoint.method === "PUT") {
                  methodColor = "text-yellow-500";
                  methodBg = "bg-yellow-500/10 border-yellow-500/20";
                }

                return (
                  <button
                    key={endpoint.id}
                    onClick={() => handleSelectEndpoint(endpoint)}
                    className={`w-full p-3 rounded-xl border flex flex-col gap-1 text-left transition-all cursor-pointer group hover:bg-white/[0.02]
                      ${isSelected 
                        ? "bg-gradient-to-r from-[#00f0ff]/5 to-purple-500/5 border-[#00f0ff]/40 shadow-[0_0_15px_rgba(0,240,255,0.05)]" 
                        : "bg-transparent border-white/5"
                      }
                    `}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`text-[8px] font-mono font-black border px-1.5 py-0.5 rounded tracking-tighter ${methodColor} ${methodBg}`}>
                        {endpoint.method}
                      </span>
                      <span className="text-[10px] font-mono text-white font-extrabold truncate group-hover:text-[#00f0ff] transition-all">
                        {endpoint.path}
                      </span>
                      {endpoint.authRequired && (
                        <span className="text-[6.5px] font-mono bg-purple-500/15 text-purple-400 px-1 py-0.5 border border-purple-500/20 rounded font-black tracking-widest text-[8px] scale-90 grow-0 ml-auto uppercase">JWT</span>
                      )}
                    </div>
                    <p className="text-[9px] text-gray-500 font-semibold leading-tight line-clamp-1">
                      {endpoint.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Informational Guide */}
          <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 space-y-3.5">
            <h3 className="text-[10px] font-black tracking-[0.25em] text-purple-400 uppercase flex items-center gap-2">
              <Lock size={12} />
              Identity Clearance Blueprint
            </h3>
            <p className="text-[9.5px] text-gray-500 font-semibold leading-relaxed">
              Our REST core uses high-salt <span className="text-white font-bold font-mono">bcrypt</span> passwords on the Firebase side, complemented with dynamic <span className="text-purple-400 font-bold font-mono">JSON Web Tokens (JWT)</span> on the microservices architecture.
            </p>
            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-1 h-3 bg-[#00f0ff] rounded" />
                <span className="text-[8px] text-[#00f0ff] font-mono font-black uppercase">Standard Authorization Flow:</span>
              </div>
              <p className="text-[9px] text-gray-400 font-medium font-mono leading-normal">
                1. Register user with credentials<br/>
                2. Supply verified credentials to obtain JWT<br/>
                3. Place JWT in header as <code className="text-purple-400 font-bold">Bearer &lt;token&gt;</code> to access protected segments.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Header parameters + Payload body input + Exec response */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Endpoint Specification + Live Form Parameters */}
          <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 space-y-4">
            
            {/* Spec Details banner */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-3 border-b border-white/5">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-[9px] font-mono font-black border px-2 py-0.5 rounded-md ${selectedEndpoint.method === "GET" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : selectedEndpoint.method === "POST" ? "bg-[#00f0ff]/10 text-[#00f0ff] border-[#00f0ff]/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"}`}>
                    {selectedEndpoint.method}
                  </span>
                  <span className="text-[14px] font-mono text-white font-black">{selectedEndpoint.path}</span>
                </div>
                <p className="text-[10px] text-gray-400 font-medium italic">"{selectedEndpoint.description}"</p>
              </div>

              <button
                onClick={executeRequest}
                disabled={executing}
                className="px-5 py-2.5 bg-[#00f0ff] hover:brightness-110 active:scale-95 text-black font-black text-xs tracking-widest uppercase rounded-xl transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)] flex items-center gap-2 cursor-pointer disabled:opacity-50 shrink-0 self-end"
              >
                {executing ? <Loader2 className="animate-spin" size={13} /> : <Play size={12} />}
                EXECUTE INVOCATION
              </button>
            </div>

            {/* Inputs Panel: Headers & Body */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Request Headers JSON textarea */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[8px] font-black uppercase text-gray-500 tracking-wider">
                  <span>HTTP Request Headers</span>
                  <button 
                    onClick={() => handleCopyToClipboard(headers, "headers")}
                    className="text-gray-500 hover:text-white font-mono flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <Copy size={9} /> {copyAck === "headers" ? "Copied" : "Copy"}
                  </button>
                </div>
                <div className="h-44 bg-black/60 rounded-xl border border-white/5 p-4 font-mono">
                  <textarea
                    value={headers}
                    onChange={(e) => setHeaders(e.target.value)}
                    className="w-full h-full bg-transparent border-none text-[10.5px] outline-none resize-none font-medium leading-relaxed font-mono text-[#00f0ff] scroll-smooth custom-scrollbar"
                    spellCheck={false}
                  />
                </div>
              </div>

              {/* Request Body JSON textarea (disabled on GET) */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[8px] font-black uppercase text-gray-500 tracking-wider">
                  <span>HTTP Request Body JSON</span>
                  {selectedEndpoint.method !== "GET" && (
                    <button 
                      onClick={() => handleCopyToClipboard(requestBody, "body")}
                      className="text-gray-500 hover:text-white font-mono flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <Copy size={9} /> {copyAck === "body" ? "Copied" : "Copy"}
                    </button>
                  )}
                </div>
                <div className={`h-44 rounded-xl border p-4 font-mono ${selectedEndpoint.method === "GET" ? "bg-black/20 border-white/5 opacity-40 cursor-not-allowed select-none" : "bg-black/60 border-white/5"}`}>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    disabled={selectedEndpoint.method === "GET"}
                    className="w-full h-full bg-transparent border-none text-[10.5px] outline-none resize-none font-medium leading-relaxed font-mono text-purple-300 disabled:text-gray-600 disabled:cursor-not-allowed scroll-smooth custom-scrollbar"
                    placeholder={selectedEndpoint.method === "GET" ? "GET requests route with URL query params only." : "Enter request payload..."}
                    spellCheck={false}
                  />
                </div>
              </div>

            </div>
          </div>

          {/* Core Response Terminal Block */}
          <div className="panel-container rounded-2xl bg-black/40 border border-white/5 overflow-hidden flex flex-col flex-1 min-h-[350px]">
            <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-black/20 shrink-0">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-[#00f0ff]" />
                <span className="text-[10px] font-black uppercase tracking-wider font-mono text-white">Live Core HTTP Sandbox Response</span>
              </div>

              <div className="flex items-center gap-3">
                {statusCode !== null && (
                  <span className={`text-[9px] font-mono font-black border px-2.5 py-0.5 rounded uppercase tracking-wider ${getStatusClass(statusCode)}`}>
                    Status: {statusCode}
                  </span>
                )}
                {duration !== null && (
                  <span className="text-[9px] font-mono text-purple-400 font-black border border-purple-500/20 bg-purple-500/5 px-2.5 py-0.5 rounded">
                    Time: {duration} ms
                  </span>
                )}
                {responseBody && (
                  <button 
                    onClick={() => handleCopyToClipboard(responseBody, "res")}
                    className="text-[9px] font-mono text-gray-500 hover:text-white border border-white/5 px-2.5 py-0.5 rounded hover:bg-white/5 cursor-pointer font-extrabold uppercase"
                  >
                    {copyAck === "res" ? "Copied" : "Copy Payload"}
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 bg-black/80 p-5 font-mono text-[10.5px] overflow-y-auto custom-scrollbar">
              {executing ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[220px] gap-3 text-purple-400 animate-pulse">
                  <RefreshCw className="animate-spin text-[#00f0ff]" size={20} />
                  <span className="text-[9px] font-black uppercase tracking-[0.2em]">Resolving Node Handshake...</span>
                </div>
              ) : responseBody ? (
                <pre className="text-emerald-400 leading-relaxed font-mono whitespace-pre-wrap word-break">
                  {responseBody}
                </pre>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[220px] text-gray-600 gap-2 font-bold select-none text-center">
                  <Server size={22} className="opacity-30" />
                  <p className="text-[10px] font-mono uppercase tracking-widest leading-normal">
                    REST API stream is dormant. Choose an endpoint above<br/>and execute invocation.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER API BLUEPRINTS AND PRINCIPLES */}
      <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 space-y-4">
        <h3 className="text-[11px] font-black tracking-[0.25em] text-white uppercase border-b border-white/5 pb-3">
          📚 NEXUS RESTFUL API ARCHITECTURAL PRINCIPLES & VERSIONING
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <span className="text-[9px] text-[#00f0ff] font-serif font-black tracking-wider uppercase">RESTful Design & Compliance</span>
            <p className="text-[9.5px] text-gray-500 font-semibold leading-relaxed">
              Standard REST paradigms are fully enforced. Entities are resource-centric with logical URI routing directories, proper HTTP Method allocation (GET, POST, PUT, DELETE), and strict standard response schemas formatting JSON documents.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9px] text-purple-400 font-serif font-black tracking-wider uppercase">Protocol Versioning</span>
            <p className="text-[9.5px] text-gray-500 font-semibold leading-relaxed">
              API routes are protected through explicit system versioning namespaces (e.g. <code className="text-white">/api/v1/*</code>). This builds bulletproof stability across evolutionary upgrades without disrupting existing external legacy clients.
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9px] text-yellow-400 font-serif font-black tracking-wider uppercase">Secure Transaction Integrity</span>
            <p className="text-[9.5px] text-gray-500 font-semibold leading-relaxed">
              The Firestore transaction engine integrates direct client and server protections. Failures throw structured, diagnostic-ready <code className="text-white">FirestoreErrorInfo</code> payloads containing cryptographic hashes and validation constraints.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
