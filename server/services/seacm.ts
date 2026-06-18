import { db } from "../db";
import { publishToChannel } from "../pubsub";
import { GoogleGenAI } from "@google/genai";
import { Timestamp } from "firebase-admin/firestore";
import { callGeminiWithRetry } from "../../src/lib/gemini-retry.js";

export interface CloudCluster {
  id: string;
  provider: string;
  region: string;
  status: "HEALTHY" | "CONGESTED" | "DEGRADED" | "CRITICAL" | "EVACUATING" | "REBALANCING";
  latency: number;
  cpu: number;
  load: number;
  packetLoss: number;
  temp: number;
  activeNodes: number;
  replicatedState: boolean;
}

export interface SEACMMesh {
  clusters: CloudCluster[];
  routingMap: Record<string, number>;
  globalStability: number;
  globalLatency: number;
  globalEfficiency: number;
  lastEvolutionTime: string;
  isAutopilotActive: boolean;
  capabilities: Record<string, any>;
}

// Instantiate GoogleGenAI securely on the server-side
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("[SEACM SERVICE]: GoogleGenAI client successfully initialized.");
  } catch (err) {
    console.error("[SEACM SERVICE]: Failed to initialize GoogleGenAI client:", err);
  }
} else {
  console.log("[SEACM SERVICE]: No GEMINI_API_KEY env variable found. Falling back to Heuristic Local Planner.");
}

// Initialise core mesh
let currentMesh: SEACMMesh = {
  clusters: [
    {
      id: "aws-ca-central-1",
      provider: "AWS",
      region: "ca-central-1 (Montreal)",
      status: "HEALTHY",
      latency: 22,
      cpu: 0.35,
      load: 0.40,
      packetLoss: 0.1,
      temp: 34,
      activeNodes: 16,
      replicatedState: true
    },
    {
      id: "gcp-europe-west1",
      provider: "GCP",
      region: "europe-west1 (Belgium)",
      status: "HEALTHY",
      latency: 48,
      cpu: 0.28,
      load: 0.32,
      packetLoss: 0.0,
      temp: 29,
      activeNodes: 12,
      replicatedState: true
    },
    {
      id: "azure-asia-east2",
      provider: "Azure",
      region: "asia-east2 (Hong Kong)",
      status: "HEALTHY",
      latency: 86,
      cpu: 0.41,
      load: 0.45,
      packetLoss: 0.2,
      temp: 36,
      activeNodes: 8,
      replicatedState: false
    },
    {
      id: "cloudflare-edge",
      provider: "Cloudflare",
      region: "Global Anycast Edge",
      status: "HEALTHY",
      latency: 14,
      cpu: 0.18,
      load: 0.22,
      packetLoss: 0.0,
      temp: 22,
      activeNodes: 64,
      replicatedState: false
    }
  ],
  routingMap: {
    "aws-ca-central-1": 40,
    "gcp-europe-west1": 30,
    "azure-asia-east2": 20,
    "cloudflare-edge": 10
  },
  globalStability: 99.8,
  globalLatency: 35.6,
  globalEfficiency: 99.1,
  lastEvolutionTime: new Date().toISOString(),
  isAutopilotActive: true,
  capabilities: {
    routing_layers: 4,
    learning_rate: 0.0003,
    temperature_coeff: 1.0
  }
};

// Continuous calculation of overall mesh metrics
function calculateGlobalScores(mesh: SEACMMesh) {
  let totalWeight = 0;
  let totalLatencySum = 0;
  let totalLoadSum = 0;
  let hasCritical = false;

  for (const c of mesh.clusters) {
    const routeShare = mesh.routingMap[c.id] || 0;
    totalLatencySum += c.latency * routeShare;
    totalLoadSum += c.load * routeShare;
    totalWeight += routeShare;
    if (c.status === "CRITICAL" || c.status === "DEGRADED") {
      hasCritical = true;
    }
  }

  const weightNormalize = totalWeight > 0 ? totalWeight : 1;
  mesh.globalLatency = parseFloat((totalLatencySum / weightNormalize).toFixed(1));
  
  const averageLoad = totalLoadSum / weightNormalize;
  const rawEfficiency = 100 - (averageLoad * 40);
  mesh.globalEfficiency = parseFloat(Math.max(50, Math.min(100, rawEfficiency)).toFixed(1));

  let rawStability = 100;
  for (const c of mesh.clusters) {
    if (c.status === "CRITICAL") rawStability -= 25;
    else if (c.status === "DEGRADED") rawStability -= 12;
    else if (c.status === "CONGESTED") rawStability -= 5;
    
    // Penalize high temperatures or high packet loss
    if (c.temp > 80) rawStability -= 10;
    if (c.packetLoss > 5) rawStability -= 15;
  }
  mesh.globalStability = parseFloat(Math.max(10, Math.min(100, rawStability)).toFixed(1));
}

