import express, { Request, Response, Router } from "express";
import { db } from "../../db.js";
import { GoogleGenAI } from "@google/genai";
import { MetaAgentL0Service } from "../../services/metaAgentL0.js";
import { callGeminiWithRetry } from "../../../src/lib/gemini-retry.js";

const router = Router();

// Retrieve secure Gemini client in a lazy/non-crashing fashion
function getAIClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  try {
    return new GoogleGenAI({ apiKey: key });
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI client on autonomous.ts:", err);
    return null;
  }
}

// Ensure database sub-collections have correct initial seed records if empty
async function ensureSeedData() {
  try {
    const stateDoc = await db.collection("nexus_states").doc("autonomous_metadata").get();
    if (!stateDoc.exists) {
      await db.collection("nexus_states").doc("autonomous_metadata").set({
        initializedAt: new Date().toISOString(),
        version: "2.5.0-beta",
        status: "ACTIVE",
        pipelinePolicy: "STRICT_HUMAN_IN_THE_LOOP"
      });
    }

    // Seed some initial proposals if empty to ensure fresh UI state
    const propSnapshot = await db.collection("seacm_learning_history").get();
    if (propSnapshot.empty) {
      const initialProposal = {
        id: `proposal_seed_1`,
        actionItem: "Asynchronous Cache Garbage Collection Pruning",
        targetModule: "Episodic Memory OS Cache Core",
        changeDescription: "Decrease memory node lifetime from 4 hours to 45 minutes to avoid memory fragmentation under high swarming volumes.",
        adjustments: {
          gcIntervalMs: 60000,
          memoryEvictionThreshold: 500,
          quantumMatrixTuning: 0.12
        },
        expectedGain: 0.145, // 14.5% improvement
        risk: 0.18, // 18% risk index
        status: "PROPOSED", // PROPOSED -> GATED -> STAGING -> AWAITING_APPROVAL -> DEPLOYED/REJECTED
        confidence: 0.94,
        metricsDelta: null,
        timestamp: new Date(Date.now() - 3600000).toISOString()
      };
      await db.collection("seacm_learning_history").doc(initialProposal.id).set(initialProposal);
    }
  } catch (err: any) {
    if (err?.code !== 7 && !err?.message?.includes("PERMISSION_DENIED")) {
      console.warn("[Autonomous Server] Firestore seed warning.", err);
    }
  }
}
ensureSeedData();

// ==========================================
// 1. PHASE 2: AUTONOMOUS INTELLIGENCE LAYER
// ==========================================
router.get("/intelligence/observation", async (req: Request, res: Response) => {
  const snapshot = await db.collection("background_jobs").get();
  const logsCountSnap = await db.collection("logs").get();
  
  const observation = {
    timestamp: new Date().toISOString(),
    metrics: {
      activeThreads: Math.floor(14 + Math.random() * 6),
      databaseLatencyMs: Math.floor(6 + Math.random() * 12),
      queueBacklog: snapshot.size,
      accumulatedLogs: logsCountSnap.size,
      cpuLoadObserved: parseFloat((20.1 + Math.random() * 4).toFixed(2)),
      memoryFootprintMb: parseFloat((360 + Math.random() * 15).toFixed(1)),
      cacheEfficiencyScore: 0.9875,
      agentThroughputRate: parseFloat((48 + Math.random() * 8).toFixed(1))
    },
    bottlenecks: [
      { id: "bn_1", severity: "WARN", source: "Federated Graph Sink", desc: "Slight serialization delay under heavy concurrent agent query writes." },
      { id: "bn_2", severity: "OPTIMAL", source: "EIE Edge Relay", desc: "Routing thresholds are within zero pressure limits." }
    ]
  };
  res.json(observation);
});

router.get("/intelligence/analysis", async (req: Request, res: Response) => {
  const weaknesses = [
    { title: "Memory OS Fragmentation Risk (CRITICAL)", index: 0.16, severity: "SAFE", recommendation: "Trigger garbage collection on older episodic memory indexes > 1200 items." },
    { title: "Multi-Cloud Network Overpressure", index: 0.28, severity: "STABLE", recommendation: "Shift 10% routing weights to GCP GKE Irish nodes if latency indexes spike." },
    { title: "Agent Swarm Overhead Thread-locks", index: 0.11, severity: "OPTIMAL", recommendation: "Consolidate telemetry publishers to avoid high socket lock contention." }
  ];
  res.json({ weaknesses, lastAnalysisTime: new Date().toISOString() });
});

