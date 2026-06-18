export const api = {
  getSystemStatus: async () => {
    const res = await fetch("/api/system/status");
    return res.json();
  },
  getSessions: async (userId: string) => {
    const res = await fetch(`/api/sessions?userId=${userId}`);
    return res.json();
  },
  createSession: async (title?: string, agent_id?: string, userId?: string) => {
    const res = await fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, agent_id, userId }),
    });
    return res.json();
  },
  getMessages: async (sessionId: string) => {
    const res = await fetch(`/api/sessions/${sessionId}/messages`);
    return res.json();
  },
  addMessage: async (sessionId: string, role: "user" | "assistant", content: string) => {
    const res = await fetch(`/api/sessions/${sessionId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, content }),
    });
    return res.json();
  },
  getLogs: async () => {
    const res = await fetch("/api/system/logs");
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return res.json();
  },
  logAction: async (message: string, level: string = "INFO") => {
    const res = await fetch("/api/system/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, level }),
    });
    return res.json();
  },
  evolveSystem: async (title: string, component: string, impact_pct: number, catalog_id?: string) => {
    const res = await fetch("/api/system/evolve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, component, impact_pct, catalog_id }),
    });
    return res.json();
  },
  accelerateSystem: async (factor: number) => {
    const res = await fetch("/api/system/accelerate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ factor }),
    });
    return res.json();
  },
  optimizeSystem: async () => {
    const res = await fetch("/api/system/optimize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    return res.json();
  },
  executeNXL: async (block: string, intent?: string) => {
    const res = await fetch("/api/nxl/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ block, intent }),
    });
    return res.json();
  },
  compileNXL: async (block: string) => {
    const res = await fetch("/api/nxl/compile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ block }),
    });
    return res.json();
  },
  executeNCRE: async (nxir_id: string, intent: string, agent_id?: string) => {
    const res = await fetch("/api/ncre/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nxir_id, intent, agent_id }),
    });
    return res.json();
  },
  discoverTool: async (name: string, description: string, impact: string) => {
    const res = await fetch("/api/discover_tool", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, impact }),
    });
    return res.json();
  },
  installTool: async (toolId?: string, toolName?: string) => {
    const res = await fetch("/api/install_tool", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toolId, toolName }),
    });
    return res.json();
  },
  healthCheck: async () => {
    const res = await fetch("/api/health");
    return res.json();
  },
  stabilizeInfrastructure: async (sector: string) => {
    const res = await fetch("/api/system/infrastructure/stabilize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sector })
    });
    return res.json();
  },
  getRiskAnalysis: async () => {
    const res = await fetch("/api/system/infrastructure/risk-analysis");
    return res.json();
  },
  // Users CRUD
  getUsers: async () => {
    const res = await fetch("/api/users");
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  createUser: async (userPayload: any) => {
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userPayload)
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  updateUser: async (uid: string, userPayload: any) => {
    const res = await fetch(`/api/users/${uid}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userPayload)
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  deleteUser: async (uid: string) => {
    const res = await fetch(`/api/users/${uid}`, {
      method: "DELETE"
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  // Infrastructure Sectors CRUD
  getInfrastructure: async () => {
    const res = await fetch("/api/infrastructure");
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  createInfrastructure: async (sectorPayload: any) => {
    const res = await fetch("/api/infrastructure", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sectorPayload)
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  updateInfrastructure: async (sectorId: string, sectorPayload: any) => {
    const res = await fetch(`/api/infrastructure/${sectorId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sectorPayload)
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  deleteInfrastructure: async (sectorId: string) => {
    const res = await fetch(`/api/infrastructure/${sectorId}`, {
      method: "DELETE"
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  simulateChaos: async () => {
    const res = await fetch("/api/system/simulate-chaos", {
      method: "POST"
    });
    return res.json();
  },
  engageRegenerativeLoop: async (active: boolean) => {
    const res = await fetch("/api/system/regenerative-loop/engage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active })
    });
    if (!res.ok) throw new Error("Fault engaging regenerative loop");
    return res.json();
  },
  pulseRegenerativeLoop: async () => {
    const res = await fetch("/api/system/regenerative-loop/pulse", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Fault pulsing regenerative loop");
    return res.json();
  },
  emergencyBypass: async () => {
    const res = await fetch("/api/system/override/bypass", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Fault initiating bypass");
    return res.json();
  },
  closeShunt: async () => {
    const res = await fetch("/api/system/override/close-shunt", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Fault closing unbalancing voltage shunt");
    return res.json();
  },
  realignLobe: async () => {
    const res = await fetch("/api/system/override/realign-lobe", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Fault realigning cognitive bindings");
    return res.json();
  },
  disperseResidue: async () => {
    const res = await fetch("/api/system/override/disperse-residue", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Fault dispersing magnetic residue");
    return res.json();
  },
  generateAI: async (prompt: string, model: string = "gemini-3.5-flash") => {
    const res = await fetch("/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        model
      })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  generateConsensus: async (prompt: string) => {
    const res = await fetch("/api/v1/consensus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  searchGrounding: async (query: string, mode: string = "DEEP_COGNITIVE") => {
    const res = await fetch("/api/ai/search-grounding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query, mode })
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${res.status}`);
    }
    return res.json();
  },
  calculateDispersion: async (energy_density: number, stability_offset: number) => {
    const res = await fetch("/api/autopilot/calculate-dispersion", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ energy_density, stability_offset })
    });
    if (!res.ok) throw new Error("Dispersion calculation failed");
    return res.json();
  },
  deployAutopilot: async () => {
    const res = await fetch("/api/autopilot/deploy", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Autopilot deployment failed");
    return res.json();
  },
  getPersistentLogs: async () => {
    const res = await fetch("/api/system/persistent-logs");
    if (!res.ok) throw new Error("Failed to fetch persistent log file");
    return res.json();
  },
  clearPersistentLogs: async () => {
    const res = await fetch("/api/system/persistent-logs/clear", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Failed to clear persistent logs");
    return res.json();
  },
  runTests: async () => {
    const res = await fetch("/api/system/run-tests", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Test execution failed");
    return res.json();
  },
  getWeather: async (lat?: number, lon?: number) => {
    const query = lat && lon ? `?lat=${lat}&lon=${lon}` : "";
    const res = await fetch(`/api/weather${query}`);
    if (!res.ok) throw new Error("Failed to fetch weather");
    return res.json();
  },
  getIncidentBrief: async () => {
    const res = await fetch("/api/system/incident-brief");
    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`HTTP error ${res.status}: ${text.slice(0, 50)}`);
    }
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text().catch(() => "");
        throw new Error(`Invalid JSON response: ${text.slice(0, 50)}`);
    }
    const data = await res.json();
    return data;
  },
  // AREE API
  getAREEStatus: async () => {
    const res = await fetch("/api/aree/status");
    if (!res.ok) throw new Error("Failed to fetch AREE status");
    return res.json();
  },
  createAREETask: async (query: string) => {
    const res = await fetch("/api/aree/task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    if (!res.ok) throw new Error("Failed to create AREE task");
    return res.json();
  },
  getSEACMMeshState: async () => {
    const res = await fetch("/api/seacm/state");
    if (!res.ok) throw new Error("Failed to fetch SEACM mesh state");
    return res.json();
  },
  injectSEACMShock: async (clusterId: string, shockType: string) => {
    const res = await fetch("/api/seacm/shock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clusterId, shockType })
    });
    if (!res.ok) throw new Error("Failed to inject SEACM shock wave");
    return res.json();
  },
  resetSEACMMesh: async () => {
    const res = await fetch("/api/seacm/reset", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Failed to reset SEACM mesh");
    return res.json();
  },
  getSEACMLearningHistory: async () => {
    const res = await fetch("/api/seacm/history");
    if (!res.ok) throw new Error("Failed to retrieve SEACM learning ledger");
    return res.json();
  },
  
  // Memory OS API Endpoints
  getMemories: async (query?: string, category?: string, tag?: string) => {
    const params = new URLSearchParams();
    if (query) params.append("query", query);
    if (category) params.append("category", category);
    if (tag) params.append("tag", tag);
    const res = await fetch(`/api/v1/memory/search?${params.toString()}`);
    if (!res.ok) throw new Error("Failed to search Memory OS");
    return res.json();
  },
  storeMemory: async (payload: { title: string; category: string; content: string; importance?: number; tags?: string[]; userId?: string }) => {
    const res = await fetch("/api/v1/memory/store", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to index memory item");
    return res.json();
  },
  promoteMemory: async (id: string) => {
    const res = await fetch("/api/v1/memory/promote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    if (!res.ok) throw new Error("Failed to promote memory");
    return res.json();
  },
  archiveMemory: async (id: string) => {
    const res = await fetch("/api/v1/memory/archive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    if (!res.ok) throw new Error("Failed to archive memory");
    return res.json();
  },
  forgetMemory: async (id: string, isPermanent: boolean = false) => {
    const res = await fetch("/api/v1/memory/forget", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, isPermanent })
    });
    if (!res.ok) throw new Error("Failed to forget memory");
    return res.json();
  },
  getMemoryContext: async (userId?: string) => {
    const params = userId ? `?userId=${userId}` : "";
    const res = await fetch(`/api/v1/memory/context${params}`);
    if (!res.ok) throw new Error("Failed to get dynamic memory context");
    return res.json();
  },

  // Knowledge Graph API Endpoints
  syncGraphEntity: async (payload: { id: string; name: string; type: string; properties?: Record<string, any> }) => {
    const res = await fetch("/api/v1/graph/entity", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to sync graph entity");
    return res.json();
  },
  syncGraphRelationship: async (payload: { fromId: string; toId: string; type: string; weight?: number; properties?: Record<string, any> }) => {
    const res = await fetch("/api/v1/graph/relationship", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to log relationship edge");
    return res.json();
  },
  getGraphEntity: async (id: string) => {
    const res = await fetch(`/api/v1/graph/entity/${id}`);
    if (!res.ok) throw new Error("Failed to fetch graph node");
    return res.json();
  },
  getGraphPath: async (startId: string, endId: string, maxDepth: number = 3) => {
    const res = await fetch(`/api/v1/graph/path?startId=${startId}&endId=${endId}&maxDepth=${maxDepth}`);
    if (!res.ok) throw new Error("Failed graph traversal pathing");
    return res.json();
  },
  getGraphImpact: async (entityId: string) => {
    const res = await fetch(`/api/v1/graph/impact?entityId=${entityId}`);
    if (!res.ok) throw new Error("Failed downstream cascade risk analysis");
    return res.json();
  },
  getGraphContext: async (seedIds?: string) => {
    const params = seedIds ? `?seedIds=${seedIds}` : "";
    const res = await fetch(`/api/v1/graph/context${params}`);
    if (!res.ok) throw new Error("Failed graph retrieval context expansion");
    return res.json();
  },

  // Agent Coordination Fabric API Endpoints
  submitCoordinationTask: async (payload: { title: string; instructions: string; priority?: string }) => {
    const res = await fetch("/api/v1/coordination/task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed to queue coordination task");
    return res.json();
  },
  getCoordinationTasks: async (status?: string) => {
    const query = status ? `?status=${status}` : "";
    const res = await fetch(`/api/v1/coordination/tasks${query}`);
    if (!res.ok) throw new Error("Failed to retrieve coordination tasks list");
    return res.json();
  },
  registerAgent: async (payload: { id: string; name: string; role?: string; capabilities?: string[]; latencyMs?: number; successRate?: number; costRate?: number; status?: string }) => {
    const res = await fetch("/api/v1/coordination/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Failed agent registry checkin");
    return res.json();
  },
  getCoordinationAgents: async () => {
    const res = await fetch("/api/v1/coordination/agents");
    if (!res.ok) throw new Error("Failed to retrieve registered agent matrix");
    return res.json();
  },
  executeCoordinationTask: async (taskId: string, agentId?: string) => {
    const res = await fetch("/api/v1/coordination/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId, agentId })
    });
    if (!res.ok) throw new Error("Failed target task dispatch execution");
    return res.json();
  },
  getCoordinationTelemetry: async () => {
    const res = await fetch("/api/v1/coordination/telemetry");
    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`HTTP error ${res.status}: ${text.slice(0, 50)}`);
    }
    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text().catch(() => "");
        throw new Error(`Invalid JSON response: ${text.slice(0, 50)}`);
    }
    return res.json();
  },
  createSystemBackup: async () => {
    const res = await fetch("/api/v1/devops/backup", {
      method: "POST"
    });
    if (!res.ok) throw new Error("Failed to generate system backup");
    return res.json();
  },
  getSystemBackupStatus: async () => {
    const res = await fetch("/api/v1/devops/backup");
    if (!res.ok) throw new Error("Failed to check system backup status");
    return res.json();
  },
};