// Injects shock anomalies in specific clusters
export function injectShock(clusterId: string, shockType: string): SEACMMesh {
  const cluster = currentMesh.clusters.find(c => c.id === clusterId);
  if (!cluster) {
    throw new Error(`Cluster ID ${clusterId} not found in autonomous mesh.`);
  }

  cluster.status = "CRITICAL";
  if (shockType === " outage") {
    cluster.latency = 999;
    cluster.cpu = 0.0;
    cluster.load = 0.0;
    cluster.packetLoss = 100.0;
    cluster.temp = 15;
    cluster.activeNodes = 0;
  } else if (shockType === "load") {
    cluster.latency = 280;
    cluster.cpu = 0.96;
    cluster.load = 0.98;
    cluster.packetLoss = 4.8;
    cluster.temp = 88;
    cluster.activeNodes = 32;
  } else if (shockType === "thermal") {
    cluster.latency = 190;
    cluster.cpu = 0.90;
    cluster.load = 0.92;
    cluster.packetLoss = 8.5;
    cluster.temp = 96;
  } else { // default heavy spike
    cluster.latency = 310;
    cluster.cpu = 0.95;
    cluster.load = 0.95;
    cluster.packetLoss = 12.0;
    cluster.temp = 82;
  }

  calculateGlobalScores(currentMesh);
  
  // Instantly publish updated state to trigger fast visual shock transition
  publishToChannel("seacm_mesh_stream", {
    event: "SHOCK_INJECTED",
    mesh: currentMesh,
    timestamp: new Date().toISOString()
  });

  return currentMesh;
}

// Softly reset mesh back to pure optimal state
export function resetMesh(): SEACMMesh {
  currentMesh.clusters = [
    {
      id: "aws-ca-central-1",
      provider: "AWS",
      region: "ca-central-1 (Montreal)",
      status: "HEALTHY",
      latency: 22,
      cpu: 0.35,
      load: 0.40,
      packetLoss: 0.1,
      temp: 34,
      activeNodes: 16,
      replicatedState: true
    },
    {
      id: "gcp-europe-west1",
      provider: "GCP",
      region: "europe-west1 (Belgium)",
      status: "HEALTHY",
      latency: 48,
      cpu: 0.28,
      load: 0.32,
      packetLoss: 0.0,
      temp: 29,
      activeNodes: 12,
      replicatedState: true
    },
    {
      id: "azure-asia-east2",
      provider: "Azure",
      region: "asia-east2 (Hong Kong)",
      status: "HEALTHY",
      latency: 86,
      cpu: 0.41,
      load: 0.45,
      packetLoss: 0.2,
      temp: 36,
      activeNodes: 8,
      replicatedState: false
    },
    {
      id: "cloudflare-edge",
      provider: "Cloudflare",
      region: "Global Anycast Edge",
      status: "HEALTHY",
      latency: 14,
      cpu: 0.18,
      load: 0.22,
      packetLoss: 0.0,
      temp: 22,
      activeNodes: 64,
      replicatedState: false
    }
  ];

  currentMesh.routingMap = {
    "aws-ca-central-1": 40,
    "gcp-europe-west1": 30,
    "azure-asia-east2": 20,
    "cloudflare-edge": 10
  };

  currentMesh.globalStability = 100.0;
  currentMesh.globalLatency = 35.6;
  currentMesh.globalEfficiency = 99.1;
  currentMesh.lastEvolutionTime = new Date().toISOString();

  publishToChannel("seacm_mesh_stream", {
    event: "RESET",
    mesh: currentMesh,
    timestamp: new Date().toISOString()
  });

  return currentMesh;
}