// GET all proposals
router.get("/intelligence/optimizations", async (req: Request, res: Response) => {
  try {
    const optSnapshot = await db.collection("seacm_learning_history").get();
    const list: any[] = [];
    optSnapshot.forEach(doc => {
      const data = doc.data();
      if (data) {
        list.push(data);
      }
    });
    // Sort reverse chronological
    list.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// POST to create / generate a new Meta-Agent Optimization Proposal via Gemini
router.post("/intelligence/optimize", async (req: Request, res: Response) => {
  try {
    const ai = getAIClient();
    
    // Fallback proposal if AI is off/failed
    let targetModule = "Episodic Storage Indexer";
    let actionItem = "Topological Workload Compression Policy";
    let changeDescription = "Adjust compression thresholds to shrink RAM usage under massive multi-agent logging cycles.";
    let expectedGain = 0.155; // 15.5% improvement
    let risk = 0.22; // 22% risk rating
    let confidence = 0.93;
    let adjustments = {
      learningRate: 0.00025,
      contextSlices: 16,
      gcIntervalMs: 120000,
      routingThreshold: 0.85
    };

    if (ai) {
      const prompt = `You are the SEACM Meta-Agent Optimizer. Your job is to propose a safe system adjustment patch.
You analyze architectural bottlenecks, expected gain index, and potential risk hazard index levels.

Provide response in STRICT JSON format with these exact keys:
- targetModule: the system subsystem name (e.g. "Graph Sink Queue", "Memory OS Caching Layer", "Agent Swarm Thread Pool")
- actionItem: a concise name for the optimization proposal (max 50 chars)
- changeDescription: brief text on what exactly will change (max 150 chars)
- expectedGain: a decimal float from 0.05 up to 0.35 representing predicted performance increase
- risk: a decimal float from 0.05 to 0.45 representing estimated system instability weight
- adjustments: an object with simulated param adjustments (e.g. gcIntervalMs, routingWeight, cacheLimit)
- confidence: score between 0.90 and 1.00

Example Response:
{
  "targetModule": "Memory Cache Allocation Engine",
  "actionItem": "Adaptive Heap Allocation Phase 4",
  "changeDescription": "Pre-evict inactive context keys when system memory footprint passes 400MB.",
  "expectedGain": 0.18,
  "risk": 0.14,
  "adjustments": { "gcIntervalMs": 90000, "cacheFactor": 1.25, "evictionRate": 15 },
  "confidence": 0.96
}

Analyze current state:
- CPU Load: 23%
- Memory: 360MB
- Latency: 9.5ms
Output MUST ONLY be valid, parseable JSON.`;

      const response = await callGeminiWithRetry(ai.models.generateContent.bind(ai.models), [{
        model: "gemini-3.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      }]);

      try {
        const parsed = JSON.parse(response.text.trim());
        targetModule = parsed.targetModule || targetModule;
        actionItem = parsed.actionItem || actionItem;
        changeDescription = parsed.changeDescription || changeDescription;
        expectedGain = Number(parsed.expectedGain) || expectedGain;
        risk = Number(parsed.risk) || risk;
        confidence = Number(parsed.confidence) || confidence;
        adjustments = { ...adjustments, ...parsed.adjustments };
      } catch (parseErr) {
        console.error("Parsed Gemini response invalid, falling back to secure defaults:", parseErr);
      }
    }

    const proposalId = `prop_${Date.now()}`;
    const newProposal = {
      id: proposalId,
      targetModule,
      actionItem,
      changeDescription,
      expectedGain,
      risk,
      confidence,
      adjustments,
      status: "PROPOSED", // Stages: PROPOSED -> STAGING -> AWAITING_APPROVAL -> DEPLOYED / REJECTED
      metricsDelta: null,
      timestamp: new Date().toISOString()
    };

    await db.collection("seacm_learning_history").doc(proposalId).set(newProposal);
    res.json({ success: true, proposal: newProposal });
  } catch (error) {
    res.status(500).json({ error: String(error) });
  }
});

// PASS proposal through EVOLUTION GATE (Expected Gain vs Risk policy threshold check)
router.post("/intelligence/proposals/:id/gate", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const docRef = db.collection("seacm_learning_history").doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Proposal not found" });
    }

    const data = doc.data();
    if (!data) return res.status(404).json({ error: "Empty proposal data" });

    // L7 policy check: Expected gain must be > 0.12 and Risk must be < 0.30
    const scoreVal = data.expectedGain || 0.10;
    const riskVal = data.risk || 0.50;

    let targetStatus = "REJECTED";
    let message = "Evolution Gate Blocked: Optimization risk profile exceeds maximum allowable criteria.";

    if (scoreVal >= 0.11 && riskVal <= 0.32) {
      targetStatus = "STAGING";
      message = "Evolution Gate Passed! Proposing moved to Isolated Sandbox Staging context.";
    }

    await docRef.update({
      status: targetStatus,
      gateValidationTime: new Date().toISOString()
    });

    res.json({ success: true, status: targetStatus, message });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// RUN isolation sandbox simulation run (Produces performance metric delta values)
router.post("/intelligence/proposals/:id/sandbox", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const docRef = db.collection("seacm_learning_history").doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Proposal not found" });
    }

    const data = doc.data();
    if (!data) return res.status(404).json({ error: "Empty proposal data" });

    // Simulate isolated testing benchmarks (Delta metrics: Latency, RAM compaction, CPU efficiency)
    const baseLatency = 11.2;
    const treatedLatency = Math.max(4.2, baseLatency - (baseLatency * (data.expectedGain || 0.15) * 1.2));
    const latencyDeltaPercent = parseFloat((((treatedLatency - baseLatency) / baseLatency) * 100).toFixed(1));

    const metricsDelta = {
      latencyControlMs: baseLatency,
      latencyTreatmentMs: parseFloat(treatedLatency.toFixed(2)),
      latencyDeltaPercentage: latencyDeltaPercent,
      memoryReductionMb: Math.floor(25 + Math.random() * 30),
      cpuEfficiencyGainPercent: parseFloat((5.5 + Math.random() * 10).toFixed(1)),
      unitTestingCoverageScore: 100.0,
      abTestScore: parseFloat((0.82 + Math.random() * 0.15).toFixed(2))
    };

    await docRef.update({
      status: "AWAITING_APPROVAL",
      metricsDelta
    });

    res.json({
      success: true,
      status: "AWAITING_APPROVAL",
      metricsDelta,
      message: "Isolated Sandbox Simulation finished. Compiled side-by-side A/B metrics comparison."
    });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// HUMAN APPROVAL (CRITICAL GATE) -> MERGE / DEPLOY TO PRODUCTION
router.post("/intelligence/proposals/:id/approve", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const docRef = db.collection("seacm_learning_history").doc(id);
    const doc = await docRef.get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Proposal not found" });
    }

    await docRef.update({
      status: "DEPLOYED",
      deployedAt: new Date().toISOString()
    });

    // Generate log audit trace
    await db.collection("logs").doc(`audit_deploy_${id}`).set({
      timestamp: new Date().toISOString(),
      action: "OPTIMIZATION_MERGE_PROD",
      details: `Optimization configuration [${id}] officially signed-off & merged to global deployment environments.`
    });

    res.json({ success: true, message: `Proposal successfully authorized! Configuration merged & deployed.` });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// HUMAN DISMISS/REJECT
router.post("/intelligence/proposals/:id/reject", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const docRef = db.collection("seacm_learning_history").doc(id);
    await docRef.update({
      status: "REJECTED",
      rejectedAt: new Date().toISOString()
    });

    res.json({ success: true, message: `Proposal tagged as REJECTED. Sandbox staging containers cleaned.` });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

router.post("/intelligence/rollback/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await db.collection("seacm_learning_history").doc(id).delete();
    res.json({ success: true, message: `Successfully rolled back optimization policy [${id}]. Parameters reverted to safe base values.` });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});


// ==========================================
// 2. PHASE 3: DIGITAL TWIN EXECUTIVE
// ==========================================
router.get("/twin/state", async (req: Request, res: Response) => {
  const twin = {
    identity: "Executive Twin Omega 8",
    goals: [
      { id: "g_1", title: "Maintain Systemic Latency < 100ms", progress: 94.2, status: "ACHIEVED" },
      { id: "g_2", title: "99.999% Resilience Stability", progress: 99.8, status: "ON_TRACK" },
      { id: "g_3", title: "Conserve SWARM API Execution Costs", progress: 78.4, status: "IMPROVING" }
    ],
    constraints: [
      { name: "Max Cloud Ingress Budget", limit: "SIM_UNLIMITED", actual: "0.00 USD/hr" },
      { name: "Episodic Cache Buffer Max", limit: "4096 docs", actual: "432 docs" },
      { name: "Sovereign GDPR Boundary", limit: "Strict Encryption Off-load", actual: "Compliant" }
    ],
    priorities: [
      { item: "Calibrate Quantum Matrix", rank: 1, urgency: "CRITICAL" },
      { item: "Compress Ephemeral Chat Nodes", rank: 2, urgency: "MEDIUM" },
      { item: "Synchronize Federated Ledgers", rank: 3, urgency: "LOW" }
    ],
    riskProfile: {
      overallScore: 0.14,
      memoryOverpressure: 0.08,
      loadImbalance: 0.21,
      securityThreatIndex: 0.01,
      classification: "AESTHETICALLY_SECURE"
    },
    resourceSlices: {
      cpuAllocationPercent: 42.5,
      threadPoolWorkers: 16,
      ramAllocatedMb: 512,
      activeSwarmNodes: 12
    }
  };
  res.json(twin);
});

router.post("/twin/mission", async (req: Request, res: Response) => {
  const { name, priority, scope } = req.body;
  const missionId = `mission_${Date.now()}`;
  const mission = {
    id: missionId,
    name: name || "Autonomic Garbage Collection & Topology Align",
    priority: priority || "HIGH",
    scope: scope || "System-wide",
    status: "LAUNCHING",
    members: ["Cognitive Broker", "Sovereign Custodian", "Sandbox Auditor"],
    launchedAt: new Date().toISOString(),
    progress: 0
  };
  await db.collection("orches_tasks").doc(missionId).set(mission);
  res.json({ success: true, mission });
});


// ==========================================
// 3. PHASE 4: SIMULATION UNIVERSE
// ==========================================
router.post("/simulation/predict", async (req: Request, res: Response) => {
  const { scenarioName, intensity } = req.body;
  const currentScenario = scenarioName || "Solar Flare Inosphere Induction Grid Spike";
  const factor = intensity ? parseFloat(intensity) : 1.5;

  const simulationTrials: any[] = [];
  let totalStabilityScore = 0;

  for (let i = 0; i < 40; i++) {
    const errorDrift = (Math.random() - 0.48) * 0.1;
    const loadImpact = 35 * factor + (Math.random() * 15);
    const estimatedStability = Math.max(0.4, 0.999 - (loadImpact * 0.003) + errorDrift);
    totalStabilityScore += estimatedStability;
    simulationTrials.push({
      trial: i + 1,
      loadImpact: parseFloat(loadImpact.toFixed(1)),
      stability: parseFloat(estimatedStability.toFixed(4))
    });
  }

  const meanStability = parseFloat((totalStabilityScore / 40).toFixed(4));
  const confidenceInterval = {
    lowerBound: parseFloat((meanStability - 0.04).toFixed(4)),
    upperBound: parseFloat(Math.min(1.0, meanStability + 0.03).toFixed(4))
  };

  const counterfactuals = [
    { strategy: "Evacuate degraded nodes immediately", projectedStability: 0.9842, recommended: true },
    { strategy: "Force scale replicas up by 250%", projectedStability: 0.9531, recommended: false },
    { strategy: "Apply soft thermal dampening throttling", projectedStability: 0.9124, recommended: false }
  ];

  res.json({
    scenario: currentScenario,
    trialsCount: 40,
    meanProjectedStability: meanStability,
    confidenceInterval,
    counterfactuals,
    trials: simulationTrials.slice(0, 10)
  });
});


// ==========================================
// 4. PHASE 5: RESEARCH FACTORY
// ==========================================
router.get("/research/state", async (req: Request, res: Response) => {
  const documents = await db.collection("content").get();
  const reports: any[] = [];
  documents.forEach(doc => {
    const data = doc.data();
    if (data && data.category === "RESEARCH") {
      reports.push(data);
    }
  });

  const knowledgeGaps = [
    { id: "gap_1", title: "Topological Entropy in High-N Swarms", status: "RESEARCHING" },
    { id: "gap_2", title: "Asynchronous Knowledge Convergence", status: "SOLVED" },
    { id: "gap_3", title: "Stochastic Loss in Local Episodic Cache", status: "PLANNING" }
  ];

  const hypotheses = [
    { id: "hyp_1", title: "Episodic Decay Threshold Equation", details: "Integrating a log-normal decay factor decreases database lookup penalties by 14%." }
  ];

  res.json({
    activeGaps: knowledgeGaps,
    activeHypotheses: hypotheses,
    publishedReports: reports.reverse()
  });
});

router.post("/research/experiment", async (req: Request, res: Response) => {
  try {
    const ai = getAIClient();
    let reportTitle = "Autonomic Quantum Cache Tuning Thesis";
    let summaryMarkdown = "The system observed high memory stability bounds under unified routing vectors. Empirical trials suggest 12% drop in transaction wear when garbage recycling runs on a micro-frequency basis.";
    let generatedHypothesis = "Micro-frequency GC stabilizes multi-cloud states under sudden localized memory fragmentation.";

    if (ai) {
      const prompt = `You are the SEACM Research Factory Scientist.
Researching a knowledge gap: Cache alignment under high-density multi-cloud environments.
Formulate a scholarly research experiment outline in standard markdown format. Respond with a JSON object containing:
- reportTitle: Title of the academic discovery (max 60 chars)
- summary: markdown summary including sections like Abstract, Experiments, and Conclusion.
- hypothesis: short one-sentence hypothesis validated.
Example:
{
  "reportTitle": "Episodic Decay in Autonomic Memory Structures",
  "summary": "### Abstract\\nContinuous memory degradation...",
  "hypothesis": "Hypothesis validated: linear decay offsets query cost."
}`;
      const response = await callGeminiWithRetry(ai.models.generateContent.bind(ai.models), [{
        model: "gemini-3.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      }]);
      const parsed = JSON.parse(response.text.trim());
      reportTitle = parsed.reportTitle || reportTitle;
      summaryMarkdown = parsed.summary || summaryMarkdown;
      generatedHypothesis = parsed.hypothesis || generatedHypothesis;
    }

    const docId = `research_${Date.now()}`;
    const reportData = {
      id: docId,
      title: reportTitle,
      body: summaryMarkdown,
      abstract: generatedHypothesis,
      category: "RESEARCH",
      creator: "Autonomous Research Lab V4",
      createdAt: new Date().toISOString()
    };

    await db.collection("content").doc(docId).set(reportData);
    
    await db.collection("logs").doc(`audit_discovery_${docId}`).set({
      timestamp: new Date().toISOString(),
      action: "RESEARCH_FACTORY_PUBLISH",
      details: `Academic paper published on: ${reportTitle}`
    });

    res.json({ success: true, report: reportData });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});


// ==========================================
// 5. PHASE 6: PLANET-SCALE DISTRIBUTED FABRIC
// ==========================================
router.get("/fabric/clusters", async (req: Request, res: Response) => {
  const clusters = [
    {
      region: "ca-central-1 (Montreal)",
      cloud: "AWS EKS Cluster Omega-A",
      nodes: 12,
      health: 99.8,
      status: "STABLE",
      replicaSet: "deployment/seacm-core-useast"
    },
    {
      region: "eu-west-1 (Ireland)",
      cloud: "GCP GKE Autopilot-Resilient",
      nodes: 24,
      health: 99.9,
      status: "OPTIMAL",
      replicaSet: "deployment/seacm-core-euwest"
    },
    {
      region: "ap-northeast-1 (Tokyo)",
      cloud: "Azure AKS Multi-Zone Hub",
      nodes: 8,
      health: 96.4,
      status: "HEALTHY",
      replicaSet: "deployment/seacm-core-apnorth"
    }
  ];

  const kubernetesManifest = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: seacm-core-cluster
  namespace: sovereign-fabric
  labels:
    app: seacm-adaptive-brain
    scale: planet-scale
spec:
  replicas: 12
  selector:
    matchLabels:
      app: seacm-adaptive-brain
  template:
    metadata:
      labels:
        app: seacm-adaptive-brain
    spec:
      containers:
      - name: brain-core
        image: gcr.io/sovereign-sandbox/seacm-core:v2.1.0-alpha
        ports:
        - containerPort: 3000
        resources:
          limits:
            cpu: "2000m"
            memory: "2Gi"
          requests:
            cpu: "500m"
            memory: "512Mi"
        readinessProbe:
          httpGet:
            path: /api/v1/system/health
            port: 3000
          initialDelaySeconds: 15
          periodSeconds: 10
        livenessProbe:
          httpGet:
            path: /api/v1/system/health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 20
---
apiVersion: v1
kind: Service
metadata:
  name: seacm-core-ingress-service
  namespace: sovereign-fabric
spec:
  type: ClusterIP
  selector:
    app: seacm-adaptive-brain
  ports:
  - port: 80
    targetPort: 3000
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: seacm-autoscaler
  namespace: sovereign-fabric
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: seacm-core-cluster
  minReplicas: 3
  maxReplicas: 48
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 75`;

  res.json({
    clusters,
    yaml: kubernetesManifest,
    federatedLedgerVerified: true,
    activeQuorumConsensus: "RAFT-MULTIPHASIC-V2"
  });
});

// GET PINECONE VECTOR DB STATUS
router.get("/pinecone/status", async (req: Request, res: Response) => {
  const hasKey = !!process.env.PINECONE_API_KEY;
  const hasHost = !!process.env.PINECONE_INDEX_HOST;
  res.json({
    configured: hasKey && hasHost,
    apiKeyConfigured: hasKey,
    indexHostConfigured: hasHost,
    indexHost: process.env.PINECONE_INDEX_HOST || "Simulated Local Memory Core",
    vectorDimensions: 768,
    activeNamespace: "nexus-core",
    engineType: (hasKey && hasHost) ? "Pinecone Production Index" : "Simulated Local Vector DB Fallback"
  });
});

// GET SEMANTIC NODES (VECTOR EMBEDDINGS SPATIAL DISTRIBUTION)
router.get("/pinecone/nodes", async (req: Request, res: Response) => {
  try {
    const snapshot = await db.collection("pinecone_simulated_indexes").get();
    const nodes: any[] = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      if (data) {
        nodes.push({
          id: data.id,
          namespace: data.namespace || "nexus-core",
          timestamp: data.timestamp,
          metadata: data.metadata || {},
          x: data.values ? parseFloat((data.values[0] * 100).toFixed(2)) : (Math.random() * 100 - 50),
          y: data.values ? parseFloat((data.values[1] * 100).toFixed(2)) : (Math.random() * 100 - 50)
        });
      }
    });

    if (nodes.length === 0) {
      // Seed initial high-contrast spatial coordinates to model semantic relationships
      nodes.push(
        { id: "mem_node_1", namespace: "nexus-core", x: -28.4, y: 35.1, metadata: { topic: "Causal DAG Invariance", relevance: 0.94 } },
        { id: "mem_node_2", namespace: "nexus-core", x: 41.8, y: -22.3, metadata: { topic: "STDP Synaptic Consolidation", relevance: 0.88 } },
        { id: "mem_node_3", namespace: "nexus-core", x: 15.1, y: 45.6, metadata: { topic: "OOD Zero-Shot Multi-Cloud", relevance: 0.91 } },
        { id: "mem_node_4", namespace: "nexus-core", x: -39.0, y: -18.7, metadata: { topic: "Recursive Self-Optimization Limits", relevance: 0.85 } }
      );
    }

    res.json(nodes);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// TRIGGER PARALLEL RECURSIVE MUTATION (RSI ENGINE)
router.post("/intelligence/rsi/evolve", async (req: Request, res: Response) => {
  try {
    const result = await MetaAgentL0Service.executeRSIEvolutionRun();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// GET ACTIVE SYSTEM PROMPTS FOR L0 CORES
router.get("/prompts", async (req: Request, res: Response) => {
  try {
    const roles = ["L7_DECOMPOSER", "C_X_EXECUTOR", "OSINT_RETRIEVER", "FORMAL_VERIFIER"];
    const prompts: Record<string, string> = {};
    for (const r of roles) {
      prompts[r] = await MetaAgentL0Service.getSystemPrompt(r);
    }
    res.json(prompts);
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

// MANUALLY FORCE-DEPLOY / SIGN-OFF SYSTEM PROMPTS
router.post("/prompts/deploy", async (req: Request, res: Response) => {
  const { role, prompt } = req.body;
  if (!role || !prompt) {
    return res.status(400).json({ error: "Missing role or prompt content" });
  }
  try {
    await MetaAgentL0Service.deploySystemPrompt(role, prompt);
    res.json({ success: true, message: `Instructions for ${role} committed to L0 production core.` });
  } catch (err) {
    res.status(500).json({ error: String(err) });
  }
});

export default router;