export function applyCapabilityUpdate(newCapabilities: Record<string, any>) {
  currentMesh.capabilities = { ...currentMesh.capabilities, ...newCapabilities };
  console.log(`[SEACM]: Capability update applied:`, currentMesh.capabilities);
  return currentMesh;
}

// Triggers an AI or Heuristic-guided autonomic reconfiguration loop
export async function runAutonomicCycle(): Promise<{ event: any; scoreBefore: number; scoreAfter: number } | null> {
  const scoreBefore = currentMesh.globalStability;

  // Detect which cluster is in deep distress
  const degradedCluster = currentMesh.clusters.find(c => c.status === "CRITICAL" || c.status === "DEGRADED" || c.temp > 80 || c.latency > 150);
  if (!degradedCluster) {
    // If no cluster is distressed, do a soft optimization to level out values
    let changed = false;
    for (const c of currentMesh.clusters) {
      if (c.temp > 40) { c.temp -= Math.random() * 2; changed = true; }
      if (c.latency > 30 && c.id !== "azure-asia-east2") { c.latency -= Math.random() * 3; changed = true; }
      if (c.packetLoss > 0.1) { c.packetLoss = parseFloat(Math.max(0, c.packetLoss - 0.2).toFixed(1)); changed = true; }
    }
    if (changed) {
      calculateGlobalScores(currentMesh);
      publishToChannel("seacm_mesh_stream", { event: "MONITOR_SYNC", mesh: currentMesh, timestamp: new Date().toISOString() });
    }
    return null;
  }

  console.log(`[SEACM AUTOPILOT]: Degradation identified on ${degradedCluster.provider} (${degradedCluster.id}). Instantiating brain loop.`);

  // Formulate the recovery parameters
  const targetId = degradedCluster.id;
  const currentStatus = { ...degradedCluster };
  const healthyClusters = currentMesh.clusters.filter(c => c.id !== targetId && c.status === "HEALTHY");

  let redesignAction = "Heuristic Boundary Shifting & Traffic Rerouting Protocol";
  let steps: string[] = [];
  let explanation = "";

  if (ai) {
    try {
      console.log("[SEACM SERVICE]: Invoking Gemini 3.5 Flash server-side for topology reconfiguration.");
      const prompt = `You are the AI controlling a Self-healing Autonomous Cloud Infrastructure Mesh (SEACM).
A critical incident has occurred in one of your clusters.

Here is the current state of all clusters:
${JSON.stringify(currentMesh.clusters, null, 2)}

Distressed Cluster:
${JSON.stringify(currentStatus, null, 2)}

Provide your response in strict JSON format. You MUST return a single JSON object containing:
- redesignAction: a clear high-level name for your recovery operation (keep under 60 chars)
- reconfigSteps: array of 4-5 tactical action items executed (e.g. "Diverting 85% traffic", "Spinning up 4 replicas on azure")
- explanation: a concise 2-sentence description of why you chose this design change based on performance limits and multi-cloud availability.

Example schema:
{
  "redesignAction": "Elastic Anycast Load Re-Shedding",
  "reconfigSteps": ["Shifted 90% load to AWS ca-central-1", "Evacuated DB sessions to GCP", "Armed automatic thermal coolant cycle"],
  "explanation": "To bypass the severe network degradation detected on AWS, we moved edge routing targets to high-density targets. This safeguards transactional integrity during restoration."
}`;

      const response = await callGeminiWithRetry(ai.models.generateContent.bind(ai.models), [{
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      }]);

      const parsed = JSON.parse(response.text.trim());
      redesignAction = parsed.redesignAction || redesignAction;
      steps = parsed.reconfigSteps || [];
      explanation = parsed.explanation || "Autonomic AI agent rearranged mesh components dynamically.";
    } catch (err) {
      console.error("[SEACM SERVICE]: Gemini invocation failed or returned bad format. Falling back to Heuristic planner.", err);
      explanation = "Heuristic failover engaged due to AI core communication downtime. Autonomic protocols secured mesh topology.";
    }
  } else {
    explanation = "Autonomic local control matrix executed immediate traffic decoupling to save systemic availability.";
  }

  // If steps were empty or local heuristic is running, populate structured steps
  if (steps.length === 0) {
    const backupTarget = healthyClusters[0] || currentMesh.clusters[3]; // Fallback to Cloudflare edge
    steps = [
      `Diverted traffic away from congested node [${degradedCluster.provider}]`,
      `Augmented active unit instances in region [${backupTarget.provider} ${backupTarget.region}] (+3 nodes)`,
      `Evacuated database transactional replicas to reliable providers`,
      `Armed autonomic node stabilization protocols to restrict downstream cascade risks`
    ];
  }

  // Execute the physical state change (RECONFIGURATION)
  const lostTraffic = currentMesh.routingMap[targetId] || 0;
  currentMesh.routingMap[targetId] = Math.max(2, Math.floor(lostTraffic * 0.1)); // Reduce traffic to 10% of previous

  // Re-distribute route percentages to healthy clouds
  const remainingTrafficToDistribute = lostTraffic - currentMesh.routingMap[targetId];
  if (healthyClusters.length > 0) {
    const share = Math.floor(remainingTrafficToDistribute / healthyClusters.length);
    for (const hc of healthyClusters) {
      currentMesh.routingMap[hc.id] = (currentMesh.routingMap[hc.id] || 0) + share;
      hc.activeNodes += 3; // Horizontal Scale
      hc.replicatedState = true; // Duplicate critical service
    }
  }

  // Set the source cluster to compensating state
  degradedCluster.status = "EVACUATING";
  degradedCluster.activeNodes = Math.max(1, Math.floor(degradedCluster.activeNodes * 0.3));

  // Soft cool down of heat / latency parameters
  degradedCluster.temp = Math.max(45, degradedCluster.temp - 15);
  degradedCluster.latency = Math.max(60, degradedCluster.latency - 80);
  degradedCluster.packetLoss = parseFloat(Math.max(0.5, degradedCluster.packetLoss - 3).toFixed(1));

  // Recalculate metrics
  calculateGlobalScores(currentMesh);
  const scoreAfter = currentMesh.globalStability;
  currentMesh.lastEvolutionTime = new Date().toISOString();

  // COMMIT LEDGER ENTRY TO CLOUD FIRESTORE
  const recordId = `evt_${Date.now()}`;
  const learningEvent = {
    incidentType: degradedCluster.status === "EVACUATING" ? "SELF_HEALING_EVACUATION" : "AUTONOMOUS_FAILOVER",
    affectedZone: `${degradedCluster.provider} (${degradedCluster.region})`,
    beforeMetrics: {
      latency: currentStatus.latency,
      cpu: currentStatus.cpu,
      load: currentStatus.load,
      packetLoss: currentStatus.packetLoss,
      temp: currentStatus.temp,
      activeNodes: currentStatus.activeNodes,
      stability: scoreBefore
    },
    afterMetrics: {
      latency: degradedCluster.latency,
      cpu: degradedCluster.cpu,
      load: degradedCluster.load,
      packetLoss: degradedCluster.packetLoss,
      temp: degradedCluster.temp,
      activeNodes: degradedCluster.activeNodes,
      stability: scoreAfter
    },
    redesignAction,
    reconfigSteps: steps,
    explanation,
    scoreBefore: parseFloat(scoreBefore.toFixed(2)),
    scoreAfter: parseFloat(scoreAfter.toFixed(2)),
    timestamp: Timestamp.now()
  };

  try {
    await db.collection("seacm_learning_history").doc(recordId).set(learningEvent);
    console.log(`[SEACM LEDGER]: Autonomic reconfig action logged successfully to Firestore collection: seacm_learning_history/${recordId}`);
  } catch (err) {
    console.error(`[SEACM SERVICE]: Failed to write learning history ledger to Firestore:`, err);
  }

  // Push websocket event to sync ALL connected tabs/clients instantly in real-time
  publishToChannel("seacm_mesh_stream", {
    event: "AUTONOMIC_EVOLVED",
    mesh: currentMesh,
    decision: {
      redesignAction,
      reconfigSteps: steps,
      explanation
    },
    log: {
      id: recordId,
      ...learningEvent,
      timestamp: new Date().toISOString() // JSON serialize conversion for the client
    }
  });

  return {
    event: learningEvent,
    scoreBefore,
    scoreAfter
  };
}

// REST request handler returning mesh states
export function getMeshState(): SEACMMesh {
  calculateGlobalScores(currentMesh);
  return currentMesh;
}
