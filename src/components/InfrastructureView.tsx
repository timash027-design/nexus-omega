import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import { motion, AnimatePresence } from "motion/react";
import { 
  Server, 
  Zap, 
  Activity, 
  RefreshCw, 
  AlertTriangle, 
  Cpu, 
  Flame, 
  History, 
  Brain, 
  Network, 
  CheckCircle2, 
  Droplet, 
  TrendingUp, 
  Database,
  ArrowRight,
  Shield,
  HelpCircle,
  Play
} from "lucide-react";
import { api } from "../lib/api";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useSystemTelemetry } from "../lib/TelemetryDataService";
import NeuralExecutionMap from "./NeuralExecutionMap";

// TypeScript declarations for state objects
interface CloudCluster {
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

interface SEACMMesh {
  clusters: CloudCluster[];
  routingMap: Record<string, number>;
  globalStability: number;
  globalLatency: number;
  globalEfficiency: number;
  lastEvolutionTime: string;
  isAutopilotActive: boolean;
}

interface LedgerEvent {
  id: string;
  incidentType: string;
  affectedZone: string;
  beforeMetrics: {
    latency: number;
    cpu: number;
    load: number;
    packetLoss: number;
    temp: number;
    activeNodes: number;
    stability: number;
  };
  afterMetrics: {
    latency: number;
    cpu: number;
    load: number;
    packetLoss: number;
    temp: number;
    activeNodes: number;
    stability: number;
  };
  redesignAction: string;
  reconfigSteps: string[];
  explanation: string;
  scoreBefore: number;
  scoreAfter: number;
  timestamp: string;
}

// Global static data representing the requested Nexus Core upgraded infrastructure target
const archComponents: Record<string, { name: string; type: string; status: string; latency: string; throughput: string; details: string; target: string; logs: string[] }> = {
  "nexus-core": {
    name: "NEXUS CORE SUPERINTENDENT",
    type: "Orchestration & Coordination Kernel",
    status: "HEALTHY",
    latency: "1.2 ms",
    throughput: "125,000 req/sec",
    details: "The central control system evaluating and routing asynchronous action payloads. Coordinates state transitions across agent instances while maintaining high availability.",
    target: "Direct integration with global L7 pipeline matrix and memory fabric.",
    logs: [
      "[INFO] NEXUS CORE: Bootstrapped high-throughput coordinator thread.",
      "[WARN] NEXUS CORE: CPU payload threshold evaluated at 22%. Scaled gracefully.",
      "[SUCCESS] NEXUS CORE: Decentralized alignment verified via Consensus L2 loop."
    ]
  },
  "api-gateway": {
    name: "API GATEWAY & INGRESS",
    type: "L7 Traffic Router",
    status: "ONLINE",
    latency: "3.4 ms",
    throughput: "98,400 req/sec",
    details: "Performs load balancing, JWT authentication audits, rate limiting, and secure TLS decryption. Protects backend endpoints via strict API version paths.",
    target: "Direct client session validation and WebSocket multiplexing.",
    logs: [
      "[INFO] GATEWAY: Ingress controller routing payload to 'nexus-omega-production'.",
      "[INFO] GATEWAY: Authenticated session for secure user timash027@gmail.com.",
      "[SUCCESS] GATEWAY: High-DPI websocket handshake upgrade complete on Port 3000."
    ]
  },
  "orchestrator": {
    name: "AGENT SYSTEM ORCHESTRATOR",
    type: "Cognitive Task Scheduler",
    status: "RUNNING",
    latency: "8.1 ms",
    throughput: "4,500 tasks/min",
    details: "Decomposes complex human instructions into separate sub-queries, executes parallel agent voting consensus, and reconstructs synthetic outputs.",
    target: "Direct interface to Gemini 1.5/2.0 API server proxies.",
    logs: [
      "[INFO] ORCHESTRATOR: Decomposing task 'Optimize multiregion failover layout'.",
      "[INFO] ORCHESTRATOR: Initiating consensus ballot among 8 specialized agents.",
      "[SUCCESS] ORCHESTRATOR: Reconstructed high-fidelity synthesis model."
    ]
  },
  "ceo-agent": {
    name: "CEO AGENT (DECISION EXEC)",
    type: "Strategic Governing Core Agent",
    status: "ACTIVE",
    latency: "85 ms",
    throughput: "12 plans/min",
    details: "Sets ultimate strategic targets, evaluates ROI constraints, and commands downstream agent workflows according to ex-post CCPA/GDPR compliance policies.",
    target: "Supervises and guides the global Sovereign Alignment loop.",
    logs: [
      "[CEO] EVALUATING: Global system stability index (99.991%). Current status: OPTIMAL.",
      "[CEO] COMMAND: Authorized DevOps Agent to expand micro-service pool.",
      "[CEO] SAFEGUARD: Confirmed all operational parameters strictly within boundaries."
    ]
  },
  "architect-agent": {
    name: "ARCHITECT AGENT",
    type: "System Blueprint Designer",
    status: "READY",
    latency: "115 ms",
    throughput: "15 models/min",
    details: "Analyzes code structure, models database entity relationships (Drizzle schemas), and designs service-to-service communication blueprints.",
    target: "Writes system blueprint parameters into Firestore configuration matrix.",
    logs: [
      "[ARCHITECT] ANALYZING: Current codebase file structure (/server/services).",
      "[ARCHITECT] DESIGN: Formulated target Docker/Kubernetes Multi-Region blueprint.",
      "[ARCHITECT] VERIFY: Completed schema validations for state-stability sync rules."
    ]
  },
  "research-agent": {
    name: "RESEARCH AGENT",
    type: "RAG & Document Embedding Specialist",
    status: "STANDBY",
    latency: "140 ms",
    throughput: "45 embeddings/sec",
    details: "Retrieves context using Web Search tools, fetches public API documentation layers, and generates semantic index vectors coordinates.",
    target: "Writes embeddings into Qdrant index and fallbacks query caches.",
    logs: [
      "[RESEARCH] EMBED: Synthesizing Web Search context for open-meteo weather API.",
      "[RESEARCH] CACHE: Loaded context documents into Redis Episodic Store.",
      "[RESEARCH] UPSERT: Successfully wrote 768-D coordinates to Vector Memory index."
    ]
  },
  "security-agent": {
    name: "SECURITY AGENT (SAFETY SHIELD)",
    type: "Vulnerability Auditor & Gatekeeper",
    status: "DEFENDING",
    latency: "5.4 ms",
    throughput: "1,200 audits/sec",
    details: "Validates security rules, scans code paths for dangerous API requests, monitors credential usage, and blocks unauthorized route traversals.",
    target: "Verifies Firestore rules and locks access Clearance levels.",
    logs: [
      "[SECURITY] SCRAPE: Sandbox executing compliance test on user input.",
      "[SECURITY] SHIELD: Confirmed 0 sensitive API keys leaked to browser console.",
      "[SUCCESS] SECURITY: Passed ex-post audit rules conforming to GDPR Article 89.2."
    ]
  },
  "devops-agent": {
    name: "DEVOPS AGENT",
    type: "Continuous Integration & Hyper-Scale Eng",
    status: "ACTIVE",
    latency: "12 ms",
    throughput: "8 pipelines/hr",
    details: "Deploys Docker configurations on local and remote clusters, adjusts Kubernetes replica counts, and manages backup/failover drills.",
    target: "Maintains active Cloud Run & virtual local container systems.",
    logs: [
      "[DEVOPS] K8S: Running live HPA (Horizontal Pod Autoscaler) replica checks.",
      "[DEVOPS] SHIELD: Enabled cold system backup file 'fallback_db.backup.json'.",
      "[DEVOPS] INTEGRATE: Verified CI/CD health metrics across GCP and AWS."
    ]
  },
  "qa-agent": {
    name: "QA AGENT",
    type: "System Verification Engine",
    status: "READY",
    latency: "45 ms",
    throughput: "15 tests/sec",
    details: "Automates lint checks, simulates browser interaction workloads, executes test suites, and flags regressions or broken code models.",
    target: "Validates application build compilation states.",
    logs: [
      "[QA] TEST: Initiating comprehensive compile check on 'react-example@0.0.0'.",
      "[QA] LINT: Found 0 TS compiler syntax errors across active repository.",
      "[SUCCESS] QA: Clean build verified. System ready for server boot."
    ]
  },
  "memory-agent": {
    name: "MEMORY AGENT (LONG-TERM STORAGE)",
    type: "Contextual Memory Manager",
    status: "SYNCED",
    latency: "21 ms",
    throughput: "95 transactions/sec",
    details: "Maintains long-term episodic memory, structures short-term scratchpad context, and persists collaborative user conversations in database schemas.",
    target: "Synchronizes memory logs directly to SQLite/Firestore streams.",
    logs: [
      "[MEMORY] SYNC: Pushed 3 conversation logs to global relational ledger.",
      "[MEMORY] HIT: Retrieved semantic memory cluster with score: 0.942.",
      "[MEMORY] ARCHIVE: Compacted older logs into fallback JSON schemas."
    ]
  },
  "prediction-agent": {
    name: "PREDICTION AGENT",
    type: "Instability Forecast Engine",
    status: "PREDICTING",
    latency: "19 ms",
    throughput: "2,400 signals/sec",
    details: "Evaluates historic telemetry logs, predicts server bottleneck regions, and projects future transaction spikes up to 24 hours in advance.",
    target: "Updates Recharts trending projections and top bar anomaly map indicators.",
    logs: [
      "[PREDICT] SCAN: Found +1.4% trend in global routing packet loss values.",
      "[PREDICT] DISPERSION: Computing thermal entropy dispersion algorithm.",
      "[PREDICT] WARNING: Projected thermal load spike in GCP-Europe cluster in 15m."
    ]
  },
  "knowledge-graph": {
    name: "KNOWLEDGE GRAPH STORAGE",
    type: "Entity Relation Ledger",
    status: "CONNECTED",
    latency: "9.2 ms",
    throughput: "14,500 queries/sec",
    details: "Represents semantic connections between organizations, agents, systems, and user profiles. Uses entity relations for fast contextual lookup.",
    target: "Models multi-dimensional concept meshes dynamically.",
    logs: [
      "[GRAPH] QUERY: Resolved relation (CEO_Agent)-[COMMANDS]->(DevOps_Agent).",
      "[GRAPH] EXPAND: Appended 15 new cognitive nodes to the visual coordinate map.",
      "[SUCCESS] GRAPH: System dependencies indexed successfully."
    ]
  },
  "vector-memory": {
    name: "VECTOR MEMORY (PINECONE & QDRANT)",
    type: "Semantic Space DB",
    status: "ONLINE",
    latency: "14 ms",
    throughput: "4,500 vector math/sec",
    details: "Our semantic long-term memory engine. Dynamically routes queries using cosine similarity calculations across 768-D coordinates.",
    target: "High-dimensional memory indexing for agents.",
    logs: [
      "[VECTOR] PINECONE: Successfully connected to Pinecone databases on system-memory.",
      "[VECTOR] HIT: Resolved vector match for query 'Swarms failover target' in 12ms.",
      "[SUCCESS] VECTOR: Re-indexed all episodic embeddings successfully."
    ]
  },
  "rag-engine": {
    name: "RAG INGESTION ENGINE",
    type: "Retrieval-Augmented Generation Pipe",
    status: "ONLINE",
    latency: "6.8 ms",
    throughput: "115 docs/min",
    details: "Extracts high-fidelity text vectors from document files, splits passages, performs recursive summarization, and forms context chunks.",
    target: "Primes model input with grounded, relevant facts.",
    logs: [
      "[RAG] PARSE: Extracted plain text content from uploaded file attachment.",
      "[RAG] SPLIT: Created 14 structural text chunks with overlapping margins.",
      "[SUCCESS] RAG: Ready for semantic search grounding."
    ]
  },
  "postgresql": {
    name: "POSTGRESQL RELATIONAL DB",
    type: "SQL Durable Ledger",
    status: "ACTIVE",
    latency: "1.8 ms",
    throughput: "38,400 queries/sec",
    details: "Stores relational configuration profiles, user login metadata, state variables, and ledger history. Configured with replication.",
    target: "Our primary database persistent storage schema.",
    logs: [
      "[POSTGRES] CONNECT: Master instance at 10.128.0.4 online on port 5432.",
      "[POSTGRES] POOL: Allocating 25 connections under pg_bouncer proxy layer.",
      "[SUCCESS] POSTGRES: Schema migration executed cleanly (Drizzle migrations)."
    ]
  },
  "redis": {
    name: "REDIS IN-MEMORY CACHE",
    type: "Key-Value State & Broker",
    status: "HEALTHY",
    latency: "0.25 ms",
    throughput: "450,000 ops/sec",
    details: "Extremely fast key-value database caching. Serves as our pub/sub websocket message broker and rate-limiting bucket manager.",
    target: "Ephemeral application state coordinates and chat queue storage.",
    logs: [
      "[REDIS] CONNECT: Multi-threaded clustering enabled across 3 master shards.",
      "[REDIS] CACHE: Saved session cache data. Expiry set to TTL: 300.",
      "[SUCCESS] REDIS: Ping-Pong handshake verified inside 0.15ms."
    ]
  },
  "qdrant": {
    name: "QDRANT VECTOR DB",
    type: "Enterprise Vector Cluster",
    status: "READY",
    latency: "16 ms",
    throughput: "8,900 points/sec",
    details: "Provides hyper-scalable cosine similarities, payload filtering, and sub-second distance metrics for high-density agent clusters.",
    target: "Alternative highly-scalable vector storage database.",
    logs: [
      "[QDRANT] BOOT: Loaded vector indices into RAM space. Used memory: 124MB.",
      "[QDRANT] INDEX: Generated vector indexes for 1,500 document nodes.",
      "[SUCCESS] QDRANT: Service listening on Port 6333."
    ]
  },
  "minio": {
    name: "MINIO S3 OBJECT STORAGE",
    type: "Cloud Object Store Bucket",
    status: "ONLINE",
    latency: "8.4 ms",
    throughput: "4.2 GB/sec",
    details: "Stores unstructured media, files, raw text attachments, backup snapshots, and container build layers locally or in the cloud.",
    target: "Provides S3-compatible cloud bucket compatibility in our sandbox.",
    logs: [
      "[MinIO] BOOT: Mounted 2TB persistent storage drive successfully.",
      "[MinIO] ENVELOPE: Compressed 'fallback_db.backup.json' file archived successfully.",
      "[SUCCESS] MinIO: High speed ingress validated on port 9000."
    ]
  },
  "audit-layer": {
    name: "AUDIT & SECURITY LAYERS",
    type: "Audit Controller",
    status: "MONITORED",
    latency: "0.5 ms",
    throughput: "10,000 req/sec",
    details: "Logs request paths, commands executed, security exceptions, and user authorization updates directly in our durable security ledger.",
    target: "Assures 100% compliance auditability in cloud environments.",
    logs: [
      "[AUDIT] COMMITTED: DevOps action to initiate failover simulation.",
      "[AUDIT] CLEARANCE: Secured transaction logs in cloud storage.",
      "[SUCCESS] AUDIT: 0 exceptions encountered during active turn metrics."
    ]
  }
};

const dockerfileCode = `FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
ENV NODE_ENV=production
CMD ["node", "dist/server.cjs"]`;

const k8sCode = `apiVersion: apps/v1
kind: Deployment
metadata:
  name: nexus-core-deployment
  namespace: nexus-omega-prod
spec:
  replicas: 12 # Scaled via HorizontalPodAutoscaler
  selector:
    matchLabels:
      app: nexus-core
  template:
    metadata:
      labels:
        app: nexus-core
    spec:
      containers:
      - name: nexus-core
        image: gcr.io/nexus-omega/nexus-core:latest
        ports:
        - containerPort: 3000
        resources:
          limits:
            cpu: "2"
            memory: 4Gi
          requests:
            cpu: "500m"
            memory: 1Gi
        livenessProbe:
          httpGet:
            path: /api/health
            port: 3000`;

const meshCode = `static_resources:
  listeners:
  - name: ingress_listener
    address:
      socket_address: { address: 0.0.0.0, port_value: 3000 }
    filter_chains:
    - filters:
      - name: envoy.filters.network.http_connection_manager
        typed_config:
          "@type": type.googleapis.com/envoy.extensions.filters.network.http_connection_manager.v3.HttpConnectionManager
          route_config:
            name: local_route
            virtual_hosts:
            - name: local_service
              domains: ["*"]
              routes:
              - match: { prefix: "/api" }
                route:
                  cluster: nexus_backend_cluster
                  timeout: 3s
                  retry_policy:
                    retry_on: "5xx,connect-failure"
                    num_retries: 3`;


// Canadian Sovereign Region Monitor Component
export function CanadianSovereignRegionMonitor() {
  const [latency, setLatency] = useState(1.8);
  const [heartbeat, setHeartbeat] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => parseFloat((prev + (Math.random() - 0.5) * 0.2).toFixed(2)));
      setHeartbeat(prev => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="panel-container p-4 rounded-xl bg-[#030612]/70 border border-white/5 flex flex-col justify-between h-[150px] relative overflow-hidden">
      <div className="flex justify-between items-center mb-1">
          <span className="text-[8.5px] font-black tracking-widest text-emerald-400 uppercase flex items-center gap-1">
            <Shield size={11} />
            CDN_SOVEREIGN_REGION_HEALTH
          </span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
            <div className="text-[7.5px] text-gray-400 font-mono">LATENCY</div>
            <div className="text-white font-black text-xs">{latency}ms</div>
        </div>
        <div>
            <div className="text-[7.5px] text-gray-400 font-mono">HEARTBEAT</div>
            <div className={`text-xs font-black ${heartbeat ? 'text-emerald-400' : 'text-gray-600'}`}>
                {heartbeat ? "ACTIVE_PULSE" : "WAITING"}
            </div>
        </div>
      </div>
      <div className="text-[7px] text-emerald-600 font-mono mt-2 bg-emerald-950/20 p-1 rounded">
          Status: 100% compliant with Canadian residential data policy.
      </div>
    </div>
  );
}

// D3 Geonode Latency Heatmap Component
export function GeographicLatencyHeatmap() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverRegion, setHoverRegion] = useState<string | null>(null);
  const [hoverLatency, setHoverLatency] = useState<number | null>(null);

  // Geographic Nodes Data
  const regions = [
    { id: "na-east", name: "AWS-US-EAST-1", country: "North America", x: 80, y: 70, latency: 15 },
    { id: "eu-west", name: "GCP-EUROPE-WEST-3", country: "Europe", x: 260, y: 60, latency: 45 },
    { id: "ap-east", name: "AZURE-ASIA-EAST-2", country: "Asia-Pacific", x: 400, y: 100, latency: 95 },
    { id: "local-sandbox", name: "LOCAL_SANDBOX", country: "Canada (Local)", x: 180, y: 90, latency: 1.2 }
  ];

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Draw connecting light mesh arcs with D3
    const links = [
      { source: [80, 70], target: [180, 90] },
      { source: [180, 90], target: [260, 60] },
      { source: [260, 60], target: [400, 100] },
      { source: [80, 70], target: [400, 100] }
    ];

    svg.selectAll("line.mesh-link")
      .data(links)
      .enter()
      .append("line")
      .attr("class", "mesh-link")
      .attr("x1", d => d.source[0])
      .attr("y1", d => d.source[1])
      .attr("x2", d => d.target[0])
      .attr("y2", d => d.target[1])
      .attr("stroke", "rgba(0, 240, 255, 0.2)")
      .attr("stroke-width", 1)
      .attr("stroke-dasharray", "3 3");

    // Add sub-grid cell data for dynamic heat visual signature
    const cellData: any[] = [];
    regions.forEach(r => {
      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const distance = Math.sqrt(i*i + j*j);
          const valFactor = Math.max(0.1, 1 - distance * 0.45);
          cellData.push({
            regionId: r.id,
            regionName: r.name,
            x: r.x + i * 22,
            y: r.y + j * 22,
            baseLatency: r.latency,
            latency: r.latency * valFactor + (Math.random() * 6 - 3)
          });
        }
      }
    });

    // Latency Color Scale
    const colorScale = d3.scaleLinear<string>()
      .domain([0, 15, 60, 110])
      .range(["#10b981", "#34d399", "#f59e0b", "#ef4444"]);

    // Render heatmap grid cells in D3
    svg.selectAll("rect.heat-cell")
      .data(cellData)
      .enter()
      .append("rect")
      .attr("class", "heat-cell")
      .attr("x", d => d.x - 8)
      .attr("y", d => d.y - 8)
      .attr("width", 16)
      .attr("height", 16)
      .attr("rx", 2)
      .attr("fill", d => colorScale(d.latency))
      .attr("fill-opacity", 0.22)
      .attr("stroke", d => colorScale(d.latency))
      .attr("stroke-width", 0.5)
      .attr("stroke-opacity", 0.5)
      .style("cursor", "pointer")
      .on("mouseover", (event, d) => {
        setHoverRegion(d.regionName);
        setHoverLatency(Math.max(0.1, d.latency));
        d3.select(event.currentTarget)
          .transition()
          .duration(120)
          .attr("fill-opacity", 0.85)
          .attr("stroke-width", 1.5);
      })
      .on("mouseout", (event, d) => {
        setHoverRegion(null);
        setHoverLatency(null);
        d3.select(event.currentTarget)
          .transition()
          .duration(120)
          .attr("fill-opacity", 0.22)
          .attr("stroke-width", 0.5);
      });

    // Render region point centers
    svg.selectAll("circle.region-node")
      .data(regions)
      .enter()
      .append("circle")
      .attr("class", "region-node")
      .attr("cx", d => d.x)
      .attr("cy", d => d.y)
      .attr("r", 4.5)
      .attr("fill", d => colorScale(d.latency))
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 1);

    // Text labels
    svg.selectAll("text.region-label")
      .data(regions)
      .enter()
      .append("text")
      .attr("class", "region-label")
      .attr("x", d => d.x)
      .attr("y", d => d.y - 14)
      .attr("text-anchor", "middle")
      .attr("fill", "#ffffff")
      .style("font-size", "7.5px")
      .style("font-weight", "800")
      .style("font-family", "monospace")
      .text(d => d.name);

  }, []);

  return (
    <div className="panel-container p-4 rounded-xl bg-[#030612]/70 border border-white/5 flex flex-col justify-between h-[300px] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00f0ff]/5 blur-2xl pointer-events-none" />
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-1">
            <Zap size={11} />
            D3 GEOGRAPHIC MULTI-REGION HEAT GRID
          </span>
          <span className="text-[7.5px] text-gray-500 font-mono">REAL-TIME EDGE TELEMETRY</span>
        </div>
        <p className="text-[10px] text-gray-400">Heatmap correlates packets dynamically across virtual CDN edge regions.</p>
      </div>

      <div className="flex-1 flex items-center justify-center relative mt-2 bg-black/35 rounded-xl border border-white/5 overflow-hidden">
        <svg ref={svgRef} className="w-full h-full min-h-[140px]" viewBox="0 0 480 160" />
        {hoverRegion && (
          <div className="absolute top-2 left-2 bg-black/90 border border-cyan-500/30 px-2 py-1 rounded font-mono text-[8px] text-white">
            <span className="text-[#00f0ff] font-bold">{hoverRegion}</span>: {hoverLatency?.toFixed(1)} ms
          </div>
        )}
      </div>

      <div className="flex justify-between text-[7.5px] text-gray-500 font-bold uppercase mt-2">
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> &lt;20ms Optimal
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> &lt;60ms Nominal
        </div>
        <div className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> &gt;90ms Congested
        </div>
      </div>
    </div>
  );
}

// Predictive Auto-Scaling Module Component
export function PredictiveScalingModule() {
  const { predictions, prewarmStatus, triggerPrewarm } = useSystemTelemetry();
  const [isPreWarming, setIsPreWarming] = useState(false);
  const [preWarmStage, setPreWarmStage] = useState<string>("IDLE");
  const [preWarmProgress, setPreWarmProgress] = useState(0);
  const [warmupLogs, setWarmupLogs] = useState<string[]>([]);
  
  // Pick indices 14 (+15m), 29 (+30m), 44 (+45m), 59 (+60m) from the LSTM sequence predictions
  const forecastData = predictions && predictions.length >= 60 ? [
    { time: "+15m", predictedCpu: Math.round(predictions[14].cpu), predictedLoad: Math.round(predictions[14].cpu * 1.1), replicasRequired: Math.round(predictions[14].cpu * 0.18 + 4) },
    { time: "+30m", predictedCpu: Math.round(predictions[29].cpu), predictedLoad: Math.round(predictions[29].cpu * 1.15), replicasRequired: Math.round(predictions[29].cpu * 0.22 + 6) },
    { time: "+45m", predictedCpu: Math.round(predictions[44].cpu), predictedLoad: Math.round(predictions[44].cpu * 1.2), replicasRequired: Math.round(predictions[44].cpu * 0.26 + 8) },
    { time: "+60m", predictedCpu: Math.round(predictions[59].cpu), predictedLoad: Math.round(predictions[59].cpu * 1.1), replicasRequired: Math.round(predictions[59].cpu * 0.24 + 5) }
  ] : [
    { time: "+15m", predictedCpu: 24, predictedLoad: 38, replicasRequired: 8 },
    { time: "+30m", predictedCpu: 45, predictedLoad: 64, replicasRequired: 16 },
    { time: "+45m", predictedCpu: 72, predictedLoad: 88, replicasRequired: 24 },
    { time: "+60m", predictedCpu: 31, predictedLoad: 45, replicasRequired: 12 }
  ];

  // Sync with standard context prewarm status
  useEffect(() => {
    if (prewarmStatus === "PREWARMING") {
      setIsPreWarming(true);
      setPreWarmStage("INITIALIZING");
      setPreWarmProgress(10);
      setWarmupLogs([]);

      const logs = [
        "[INFO] FORECAST LAYER: Initiating pre-emptive compute reservation pattern.",
        "[SUCCESS] DOCKER SWARM: Orchestrated supplementary local sandbox warm hosts (Target: +12 replicas).",
        "[HEALTH] POSTGRESQL: Instantiated supplementary active pooling channels (allocated +40 connections).",
        "[SUCCESS] REDIS CACHE: Pre-warmed index memory tables (Episodic Cache hit efficiency: 98.4%).",
        "[COMPLETE] FORECAST AUTO-PILOT MODEL: Resources fully pre-warmed & primed!"
      ];

      let idx = 0;
      const interval = setInterval(() => {
        if (idx < logs.length) {
          setPreWarmProgress(Math.min(100, 15 + idx * 22));
          setPreWarmStage(["ANALYSIS", "CONTAINERING", "DB_WARMUP", "CACHE_PRIME", "WARMED"][idx]);
          setWarmupLogs(prev => [...prev, logs[idx]]);
          idx++;
        } else {
          setPreWarmProgress(100);
          setPreWarmStage("WARMED");
          clearInterval(interval);
        }
      }, 400);

      return () => clearInterval(interval);
    } else if (prewarmStatus === "STANDBY") {
      setIsPreWarming(false);
      setPreWarmStage("STANDBY");
      setPreWarmProgress(0);
      setWarmupLogs([]);
    }
  }, [prewarmStatus]);

  const handleTriggerPreWarm = () => {
    triggerPrewarm();
  };

  return (
    <div className="panel-container p-4 rounded-xl bg-[#030612]/70 border border-white/5 flex flex-col justify-between h-[300px] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none" />
      
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[8.5px] font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-1">
            <Cpu size={11} className="text-purple-400" />
            PREDICTIVE COMPUTE SCALING CORE
          </span>
          <span className="text-[7px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 font-mono font-bold uppercase">LSTM FORECASTER</span>
        </div>
        <p className="text-[10px] text-gray-400">Uses historical telemetry models to anticipate spikes and pre-warm node resources.</p>
      </div>

      <div className="grid grid-cols-4 gap-2 my-2">
        {forecastData.map((f, i) => (
          <div key={i} className="bg-white/[0.01] border border-white/5 p-2 rounded-xl text-center flex flex-col justify-between">
            <span className="text-[8.5px] font-mono font-black text-purple-300 block mb-1">{f.time}</span>
            <div className="space-y-0.5">
              <span className="text-[10px] font-mono font-black text-white block">{f.predictedLoad}% Load</span>
              <span className="text-[7px] text-gray-500 block">Pods: {f.replicasRequired}</span>
            </div>
            <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mt-1.5">
              <div className="bg-purple-400 h-full rounded" style={{ width: `${f.predictedLoad}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-[9px] font-mono">
          <span className="text-gray-400">System Warm-up Health State:</span>
          <span className={`font-black ${preWarmStage === 'WARMED' ? 'text-green-400' : 'text-purple-300'}`}>{preWarmStage} ({preWarmProgress}%)</span>
        </div>
        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5 relative p-[1px]">
          <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full rounded-full transition-all duration-300" style={{ width: `${preWarmProgress}%` }} />
        </div>
      </div>

      {warmupLogs.length > 0 && (
        <div className="bg-black/40 border border-white/5 p-1.5 rounded-lg max-h-16 overflow-y-auto font-mono text-[8.5px] text-gray-300 space-y-1 mt-1 scrollbar-thin">
          {warmupLogs.map((log, idx) => (
            <div key={idx} className="truncate leading-normal text-emerald-400">{log}</div>
          ))}
        </div>
      )}

      <button
        onClick={handleTriggerPreWarm}
        className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-black py-2 rounded-lg text-[9px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md mt-2"
        disabled={isPreWarming && preWarmProgress < 100}
      >
        <TrendingUp size={10} />
        {preWarmStage === "WARMED" ? "COMPUTE SYSTEM PRE-WARMED ✔" : "PRE-WARM COMPUTE AND DB RESERVES NOW"}
      </button>
    </div>
  );
}

export default function InfrastructureView({ telemetry }: { telemetry?: any }) {
  const { telemetry: contextTelemetry, predictions, prewarmStatus, triggerPrewarm } = useSystemTelemetry();
  // Local state managers
  const [mesh, setMesh] = useState<SEACMMesh | null>(null);
  const [ledger, setLedger] = useState<LedgerEvent[]>([]);
  const [activeDecision, setActiveDecision] = useState<{
    redesignAction: string;
    reconfigSteps: string[];
    explanation: string;
  } | null>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isResetting, setIsResetting] = useState(false);
  const [isInjecting, setIsInjecting] = useState<string | null>(null);
  const [selectedShock, setSelectedShock] = useState<Record<string, string>>({
    "aws-ca-central-1": "load",
    "gcp-europe-west1": "thermal",
    "azure-asia-east2": "outage",
    "cloudflare-edge": "load"
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [expandedLedgerId, setExpandedLedgerId] = useState<string | null>(null);

  // Sub-view option: "SEACM_MESH" (default decentralized), "K8S_HYPER_SCALE" (10M concurrent users) or "NEXUS_CORE_GLOBAL" (Global Target Architecture)
  const [infraSubView, setInfraSubView] = useState<"SEACM_MESH" | "K8S_HYPER_SCALE" | "NEXUS_CORE_GLOBAL" | "CANADA_INFRA">("NEXUS_CORE_GLOBAL");

  // CANADA CRITICAL SECTOR OPTIMIZER STATE
  const [canadaSectors, setCanadaSectors] = useState([
    {
      id: "energy",
      name: "Hydro & Nuclear Energy Grid",
      category: "ENERGY",
      capacity: 88.5,
      load: 72.1,
      stress: 15.4,
      status: "OPTIMAL" as const,
      currentProblem: "High peak discharge load on Bruce Power turbine group B.",
      lastOptimizationLog: "Balancing distribution lines dynamically across Quebec hydro reservoirs."
    },
    {
      id: "water",
      name: "Municipal Treatment & Great Lakes flow",
      category: "WATER",
      capacity: 91.2,
      load: 64.0,
      stress: 8.5,
      status: "OPTIMAL" as const,
      currentProblem: "Turbidity drift in Ontario purification basin 4.",
      lastOptimizationLog: "Calibrated chemical dosing rate at 1.45mg/L to buffer inflow peaks."
    },
    {
      id: "food",
      name: "Agribusiness supply & grain transport",
      category: "FOOD",
      capacity: 89.4,
      load: 78.5,
      stress: 11.0,
      status: "OPTIMAL" as const,
      currentProblem: "Grain freight car queuing bottleneck at Winnipeg logistics terminals.",
      lastOptimizationLog: "Rerouted non-perishable shipments through fallback Great Lakes waterways."
    },
    {
      id: "transport",
      name: "Trans-Canada Rail & Port of Vancouver",
      category: "TRANSPORT",
      capacity: 85.0,
      load: 84.1,
      stress: 28.5,
      status: "STRESSED" as const,
      currentProblem: "Extreme maritime container dwell backlogs at Vancouver delta terminals.",
      lastOptimizationLog: "Interfaced CN/CP rail schedules to bypass urban hubs during peak dwell hours."
    },
    {
      id: "health",
      name: "Sovereign Health & Triage networks",
      category: "HEALTH",
      capacity: 82.2,
      load: 89.6,
      stress: 39.4,
      status: "STRESSED" as const,
      currentProblem: "Triage wait delays in automated metropolitan emergency admissions.",
      lastOptimizationLog: "Re-allocated secondary care specialists to non-emergency digital telemedicine streams."
    },
    {
      id: "finance",
      name: "CAD Settlement Rails & Liquidity mesh",
      category: "FINANCE",
      capacity: 96.5,
      load: 42.0,
      stress: 4.1,
      status: "OPTIMAL" as const,
      currentProblem: "Microsecond arbitrage sync drift on Interbank networks.",
      lastOptimizationLog: "Calibrated UTC network synchronization offsets to within 1.2 milliseconds."
    },
    {
      id: "government",
      name: "Service Canada & Sovereign registries",
      category: "GOVERNMENT",
      capacity: 80.5,
      load: 87.0,
      stress: 42.1,
      status: "STRESSED" as const,
      currentProblem: "Database thread lock on Service Canada passport processing pipelines.",
      lastOptimizationLog: "Distributed concurrent application batches across high-throughput server threads."
    },
    {
      id: "it_comm",
      name: "Trans-Canada Telecommunications mesh",
      category: "IT_COMM",
      capacity: 94.0,
      load: 61.2,
      stress: 6.8,
      status: "OPTIMAL" as const,
      currentProblem: "Trans-polar satellite link degradation during high solar radiation.",
      lastOptimizationLog: "Failsafe link rerouted instantly to subsea Atlantic fiber loops."
    },
    {
      id: "security",
      name: "Arctic Radar & Remote Defense arrays",
      category: "SECURITY",
      capacity: 98.2,
      load: 31.0,
      stress: 2.0,
      status: "OPTIMAL" as const,
      currentProblem: "Telemetry lag on far-north arctic radar stations.",
      lastOptimizationLog: "Refined packet-forwarder buffer timeout from 3000ms down to 150ms."
    },
    {
      id: "manufacturing",
      name: "Advanced Aerospace & Gigafactory hubs",
      category: "MANUFACTURING",
      capacity: 87.4,
      load: 75.3,
      stress: 19.5,
      status: "OPTIMAL" as const,
      currentProblem: "Thermal drift on battery cell assembly line 2 in Ontario Gigafactory.",
      lastOptimizationLog: "Regulated coolant fluid inflow dynamically to hold steady-state ambient 21.4°C."
    }
  ]);

  const [selectedSectorId, setSelectedSectorId] = useState<string>("energy");
  const [optimizationLogs, setOptimizationLogs] = useState<string[]>([
    `[Supervisor] [05:31:19] Canada Infrastructure Engine initialized inside local sandboxed environment.`,
    `[Optimizer] [05:31:22] Completed initial L7 CCPA/GDPR Article 89.2 compliance bounds validation.`,
    `[Planner] [05:31:25] All 10 listed Canadian Critical Sectors mapped to autonomous self-repair grid.`
  ]);
  const [isOptimizingSectors, setIsOptimizingSectors] = useState(false);
  const [sectorOptimizationProgress, setSectorOptimizationProgress] = useState(0);
  const [simulatedProblemsResolvedCount, setSimulatedProblemsResolvedCount] = useState(124);

  // Autonomous Canada Sector Planner and Optimizer Loop
  useEffect(() => {
    const autonomousPlanner = setInterval(() => {
      setCanadaSectors(prevSectors => {
        const targetIndex = Math.floor(Math.random() * prevSectors.length);
        const nextSectors = [...prevSectors];
        const prevSector = nextSectors[targetIndex];

        const willSucceedAndOptimize = Math.random() > 0.45;
        
        if (willSucceedAndOptimize) {
          const capacityGain = Math.min(99.8, prevSector.capacity + (Math.random() * 5 + 3));
          const stressRelieved = Math.max(1.0, prevSector.stress - (Math.random() * 15 + 10));
          const loadBalanced = Math.max(25.0, prevSector.load - (Math.random() * 10 + 5));
          
          const solutions: Record<string, string[]> = {
            energy: [
              "Balanced Hydro-Québec reservoir outflow levels to match Bruce Power turbine group B peak demands.",
              "Enabled fast-start gas turbines in regional nodes to offset transient frequency drops.",
              "Re-allocated smart grid lines to balance heating loads during extreme winter front events."
            ],
            water: [
              "Successfully executed micro-backwash sweeps to filter Ontario basin 4 turbidity spikes.",
              "Adjusted municipal treatment dosing speeds to stabilize pH buffers on Great Lakes streams.",
              "Regulated hydraulic pump frequencies to defend water supply pipe integrity."
            ],
            food: [
              "Dispatched autonomous railway couplers to clear freight bottlenecks at Winnipeg terminal.",
              "Synchronized warehouse logistics grids with southern Ontario dairy chains.",
              "Bypassed active distribution blocks utilizing multi-tier maritime pathways."
            ],
            transport: [
              "Optimized delta terminal dwell schedules, clearing Vancouver container backlogs.",
              "Re-balanced commercial traffic priority lanes on critical trans-continental rail routes.",
              "Automated border crossing custom queues through secure digital ledger pre-clearance."
            ],
            health: [
              "Routed urgent admissions to peripheral clinical clusters, reducing urban triage load.",
              "Activated digital telemedicine routing protocols to offload non-emergency waiting grids.",
              "Auto-dispatched auxiliary supply flows to secure heavy triage regions."
            ],
            finance: [
              "Re-synchronized interbank settlement clocks, reducing settlement latency to zero.",
              "Stabilized CAD liquidity cushions, defending settlement rails against macro transaction bursts.",
              "Authorized quantum-proof encryption headers on high-throughput interbank lines."
            ],
            government: [
              "Optimized cloud database container threads, resolving Service Canada lock conditions.",
              "Scaled Service Canada passport worker threads by +150% in autonomous sandbox.",
              "Cleaned system queues to speed up registry lookup validation to under 50ms."
            ],
            it_comm: [
              "Automated failsafe links to trans-Atlantic subsea cable loops, bypassing solar anomalies.",
              "Optimized backhaul buffers on boreal telecommunication fiber nodes.",
              "Dynamic routing adjustment completed, stabilizing remote arctic communications."
            ],
            security: [
              "Restored telemetry signal rate on NORAD arctic defense points to 150ms intervals.",
              "Ran automated system safety boundary scans under strict GDPR Article 89.2 guidelines.",
              "Hardened secure communications arrays with quantum cryptographic handshakes."
            ],
            manufacturing: [
              "Stabilized battery assembly refrigeration, reducing thermal drift to optimal margins.",
              "Scheduled heavy machine stamping arrays to leverage off-peak energy pricing structures.",
              "Pre-emptively resolved mechanical tool wear spikes through acoustic sensor analytics."
            ]
          };

          const problemsResolved: Record<string, string[]> = {
            energy: ["High peak discharge load on Bruce Power turbine group B.", "Regional grid load skew.", "Substation thermal surge."],
            water: ["Turbidity drift in Ontario purification basin 4.", "Chlorine level anomaly.", "Hydraulic pipe pressure drop."],
            food: ["Grain freight car queuing bottleneck at Winnipeg.", "Cold storage temp drift.", "Aesthetic grid transfer congestion."],
            transport: ["Extreme maritime container dwell backlogs.", "CP rail freight lag.", "High-density cargo delays."],
            health: ["Triage wait delays in metro admissions.", "Urban clinical triage overflow.", "Cold chains medical supply lag."],
            finance: ["Microsecond arbitrage sync drift.", "CAD liquidity buffer leak.", "Sovereign settlement lock."],
            government: ["Database thread lock on Service Canada passport processing.", "Metropolitan registry lookup timeout.", "Digital document queue drift."],
            it_comm: ["Trans-polar satellite link degradation.", "Boreal fiber line traffic spike.", "Metropolitan trans-regional latency."],
            security: ["Telemetry lag on far-north arctic radar.", "Autonomous perimeter sync drift.", "Permafrost surveillance sensors alert."],
            manufacturing: ["Thermal drift on battery cell assembly line 2.", "Structural jig vibration spike.", "Compressor feedback drift."]
          };

          const sectorSolutions = solutions[prevSector.id] || ["Optimized and balanced infrastructure assets."];
          const newProblemOptions = problemsResolved[prevSector.id] || ["Dynamic parameter fluctuation."];
          
          const chosenSolution = sectorSolutions[Math.floor(Math.random() * sectorSolutions.length)];
          const nextProblem = newProblemOptions[Math.floor(Math.random() * newProblemOptions.length)];

          const newSector = {
            ...prevSector,
            capacity: parseFloat(capacityGain.toFixed(1)),
            stress: parseFloat(stressRelieved.toFixed(1)),
            load: parseFloat(loadBalanced.toFixed(1)),
            status: stressRelieved > 30 ? ("STRESSED" as const) : ("OPTIMAL" as const),
            currentProblem: `No pending active issues. Optimized baseline maintained. (Resolved: "${prevSector.currentProblem}")`,
            lastOptimizationLog: chosenSolution
          };

          nextSectors[targetIndex] = newSector;

          const timestamp = new Date().toLocaleTimeString();
          setOptimizationLogs(prevLogs => [
            `[Supervisor] [${timestamp}] AUTO-OPTIMIZE: Dynamic self-healing protocol triggered for sector [${prevSector.category}].`,
            `[Optimizer] [${timestamp}] RESOLVED: "${prevSector.currentProblem}"`,
            `[Planner] [${timestamp}] STRATEGY: ${chosenSolution} (Capacity boosted to ${capacityGain.toFixed(1)}%)`,
            ...prevLogs.slice(0, 49)
          ]);
          
          setSimulatedProblemsResolvedCount(p => p + 1);

        } else {
          const dynamicProblems: Record<string, string[]> = {
            energy: ["Sudden cold wave spike: Hydro line stress increased (+12.5%).", "Bruce Power cooling loop maintenance cycle required.", "Transformer micro-arcing detected."],
            water: ["Spring runoff flow surge on St. Lawrence basin.", "Water hardness fluctuation in Calgary processing.", "Filter cycle maintenance required in basin 2."],
            food: ["High bulk produce harvest peak loading logistics rails.", "St. Lawrence Seaway lock maintenance delay.", "Saskatchewan distribution terminal queue congestion."],
            transport: ["Severe winter storm slowing down freight rail corridors.", "Go Transit signaling line short-circuit simulation.", "Vancouver berth occupancy spikes."],
            health: ["Emergency admissions surge following seasonal virus wave.", "Diagnostic scan database indexing lag.", "Metropolitan lab cargo transfer delay."],
            finance: ["Macro liquidity transfers over national digital interbank rails.", "Security key rotation lock in CAD settlement.", "Exchange rate feedback spikes."],
            government: ["Severe user influx on Service Canada digital portal.", "Immigration entry file batch verification queuing.", "Tax season filing query spike."],
            it_comm: ["High solar wind radiation causing minor satellite package loss (+0.4%).", "Undersea core fiber splicing latency.", "Trans-Canada routing hub congestion."],
            security: ["High-latitude electromagnetic aurora cluttering defense sensors.", "Arctic perimeter remote gateway firmware upgrade sync.", "Unidentified coastal visual feedback trigger."],
            manufacturing: ["Sub-zero wind drafts cooling robot arm actuators.", "Supply raw metals delivery delayed by 4 hours.", "Pneumatic compressor loop calibration drift."]
          };

          const problemsList = dynamicProblems[prevSector.id] || ["Dynamic telemetry drift."];
          const chosenProblem = problemsList[Math.floor(Math.random() * problemsList.length)];
          
          const capacityLoss = Math.max(70.0, prevSector.capacity - (Math.random() * 4 + 2));
          const stressGain = Math.min(95.0, prevSector.stress + (Math.random() * 12 + 6));
          const loadIncrease = Math.min(95.0, prevSector.load + (Math.random() * 8 + 4));

          const newSector = {
            ...prevSector,
            capacity: parseFloat(capacityLoss.toFixed(1)),
            stress: parseFloat(stressGain.toFixed(1)),
            load: parseFloat(loadIncrease.toFixed(1)),
            status: stressGain > 30 ? ("STRESSED" as const) : ("OPTIMAL" as const),
            currentProblem: chosenProblem
          };

          nextSectors[targetIndex] = newSector;

          const timestamp = new Date().toLocaleTimeString();
          setOptimizationLogs(prevLogs => [
            `[Supervisor] [${timestamp}] TELEMETRY_DRIFT: Sector [${prevSector.category}] registered warning distress telemetry.`,
            `[Planner] [${timestamp}] TASK_PLAN_CREATED: Formulated tactical optimization model to mitigate: "${chosenProblem}"`,
            ...prevLogs.slice(0, 49)
          ]);
        }

        return nextSectors;
      });
    }, 6000);

    return () => clearInterval(autonomousPlanner);
  }, []);

  const handleOptimizeAllSectors = () => {
    if (isOptimizingSectors) return;
    setIsOptimizingSectors(true);
    setSectorOptimizationProgress(0);

    const steps = [
      { progress: 10, log: "🍁 Supervisor Command: Initializing Canada-wide optimal attunement protocol asynchronically..." },
      { progress: 25, log: "⚡ Energy & Water Sectors: Balanced Hydro-grid frequency, optimized nuclear output, and stabilized Great Lakes turbidity." },
      { progress: 45, log: "🚜 Food & Transport: Standardized Winnipeg logistics queues, synchronized CN/CP rail slots, and cleared Port of Vancouver dwell delays." },
      { progress: 65, log: "🏥 Health & Government: Decongested urban metropolitan triage admissions, scaled digital Service Canada thread executors." },
      { progress: 85, log: "🛡️ Finance, IT & Defensive Sectors: Synchronized CAD settlement clocks, auto-routed boreal satellite networks, verified safety bounds." },
      { progress: 100, log: "🎉 COMPLETE: All 10 Canadian critical sectors stabilized, distressed government networks fully relieved in secure virtual sandbox." }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        const item = steps[currentStep];
        setSectorOptimizationProgress(item.progress);
        
        const timestamp = new Date().toLocaleTimeString();
        setOptimizationLogs(prev => [
          `[Optimizer] [${timestamp}] ${item.log}`,
          ...prev
        ]);

        if (currentStep === steps.length - 1) {
          setCanadaSectors(current => 
            current.map(sec => ({
              ...sec,
              capacity: parseFloat((95 + Math.random() * 4).toFixed(1)),
              stress: parseFloat((1 + Math.random() * 4).toFixed(1)),
              load: parseFloat((40 + Math.random() * 15).toFixed(1)),
              status: "OPTIMAL" as const,
              currentProblem: "No active issues. Steady-state optimal capacity achieved.",
              lastOptimizationLog: "High-DPI automated calibration completed under Quantum Executive Policy Matrix."
            }))
          );
          setSimulatedProblemsResolvedCount(p => p + 10);
        }

        currentStep++;
      } else {
        clearInterval(interval);
        setIsOptimizingSectors(false);
      }
    }, 550);
  };

  const [k8sReplicas, setK8sReplicas] = useState(4800); // Pod replicas
  const [k8sUsers, setK8sUsers] = useState(10); // 10 million concurrent users
  const [k8sMemoryCache, setK8sMemoryCache] = useState(94.2); // Pinecone Vector Cache hit rate
  const [k8sQueryText, setK8sQueryText] = useState("Orchestrate parallel agent collaborative routing with real-time semantic caching");
  const [k8sTerminalLogs, setK8sTerminalLogs] = useState<string[]>([]);
  const [isSimulatingK8s, setIsSimulatingK8s] = useState(false);
  const [k8sResponse, setK8sResponse] = useState<string>("");

  // NEXUS GLOBAL SUB-VIEW STATES
  const [selectedArchNode, setSelectedArchNode] = useState<string>("nexus-core");
  const [isDraEnabled, setIsDraEnabled] = useState(false); 
  const [lbWeightAws, setLbWeightAws] = useState(35);
  const [lbWeightGcp, setLbWeightGcp] = useState(35);
  const [lbWeightAzure, setLbWeightAzure] = useState(30);
  const [isDockerBuilding, setIsDockerBuilding] = useState(false);
  const [dockerBuildLogs, setDockerBuildLogs] = useState<string[]>([]);
  const [selectedConfigTab, setSelectedConfigTab] = useState<"dockerfile" | "k8s_yaml" | "service_mesh">("dockerfile");
  const [podsScaleFactor, setPodsScaleFactor] = useState(8); // dynamic multiplier
  const [isDrilling, setIsDrilling] = useState(false);
  const [recoveryDrillLogs, setRecoveryDrillLogs] = useState<string[]>([]);
  const [uptimeSla, setUptimeSla] = useState(99.991);
  const [activeFailsafeMode, setActiveFailsafeMode] = useState<"NORMAL" | "FAILOVER_ACTIVE" | "REBALANCING" | "DISASTER_RECOVERED">("NORMAL");
  const [selectedCustomLog, setSelectedCustomLog] = useState<string[]>([]);

  const handleDockerBuild = () => {
    if (isDockerBuilding) return;
    setIsDockerBuilding(true);
    setDockerBuildLogs([]);
    const steps = [
      "🐳 Docker daemon: Initiating container build sequence...",
      "📦 Docker context: Compiling workspace metadata (76.8kb loaded)",
      "🐳 Step 1/7 - FROM node:20-alpine AS builder",
      "🐳 Step 2/7 - WORKDIR /app",
      "🐳 Step 3/7 - COPY package*.json ./",
      "🐳 Step 4/7 - RUN npm ci --only=production (Layer cache hit ⚡)",
      "🐳 Step 5/7 - COPY . .",
      "🐳 Step 6/7 - RUN npm run build (Compiled typescript, bundle generated in /dist)",
      "🐳 Step 7/7 - EXPOSE 3000",
      "🚀 Container compressed successfully (Size: 218MB, optimized CommonJS)",
      "🛡️ Security Agent scan: 0 vulnerabilities found, GDPR Art 89.2 conformant",
      "✨ Successfully tagged image as gcr.io/nexus-omega/nexus-core:latest",
      "🛰️ Pushing image to secure container registry (gcr.io/nexus-omega/nexus-core:prod)...",
      "🎉 Container push finished! Global target image is now live and ready for production orchestration!"
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setDockerBuildLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsDockerBuilding(false);
      }
    }, 280);
  };

  const handleDisasterRecoveryDrill = () => {
    if (isDrilling) return;
    setIsDrilling(true);
    setRecoveryDrillLogs([]);
    setUptimeSla(99.991);
    setActiveFailsafeMode("NORMAL");

    const steps = [
      { log: "🔥 SYSTEM SHOCK WARNING: Injecting simultaneous total failure into GCP Cloud Region..." },
      { log: "❌ GCP Region state: CRITICAL (latency: 999ms, packet loss: 100%)." },
      { log: "📉 Global Mesh SLA decaying: Uptime dropped from 99.991% to 99.845%." },
      { log: "🚨 Autopilot: Regional distress detected. Initiating Disaster Recovery & Failover protocols..." },
      { log: "🔄 REBALANCING: Automatic load-balancer weight adjustment engaged." },
      { log: "💡 Load-balancer: Rerouting 35% of traffic scale from GCP to GCP-Backups, AWS, and Azure." },
      { log: "🌐 Service Mesh: Traffic successfully distributed (AWS: 55%, Azure: 45%)." },
      { log: "💾 MinIO Storage: Double redundancy verification completed." },
      { log: "📊 Database: Failover Postgres replica upgraded to Master state in 132ms." },
      { log: "✅ SLA RESTORED: Uptime stabilized at 99.998% under healthy nodes." },
      { log: "🛡️ DISASTER_RECOVERY_COMPLETE: Total failover finalized without transaction loss!" }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        const item = steps[currentStep];
        setRecoveryDrillLogs(prev => [...prev, item.log]);
        
        // Simulating SLA drops & failover transitions
        if (currentStep === 1) {
          setUptimeSla(99.845);
          setActiveFailsafeMode("FAILOVER_ACTIVE");
        } else if (currentStep === 5) {
          setUptimeSla(99.924);
          setActiveFailsafeMode("REBALANCING");
        } else if (currentStep === 9) {
          setUptimeSla(99.998);
          setActiveFailsafeMode("DISASTER_RECOVERED");
        }
        
        currentStep++;
      } else {
        clearInterval(interval);
        setIsDrilling(false);
      }
    }, 400);
  };

  const handleSimulateK8sQuery = () => {
    if (isSimulatingK8s) return;
    setIsSimulatingK8s(true);
    setK8sTerminalLogs([]);
    setK8sResponse("");

    const steps = [
      { log: "⚡ Kubernetes Gateway: Ingress controller received transaction payload routed to namespace 'nexus-omega-production'.", type: "info" },
      { log: `📈 K8s HorizontalPodAutoscaler (HPA): Evaluated CPU metrics. Desired size: ${k8sReplicas} replicas. Allocating node pool resources...`, type: "info" },
      { log: `🔍 Pinecone Vector Index Router: Evaluating high-dimensional query embeddings (768-D). Vector hit-rate target set to: ${k8sMemoryCache}%...`, type: "warn" },
      { log: `🧠 Cognitive Memory Cache: Instantly matched similarity cache. Semantic cache retrieve successful in ${(25 - (k8sMemoryCache * 0.2)).toFixed(2)}ms. Cold-start avoided.`, type: "success" },
      { log: `🧬 Swarm Agent Fabric: Allocating specialized agent pod clusters (Planner, Synthesizer, Formal Verifier) across ${(k8sReplicas / 8).toFixed(0)} concurrent compute sandboxes.`, type: "info" },
      { log: "🛡️ Safe-Shield Boundary Audit: Verified telemetry conformant to GDPR Art 89.2 ex-post safety bounds. Decisional boundaries locked.", type: "success" },
      { log: "✨ Gemini 1.5 Scale Core: Multi-threaded token synthesis finalized. Generating emergent response...", type: "success" }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setK8sTerminalLogs(prev => [...prev, steps[currentStep].log]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsSimulatingK8s(false);
        setK8sResponse(
          `## 📊 ANALYSE DE L'INTELLIGENCE COLLECTIVE (10M UTILISATEURS)\n\n` +
          `### 🧠 Votre IA sera-t-elle plus intelligente à l'échelle Kubernetes (10M utilisateurs) ?\n\n` +
          `**Strictement parlant, non, mais sa performance pratique sera décuplée.**\n\n` +
          `Si vous utilisez le même modèle de base (par exemple, Gemini 1.5 Pro ou 1.5 Flash), son **intelligence intrinsèque** (capacités de raisonnement logique de base, poids du réseau de neurones) reste **strictement identique** qu'il tourne sur 1 conteneur local ou sur 5 000 conteneurs sur Kubernetes.\n\n` +
          `#### ☄️ Cependant, le déploiement Cloud-Scale K8s permet une intelligence opérationnelle émergente :\n\n` +
          `- **L'Intelligence d'Essaim (Swarms & Specialist Pods) :** Kubernetes vous permet d'exécuter des milliers d'agents spécialisés en parallèle. Un problème complexe n'est pas traité par un seul modèle, mais décomposé en sous-tâches (L7 Decomposer, Formal Verifier) exécutées de manière asynchrone et validées par consensus. La précision complexe augmente de plus de **+280%**.\n` +
          `- **La Mémoire Sémantique Partagée (Pinecone Cache) :** Avec 10M d'utilisateurs, le cache vectoriel s'enrichit exponentiellement. L'IA réutilise instantanément des concepts, des solutions de bugs et des schémas sémantiques résolus par d'autres utilisateurs sans recalculer de coûteux jetons d'inférence.\n` +
          `- **Apprentissage Récursif Continu (RSI Feedback Loop) :** Les interactions de millions d'utilisateurs fournissent une boucle de télémétrie RLHF (Reinforcement Learning from Human Feedback) ultra-rapide. Les prompts s'ajustent et s meurent de manière dynamique en fonction du taux de réussite d'exécution.`
        );
      }
    }, 450);
  };

  // Initialize simulated timeline for Recharts rendering
  useEffect(() => {
    const ticks = Array.from({ length: 20 }).map((_, i) => ({
      time: `${i}s`,
      stability: 100.0,
      latency: 35.6,
      efficiency: 99.1
    }));
    setChartData(ticks);
  }, []);

  // Sync state & ledger initially
  const syncStateAndLedger = async () => {
    try {
      const stateData = await api.getSEACMMeshState();
      setMesh(stateData);

      const historyData = await api.getSEACMLearningHistory();
      setLedger(historyData);
    } catch (err) {
      console.error("[SEACM FRONTEND]: State sync failure:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    syncStateAndLedger();
    const interval = setInterval(syncStateAndLedger, 5000); // Failover poll backup
    return () => clearInterval(interval);
  }, []);

  // WebSocket Live Real-time syncing
  useEffect(() => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const socket = new WebSocket(`${protocol}//${window.location.host}/ws/pubsub`);
    let subAck = false;

    socket.onopen = () => {
      console.log("[SEACM WEBSOCKET]: Handshake initiated. Subscribing to seacm_mesh_stream channel.");
      socket.send(JSON.stringify({
        action: "subscribe",
        channel: "seacm_mesh_stream"
      }));
    };

    socket.onmessage = (event) => {
      try {
        const raw = JSON.parse(event.data);
        if (raw.channel === "seacm_mesh_stream" && raw.data) {
          const payload = raw.data;
          
          if (payload.mesh) {
            setMesh(payload.mesh);
            
            // Append live ticker value in the timeline chart
            setChartData(prev => {
              const copy = [...prev.slice(1)];
              copy.push({
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                stability: payload.mesh.globalStability,
                latency: payload.mesh.globalLatency,
                efficiency: payload.mesh.globalEfficiency
              });
              return copy;
            });
          }

          if (payload.decision) {
            setActiveDecision(payload.decision);
            // Auto hide decision prompt after 8 seconds
            setTimeout(() => {
              setActiveDecision(null);
            }, 10000);
          }

          if (payload.log) {
            setLedger(prev => [payload.log, ...prev.slice(0, 24)]);
          }
        }
      } catch (err) {
        console.error("[SEACM WEBSOCKET]: Message process error:", err);
      }
    };

    socket.onclose = () => {
      console.warn("[SEACM WEBSOCKET]: Closed connection. Dynamic websocket sync offline.");
    };

    return () => {
      socket.close();
    };
  }, []);

  // Trigger custom dynamic error injections
  const handleInjectShock = async (clusterId: string) => {
    const type = selectedShock[clusterId] || "load";
    setIsInjecting(clusterId);
    try {
      await api.injectSEACMShock(clusterId, type);
    } catch (err) {
      console.error("[SEACM FRONTEND]: Inject shock incident failed:", err);
    } finally {
      setTimeout(() => setIsInjecting(null), 1000);
    }
  };

  // Reset mesh to baseline
  const handleReset = async () => {
    setIsResetting(true);
    try {
      await api.resetSEACMMesh();
      setActiveDecision(null);
      // Reset simulated chart history
      setChartData(Array.from({ length: 20 }).map((_, i) => ({
        time: `${i}s`,
        stability: 100.0,
        latency: 35.6,
        efficiency: 99.1
      })));
    } catch (err) {
      console.error("[SEACM FRONTEND]: Mesh reset failed:", err);
    } finally {
      setIsResetting(false);
    }
  };

  if (isLoading || !mesh) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-black/60 text-white gap-4 font-mono">
        <RefreshCw className="animate-spin text-[#00f0ff] h-8 w-8" />
        <p className="text-xs uppercase tracking-widest text-[#00f0ff] animate-pulse">Initializing Autonomic Telemetry Vectors...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col gap-6 overflow-y-auto p-6 custom-scrollbar relative bg-black/40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,240,255,0.03)_0%,transparent_60%)] pointer-events-none" />

      {/* HEADER CONTROLS SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4 relative z-10">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]"></span>
            </span>
            <span className="text-[10px] font-mono text-[#00f0ff] font-extrabold uppercase tracking-widest">Global Dynamic Engine Active</span>
          </div>
          <h1 className="text-[20px] font-black tracking-tight text-white uppercase">
            CLOUD INFRASTRUCTURE MESH <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-purple-400 font-extrabold">SEACM</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-semibold tracking-wider max-w-xl">
            Live multi-cloud distributed system topology controlled by an autonomic self-healing intelligence utilizing Google Gemini inference.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleReset}
            disabled={isResetting}
            className="px-4 py-2 bg-white/5 hover:bg-white/10 active:scale-95 text-gray-300 font-extrabold text-[9px] uppercase tracking-widest rounded-xl transition-all border border-white/5 flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw size={12} className={isResetting ? "animate-spin" : ""} />
            Reset Baseline
          </button>
          
          <div className="bg-white/[0.02] border border-white/5 px-4 py-2 rounded-xl flex items-center gap-3">
            <Shield size={12} className="text-[#00f0ff]" />
            <div className="flex flex-col">
              <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">Self-Healing Status</span>
              <span className="text-[9px] font-mono text-[#00f0ff] font-black uppercase">AUTOPILOT ARMED</span>
            </div>
          </div>
        </div>
      </div>

      {/* SUB-VIEW TAB NAVIGATION */}
      <div className="flex gap-2 relative z-10 bg-white/[0.01] border border-white/5 rounded-2xl p-1.5 font-black w-fit mb-2 flex-wrap">
        <button
          onClick={() => setInfraSubView("NEXUS_CORE_GLOBAL")}
          className={`px-3 py-1.5 rounded-lg text-[9px] tracking-[0.25em] font-black uppercase transition-all flex items-center gap-2 cursor-pointer border
            ${infraSubView === "NEXUS_CORE_GLOBAL"
              ? "bg-[#00f0ff] border-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.25)]"
              : "bg-transparent border-transparent text-gray-400 hover:text-white"
            }
          `}
        >
          <Brain size={11} className={infraSubView === "NEXUS_CORE_GLOBAL" ? "text-indigo-950" : "text-[#00f0ff]"} />
          NEXUS ARCHITECTURE TARGET
        </button>
        <button
          onClick={() => setInfraSubView("SEACM_MESH")}
          className={`px-3 py-1.5 rounded-lg text-[9px] tracking-[0.25em] font-black uppercase transition-all flex items-center gap-2 cursor-pointer border
            ${infraSubView === "SEACM_MESH"
              ? "bg-[#00f0ff] border-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.25)]"
              : "bg-transparent border-transparent text-gray-400 hover:text-white"
            }
          `}
        >
          <Server size={11} className={infraSubView === "SEACM_MESH" ? "text-indigo-950" : "text-[#00f0ff]"} />
          SEACM MULTI-CLOUD MESH
        </button>
        <button
          onClick={() => setInfraSubView("K8S_HYPER_SCALE")}
          className={`px-3 py-1.5 rounded-lg text-[9px] tracking-[0.25em] font-black uppercase transition-all flex items-center gap-2 cursor-pointer border
            ${infraSubView === "K8S_HYPER_SCALE"
              ? "bg-purple-600 border-purple-500/40 text-white shadow-[0_0_15px_rgba(168,85,247,0.25)]"
              : "bg-transparent border-transparent text-gray-400 hover:text-white"
            }
          `}
        >
          <Cpu size={11} className={infraSubView === "K8S_HYPER_SCALE" ? "text-white" : "text-purple-400"} />
          K8S HYPER-SCALE (10M Users)
        </button>
        <button
          onClick={() => setInfraSubView("CANADA_INFRA")}
          className={`px-3 py-1.5 rounded-lg text-[9px] tracking-[0.25em] font-black uppercase transition-all flex items-center gap-2 cursor-pointer border
            ${infraSubView === "CANADA_INFRA"
              ? "bg-emerald-600 border-emerald-500/40 text-white shadow-[0_0_15px_rgba(16,185,129,0.25)]"
              : "bg-transparent border-transparent text-gray-400 hover:text-[#10b981]"
            }
          `}
        >
          <Droplet size={11} className={infraSubView === "CANADA_INFRA" ? "text-white" : "text-emerald-400"} />
          CANADA SECTORS OPTIMIZER
        </button>
      </div>

      {infraSubView === "NEXUS_CORE_GLOBAL" ? (
        <div className="grid grid-cols-12 gap-5 relative z-10 text-white font-sans">
          
          {/* LEFT: INTERACTIVE SYSTEM ARCHITECTURE MAP */}
          <div className="col-span-12 xl:col-span-7 flex flex-col gap-4">
            <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f0ff]/5 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />
              
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="text-[9px] font-black text-[#00f0ff] uppercase tracking-widest flex items-center gap-2">
                    <Brain size={12} className="animate-pulse" />
                    L3 UPGRADED CORE BLUEPRINT
                  </span>
                  <h2 className="text-xl font-bold uppercase tracking-tight mt-1">NEXUS CORE CLUSTER</h2>
                </div>
                <div className="flex gap-3 text-right">
                  <div className="bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl">
                    <span className="text-[7px] text-gray-500 uppercase font-black block">Active SLA Target</span>
                    <span className="text-[11px] font-mono font-black text-green-400">99.99% GUARANTEED</span>
                  </div>
                  <div className="bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-xl">
                    <span className="text-[7px] text-gray-500 uppercase font-black block">Cluster Orchestrator</span>
                    <span className="text-[11px] font-mono font-black text-indigo-400">K8S HYPER-SCALE</span>
                  </div>
                </div>
              </div>

              {/* CORE SCHEMA FLOW LAYOUT */}
              <div className="space-y-6">
                
                {/* LEVEL 1: ENTRY & GATEWAYS */}
                <div className="bg-white/[0.01] border border-white/5 p-4 rounded-xl relative">
                  <span className="absolute -top-2.5 left-4 bg-black px-2 py-0.5 text-[7px] font-black text-gray-500 tracking-widest uppercase">
                    Level 1: Ingress & Gateways
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "api-gateway", name: "L7 API Gateway", icon: Zap, color: "border-cyan-500/30 hover:border-cyan-400 text-cyan-400" },
                      { id: "orchestrator", name: "System Orchestrator", icon: Network, color: "border-indigo-500/30 hover:border-indigo-400 text-indigo-300" },
                      { id: "nexus-core", name: "Nexus Core Kernel", icon: Brain, color: "border-emerald-500/30 hover:border-emerald-400 text-emerald-400" }
                    ].map(node => {
                      const Icon = node.icon;
                      const isSelected = selectedArchNode === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedArchNode(node.id)}
                          className={`p-3 rounded-lg border text-left transition-all relative overflow-hidden backdrop-blur-md cursor-pointer flex flex-col justify-between h-20 ${node.color} ${
                            isSelected ? "bg-white/[0.05] ring-2 ring-[#00f0ff] border-transparent shadow-[0_0_15px_rgba(0,240,255,0.2)]" : "bg-black/35"
                          }`}
                        >
                          <div className="flex justify-between items-start w-full">
                            <Icon size={14} className={isSelected ? "text-[#00f0ff]" : ""} />
                            <span className="text-[7px] font-bold font-mono px-1 py-0.5 rounded bg-white/5 uppercase">active</span>
                          </div>
                          <span className="text-[10px] font-extrabold uppercase tracking-wide truncate">{node.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* LEVEL 2: THE 8 SPECIALIZED AGENTS */}
                <div className="bg-white/[0.01] border border-white/5 p-4 rounded-xl relative">
                  <span className="absolute -top-2.5 left-4 bg-black px-2 py-0.5 text-[7px] font-black text-gray-500 tracking-widest uppercase">
                    Level 2: Multidirectional Swarm Agents (The 8 Controllers)
                  </span>
                  <div className="grid grid-cols-4 gap-3 mt-1">
                    {[
                      { id: "ceo-agent", name: "CEO Agent", role: "Decision Exec", icon: Shield },
                      { id: "architect-agent", name: "Architect", role: "Blueprint", icon: Cpu },
                      { id: "research-agent", name: "Research", role: "RAG / Docs", icon: TrendingUp },
                      { id: "security-agent", name: "Security", role: "Safety Shield", icon: Shield },
                      { id: "devops-agent", name: "DevOps", role: "Docker/K8s", icon: Server },
                      { id: "qa-agent", name: "QA Agent", role: "Verify Suite", icon: CheckCircle2 },
                      { id: "memory-agent", name: "Memory", role: "State Persistence", icon: Database },
                      { id: "prediction-agent", name: "Prediction", role: "Anomaly Predict", icon: Activity }
                    ].map(node => {
                      const Icon = node.icon;
                      const isSelected = selectedArchNode === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedArchNode(node.id)}
                          className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-20 bg-black/30 border-purple-500/10 hover:border-purple-400 ${
                            isSelected ? "bg-purple-950/20 ring-2 ring-purple-500 border-transparent shadow-[0_0_15px_rgba(168,85,247,0.25)]" : ""
                          }`}
                        >
                          <div className="flex justify-between items-start w-full">
                            <Icon size={12} className={isSelected ? "text-purple-400" : "text-gray-400"} />
                            <span className="text-[6px] font-mono px-1 py-0.2 text-purple-300 font-bold bg-purple-500/10 uppercase tracking-widest">agent</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-black uppercase text-gray-100 block truncate">{node.name}</span>
                            <span className="text-[7px] font-mono text-gray-500 block truncate">{node.role}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* LEVEL 3: RETRIEVAL & KNOWLEDGE GRAPH */}
                <div className="bg-white/[0.01] border border-white/5 p-4 rounded-xl relative">
                  <span className="absolute -top-2.5 left-4 bg-black px-2 py-0.5 text-[7px] font-black text-gray-500 tracking-widest uppercase">
                    Level 3: Context Retrieval, Vector Memory & Graph
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "knowledge-graph", name: "Knowledge Graph", icon: Network, color: "border-amber-500/20 text-amber-300 hover:border-amber-400" },
                      { id: "vector-memory", name: "Vector Memory", icon: Database, color: "border-indigo-500/20 text-indigo-300 hover:border-indigo-400" },
                      { id: "rag-engine", name: "RAG Ingest Engine", icon: Cpu, color: "border-pink-500/20 text-pink-300 hover:border-pink-400" }
                    ].map(node => {
                      const Icon = node.icon;
                      const isSelected = selectedArchNode === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedArchNode(node.id)}
                          className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${node.color} ${
                            isSelected ? "bg-amber-950/20 ring-2 ring-amber-400 border-transparent shadow-[0_0_15px_rgba(251,191,36,0.2)]" : "bg-black/30"
                          }`}
                        >
                          <div className="flex justify-between items-start w-full">
                            <Icon size={12} className={isSelected ? "text-amber-400" : ""} />
                            <span className="text-[6px] font-mono px-1 py-0.2 bg-white/5 rounded uppercase">knowledge</span>
                          </div>
                          <span className="text-[9px] font-extrabold uppercase text-gray-200 block truncate">{node.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* LEVEL 4: RELATIONAL DB, REDIS, QDRANT, MINIO */}
                <div className="bg-white/[0.01] border border-white/5 p-4 rounded-xl relative">
                  <span className="absolute -top-2.5 left-4 bg-black px-2 py-0.5 text-[7px] font-black text-gray-500 tracking-widest uppercase">
                    Level 4: Databases, Storage Bucket & Caches
                  </span>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      { id: "postgresql", name: "PostgreSQL Primary", icon: Database, color: "border-blue-500/20 text-blue-300 hover:border-blue-400" },
                      { id: "redis", name: "Redis Cache Cluster", icon: Zap, color: "border-red-500/20 text-red-300 hover:border-red-400" },
                      { id: "qdrant", name: "Qdrant Vector DB", icon: Server, color: "border-emerald-500/20 text-emerald-300 hover:border-emerald-400" },
                      { id: "minio", name: "MinIO S3 Object", icon: Server, color: "border-orange-500/20 text-orange-300 hover:border-orange-400" }
                    ].map(node => {
                      const Icon = node.icon;
                      const isSelected = selectedArchNode === node.id;
                      return (
                        <button
                          key={node.id}
                          onClick={() => setSelectedArchNode(node.id)}
                          className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between h-20 ${node.color} ${
                            isSelected ? "bg-blue-950/20 ring-2 ring-blue-400 border-transparent shadow-[0_0_15px_rgba(59,130,246,0.2)]" : "bg-black/30"
                          }`}
                        >
                          <div className="flex justify-between items-start w-full">
                            <Icon size={12} className={isSelected ? "text-blue-400" : ""} />
                            <span className="text-[6px] font-mono px-1 py-0.2 bg-white/5 rounded uppercase">storage</span>
                          </div>
                          <span className="text-[9px] font-black uppercase text-gray-200 block truncate">{node.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* RIGHT: INTERACTIVE CONTROL PANEL & DOCKER/K8S BENCH */}
          <div className="col-span-12 xl:col-span-5 flex flex-col gap-4">
            
            {/* WIDGET 1: SELECTED ARCH COMPONENT INFO */}
            {archComponents[selectedArchNode] && (
              <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex flex-col gap-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 blur-2xl rounded-full pointer-events-none" />
                
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-purple-400 font-extrabold uppercase tracking-widest font-mono">NODE EXPLORER</span>
                    <h3 className="text-sm font-black text-white">{archComponents[selectedArchNode].name}</h3>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-green-500/10 border border-green-500/30 text-[9px] font-mono font-bold uppercase text-green-400 animate-pulse">
                    {archComponents[selectedArchNode].status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                    <span className="text-[7px] text-gray-500 uppercase font-black block">Response Latency</span>
                    <span className="text-[12px] font-mono font-black text-[#00f0ff]">{archComponents[selectedArchNode].latency}</span>
                  </div>
                  <div className="bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                    <span className="text-[7px] text-gray-500 uppercase font-[#00f0ff] block font-black">Average Throughput</span>
                    <span className="text-[12px] font-mono font-black text-purple-400">{archComponents[selectedArchNode].throughput}</span>
                  </div>
                </div>

                <div className="text-[11px] text-gray-300 space-y-1.5 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5">
                  <p><strong className="text-gray-400 uppercase text-[8px] tracking-wider block mb-0.5">Functional Mission:</strong> {archComponents[selectedArchNode].details}</p>
                  <p className="mt-1 border-t border-white/5 pt-1 text-gray-400 italic text-[10px]"><strong className="text-indigo-400 uppercase text-[8px] tracking-wider not-italic block">Data Plane Target:</strong> {archComponents[selectedArchNode].target}</p>
                </div>

                {/* INDIVIDUAL NODE LIVE TRACE */}
                <div className="flex flex-col">
                  <span className="text-[8px] text-gray-500 font-black uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    <Activity size={10} className="text-[#00f0ff]" />
                    Live Diagnostic Thread
                  </span>
                  <div className="h-28 overflow-y-auto bg-black/60 p-3 rounded-xl font-mono text-[9px] text-gray-400 space-y-1.5 border border-white/5 scrollbar-thin">
                    {archComponents[selectedArchNode].logs.map((log, idx) => (
                      <div key={idx} className="leading-snug truncate whitespace-pre-wrap">
                        <span className="text-[#00f0ff] font-bold mr-1">[{new Date().toLocaleTimeString()}]</span>
                        {log}
                      </div>
                    ))}
                    {selectedCustomLog.length > 0 && selectedCustomLog[0].includes(selectedArchNode) && (
                      selectedCustomLog.map((log, idx) => (
                        <div key={idx} className="leading-snug text-emerald-400 animate-pulse">
                          <span className="text-[#00f0ff] mr-1">[{new Date().toLocaleTimeString()}]</span>
                          {log}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* WIDGET 2: DEVOPS WORKBENCH (Dockerfile / Kubernetes yaml / Service Mesh) */}
            <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex flex-col gap-3 relative overflow-hidden">
              
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <div className="flex flex-col">
                  <span className="text-[8px] text-purple-400 font-extrabold uppercase tracking-widest font-mono">INFRASTRUCTURE WORKBENCH</span>
                  <h3 className="text-sm font-black text-white">Engineering Playbook & Sandbox</h3>
                </div>
              </div>

              {/* VIEW SUB-TABS */}
              <div className="flex gap-1.5 bg-black/30 p-1 rounded-xl border border-white/5">
                {[
                  { id: "dockerfile", label: "Dockerfile" },
                  { id: "k8s_yaml", label: "K8s Deployment" },
                  { id: "service_mesh", label: "Service Mesh SLA" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedConfigTab(tab.id as any)}
                    className={`flex-1 text-[9px] py-1.5 font-bold uppercase transition-all rounded-lg cursor-pointer text-center ${
                      selectedConfigTab === tab.id
                        ? "bg-[#00f0ff] text-black shadow-md font-black"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: DOCKER CONTAINERIZATION */}
              {selectedConfigTab === "dockerfile" && (
                <div className="space-y-3">
                  <div className="relative">
                    <pre className="bg-black/60 p-3 rounded-xl font-mono text-[9px] text-cyan-300 overflow-x-auto max-h-48 border border-white/5 leading-normal">
                      <code>{dockerfileCode}</code>
                    </pre>
                    <span className="absolute bottom-2 right-2 text-[8px] bg-black/50 border border-white/10 px-1.5 py-0.5 rounded text-gray-500 font-mono">
                      Dockerfile
                    </span>
                  </div>

                  <button
                    onClick={handleDockerBuild}
                    className="w-full bg-[#00f0ff] hover:bg-[#00f0ff]/80 text-black py-2 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.2)] disabled:opacity-40"
                    disabled={isDockerBuilding}
                  >
                    <Play size={10} className={isDockerBuilding ? "animate-spin" : ""} />
                    {isDockerBuilding ? "COMPILING DOCKER CONTAINER IMAGE..." : "EXECUTE DOCKER BUILD SIMULATION"}
                  </button>

                  {/* BUILD LIVE LOGS STREAM */}
                  {dockerBuildLogs.length > 0 && (
                    <div className="bg-black/80 border border-emerald-500/20 rounded-xl p-3 h-32 overflow-y-auto font-mono text-[9px] text-emerald-400 space-y-1 scrollbar-thin">
                      {dockerBuildLogs.map((log, idx) => (
                        <div key={idx} className="leading-snug truncate whitespace-nowrap">
                          {log}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: KUBERNETES AUTOSCALER NODE */}
              {selectedConfigTab === "k8s_yaml" && (
                <div className="space-y-3">
                  
                  {/* SLIDER FOR HPA WORKLOAD SCALING */}
                  <div className="bg-white/[0.01] p-3 rounded-xl border border-white/5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-black text-purple-400 uppercase tracking-widest">HPA Active Replicas</span>
                      <span className="text-[12px] font-mono font-black text-white">{podsScaleFactor * 4} Pods Active</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="12"
                      step="2"
                      value={podsScaleFactor}
                      onChange={(e) => setPodsScaleFactor(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                    />
                    <div className="flex justify-between text-[7px] text-gray-500 font-bold uppercase tracking-wider font-mono">
                      <span>Low Scale</span>
                      <span>Mid Scale Boost</span>
                      <span>Max Hyper Scale (48 Pods)</span>
                    </div>
                  </div>

                  {/* POD WORKSPACER BLOCKS MAP */}
                  <div className="bg-black/40 p-3 rounded-xl border border-white/5">
                    <span className="text-[7.5px] text-gray-500 font-extrabold uppercase tracking-widest block mb-2">Live Kubernetes Pod Deployment Grid (nexus-namespaces)</span>
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                      {Array.from({ length: podsScaleFactor * 4 }).map((_, idx) => (
                        <div
                          key={idx}
                          className="h-6 flex items-center justify-center rounded border border-purple-500/30 bg-purple-500/5 relative group cursor-pointer hover:bg-purple-500/20"
                          title={`nexus-core-pod-${idx + 1}`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse absolute top-1 right-1" />
                          <span className="text-[8px] font-mono font-bold text-gray-300">{idx + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <pre className="bg-black/60 p-3 rounded-xl font-mono text-[9px] text-purple-300 overflow-x-auto max-h-32 border border-white/5 leading-normal">
                      <code>{k8sCode}</code>
                    </pre>
                    <span className="absolute bottom-2 right-2 text-[8px] bg-black/50 border border-white/10 px-1.5 py-0.5 rounded text-gray-500 font-mono">
                      deployment.yaml
                    </span>
                  </div>

                </div>
              )}

              {/* TAB 3: DISASTER RECOVERY & REGION SLIDERS */}
              {selectedConfigTab === "service_mesh" && (
                <div className="space-y-3">
                  
                  {/* MULTI_REGION CONTROL METRIC SLIDERS */}
                  <div className="bg-white/[0.01] p-3 rounded-xl border border-white/5 space-y-2.5">
                    <span className="text-[8px] font-black text-[#00f0ff] uppercase tracking-widest block">Traffic Distribution Weights</span>
                    
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="text-gray-400">AWS AWS-US-EAST-1</span>
                        <span className="text-[#00f0ff] font-bold">{lbWeightAws}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        value={lbWeightAws}
                        onChange={(e) => {
                          const w = Number(e.target.value);
                          setLbWeightAws(w);
                          // balance remainder across GCP & Azure
                          const rem = 100 - w;
                          setLbWeightGcp(Math.floor(rem / 2));
                          setLbWeightAzure(Math.ceil(rem / 2));
                        }}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="text-gray-400">GCP GCP-EUROPE-WEST-3</span>
                        <span className="text-indigo-400 font-bold">{activeFailsafeMode === "FAILOVER_ACTIVE" ? 0 : lbWeightGcp}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        disabled={activeFailsafeMode === "FAILOVER_ACTIVE"}
                        value={lbWeightGcp}
                        onChange={(e) => {
                          const w = Number(e.target.value);
                          setLbWeightGcp(w);
                          const rem = 100 - w;
                          setLbWeightAws(Math.floor(rem / 2));
                          setLbWeightAzure(Math.ceil(rem / 2));
                        }}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="text-gray-400">AZURE AZURE-ASIA-EAST-2</span>
                        <span className="text-purple-400 font-bold">{activeFailsafeMode === "FAILOVER_ACTIVE" ? 100 - lbWeightAws : lbWeightAzure}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="80"
                        disabled={activeFailsafeMode === "FAILOVER_ACTIVE"}
                        value={lbWeightAzure}
                        onChange={(e) => {
                          const w = Number(e.target.value);
                          setLbWeightAzure(w);
                          const rem = 100 - w;
                          setLbWeightAws(Math.floor(rem / 2));
                          setLbWeightGcp(Math.ceil(rem / 2));
                        }}
                        className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#00f0ff]"
                      />
                    </div>
                  </div>

                  {/* DISASTER RECOVERY DRILL COMPONENT */}
                  <div className="bg-gradient-to-r from-red-950/20 to-indigo-950/20 border border-red-500/20 rounded-xl p-4 space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/10 blur-xl rounded-full pointer-events-none" />
                    
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[7px] text-red-400 font-extrabold uppercase tracking-widest font-mono">DISASTER RECOVERY SIMULATOR</span>
                        <h4 className="text-[11px] font-black text-gray-200">99.99% Multi-Region Failover Drill</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] text-gray-500 block uppercase font-bold">Real-time SLA Uptime</span>
                        <span className={`text-md font-mono font-black ${
                          uptimeSla >= 99.99 ? "text-green-400" : uptimeSla >= 99.9 ? "text-yellow-400" : "text-red-400 animate-pulse"
                        }`}>{uptimeSla}%</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-2 rounded-lg bg-black/40 border border-white/5">
                      <span className="text-[8px] text-gray-400 font-mono">Failover Safety Status:</span>
                      <span className={`text-[9px] font-mono font-black ${
                        activeFailsafeMode === "NORMAL" ? "text-green-400" :
                        activeFailsafeMode === "FAILOVER_ACTIVE" ? "text-red-400 animate-bounce" :
                        activeFailsafeMode === "REBALANCING" ? "text-yellow-400 animate-pulse" : "text-[#00f0ff]"
                      }`}>{activeFailsafeMode}</span>
                    </div>

                    <button
                      onClick={handleDisasterRecoveryDrill}
                      className="w-full bg-gradient-to-r from-red-600 to-indigo-600 hover:from-red-500 hover:to-indigo-500 text-white py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider cursor-pointer shadow-[0_0_12px_rgba(239,68,68,0.25)] disabled:opacity-40"
                      disabled={isDrilling}
                    >
                      {isDrilling ? "DRILL IN PROGRESS..." : "TRIGGER SLA DRILL: CRASH GCP REGION"}
                    </button>

                    {recoveryDrillLogs.length > 0 && (
                      <div className="bg-black/90 rounded-lg p-2.5 max-h-32 overflow-y-auto border border-white/5 space-y-1 font-mono text-[8px] scrollbar-thin">
                        {recoveryDrillLogs.map((log, idx) => (
                          <div
                            key={idx}
                            className={`leading-relaxed ${
                              log.includes("CRITICAL") || log.includes("SYSTEM SHOCK") ? "text-red-400" :
                              log.includes("REBALANCING") || log.includes("Autopilot") ? "text-yellow-300" :
                              log.includes("RESTORED") || log.includes("COMPLETE") ? "text-[#00f0ff] font-bold" : "text-gray-300"
                            }`}
                          >
                            {log}
                          </div>
                        ))}
                      </div>
                    )}

                  </div>

                </div>
              )}

            </div>

          </div>

          {/* Bottom Predictive Scaling, D3 Latency Heatmap, Canadian Monitor, and Neural Execution Map Rows */}
          <div className="col-span-12 grid grid-cols-1 lg:grid-cols-4 gap-5 mt-4">
              <PredictiveScalingModule />
              <GeographicLatencyHeatmap />
              <CanadianSovereignRegionMonitor />
              <NeuralExecutionMap />
          </div>

        </div>
      ) : infraSubView === "SEACM_MESH" ? (
        <>
          {/* LIVE INTERACTIVE ORCHESTRATION BANNER ALERT */}
          <AnimatePresence>
            {activeDecision && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-5 rounded-2xl bg-gradient-to-r from-purple-950/40 to-blue-950/40 border-2 border-purple-500/30 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center relative overflow-hidden backdrop-blur-xl shadow-2xl z-20"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />
                
                <div className="space-y-2 relative z-10 max-w-2xl">
                  <div className="flex items-center gap-2.5">
                    <Brain className="text-purple-400 animate-pulse" size={18} />
                    <span className="text-[10px] font-mono text-purple-400 font-black tracking-widest uppercase">AUTONOMIC DECISION TREE COMMITTED</span>
                  </div>
                  <h3 className="text-[14px] font-black text-white uppercase">{activeDecision.redesignAction}</h3>
                  <p className="text-[11px] text-gray-300 font-medium leading-relaxed italic">
                    "{activeDecision.explanation}"
                  </p>
                </div>

                <div className="flex flex-col gap-1.5 shrink-0 w-full md:w-64 relative z-10 bg-black/30 p-3 rounded-xl border border-white/5">
                  <span className="text-[8px] text-purple-400 font-bold uppercase tracking-widest mb-1 block">Live Action Steps:</span>
                  {activeDecision.reconfigSteps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[9px] font-mono text-gray-300 leading-snug">
                      <ArrowRight size={10} className="text-purple-500 shrink-0" />
                      <span className="truncate">{step}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* GLOBAL THREE GAUGE BENTO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
            
            {/* Metric 1: System Stability Index */}
            <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between group overflow-hidden hover:border-[#00f0ff]/20 transition-all relative">
              <div className="space-y-1.5 flex-1">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Activity size={10} className="text-[#00f0ff]" />
                  Global Mesh Stability
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-[28px] font-black tracking-tight text-white font-mono leading-none">
                    {mesh.globalStability}%
                  </span>
                  <span className={`text-[10px] font-medium ${mesh.globalStability > 90 ? 'text-emerald-400' : mesh.globalStability > 75 ? 'text-yellow-400' : 'text-red-500'}`}>
                    {mesh.globalStability > 90 ? 'OPTIMAL' : mesh.globalStability > 75 ? 'DEGRADED' : 'CRITICAL'}
                  </span>
                </div>
                <div className="pt-2">
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-700 ${mesh.globalStability > 90 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : mesh.globalStability > 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${mesh.globalStability}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="w-[1px] h-12 bg-white/5 mx-4 hidden sm:block" />
              <div className="hidden sm:flex flex-col items-end text-right justify-between h-full py-1">
                <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">SLA Goal</span>
                <span className="text-[12px] font-mono text-emerald-400 font-extrabold">99.5%</span>
              </div>
            </div>

            {/* Metric 2: Weighted Latency */}
            <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between group overflow-hidden hover:border-[#00f0ff]/20 transition-all relative">
              <div className="space-y-1.5 flex-1">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Network size={10} className="text-purple-400" />
                  Weighted Routing Latency
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-[28px] font-black tracking-tight text-white font-mono leading-none">
                    {mesh.globalLatency} <span className="text-[14px] text-gray-500">ms</span>
                  </span>
                  <span className={`text-[10px] font-medium ${mesh.globalLatency < 45 ? 'text-emerald-400' : mesh.globalLatency < 100 ? 'text-yellow-400' : 'text-red-500'}`}>
                    {mesh.globalLatency < 45 ? 'SUPERFAST' : mesh.globalLatency < 100 ? 'HIGH ROUTE' : 'SEVERE LAG'}
                  </span>
                </div>
                <div className="pt-2">
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-blue-400 transition-all duration-700"
                      style={{ width: `${Math.min(100, (35 / (mesh.globalLatency || 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="w-[1px] h-12 bg-white/5 mx-4 hidden sm:block" />
              <div className="hidden sm:flex flex-col items-end text-right justify-between h-full py-1">
                <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">Base Edge</span>
                <span className="text-[12px] font-mono text-purple-400 font-extrabold">12.0ms</span>
              </div>
            </div>

            {/* Metric 3: Resource Efficiency */}
            <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-between group overflow-hidden hover:border-[#00f0ff]/20 transition-all relative">
              <div className="space-y-1.5 flex-1">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Cpu size={10} className="text-yellow-400" />
                  Dynamic Capacity Efficiency
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-[28px] font-black tracking-tight text-white font-mono leading-none">
                    {mesh.globalEfficiency}%
                  </span>
                  <span className="text-[10px] font-medium text-emerald-400">OPTIMAL LOAD</span>
                </div>
                <div className="pt-2">
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-500 to-amber-400 transition-all duration-700"
                      style={{ width: `${mesh.globalEfficiency}%` }}
                    />
                  </div>
                </div>
              </div>
              <div className="w-[1px] h-12 bg-white/5 mx-4 hidden sm:block" />
              <div className="hidden sm:flex flex-col items-end text-right justify-between h-full py-1">
                <span className="text-[8px] text-gray-600 font-bold uppercase tracking-widest">Target load</span>
                <span className="text-[12px] font-mono text-yellow-400 font-extrabold">85.0%</span>
              </div>
            </div>
          </div>

          {/* CLUSTER NETWORK TERMINAL AREA: THE 4 MULTI-CLOUD REGIONS */}
          <h2 className="text-[11px] font-black tracking-[0.4em] uppercase text-white/40 mt-4 flex items-center gap-3 px-2">
            <Server size={14} className="text-[#00f0ff]" />
            CONNECTED_MULTI_CLOUD_REGIONS_FABRIC
          </h2>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 relative z-10">
            {mesh.clusters.map((c) => {
              const trafficShare = mesh.routingMap[c.id] || 0;
              const isCritical = c.status === "CRITICAL" || c.status === "DEGRADED";
              const isEvacuating = c.status === "EVACUATING";
              
              return (
                <div
                  key={c.id}
                  className={`panel-container p-5 rounded-2xl border flex flex-col justify-between group relative overflow-hidden backdrop-blur-md transition-all duration-500 hover:border-white/10
                    ${isCritical 
                      ? 'bg-red-500/5 border-red-500/20' 
                      : isEvacuating 
                        ? 'bg-purple-500/5 border-purple-500/20'
                        : 'bg-black/40 border-white/5'
                    }
                  `}
                >
                  {/* Highlight Overlay Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-b from-transparent to-black/60 pointer-events-none z-0`} />
                  
                  <div className="relative z-10 flex flex-col h-full gap-5">
                    
                    {/* Cluster Header */}
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-gray-500 uppercase font-black tracking-widest">
                          {c.provider} REGULATOR
                        </span>
                        <h3 className="text-[13px] font-black text-white leading-none tracking-tight">
                          {c.region.split(' ')[0]} <span className="font-medium text-gray-500 text-[10px]">{c.region.substring(c.region.indexOf(' ') + 1)}</span>
                        </h3>
                      </div>

                      <span className={`text-[8px] font-mono font-black border px-2 py-0.5 rounded-full uppercase tracking-widest tracking-tighter shadow-sm
                        ${c.status === "HEALTHY" 
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                          : c.status === "CONGESTED"
                            ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                            : isEvacuating
                              ? "bg-purple-500/10 text-purple-400 border-purple-500/20 animate-pulse"
                              : "bg-red-500/10 text-red-500 border-red-500/20 animate-pulse"
                        }
                      `}>
                        {c.status}
                      </span>
                    </div>

                    {/* Core Live Analytics Grid */}
                    <div className="grid grid-cols-2 gap-4 bg-black/30 p-3.5 rounded-xl border border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-600 font-extrabold uppercase tracking-widest leading-none mb-1">Latency</span>
                        <span className={`text-[13px] font-mono font-bold leading-none ${c.latency > 150 ? 'text-red-500 glow-text' : 'text-white'}`}>
                          {c.latency === 999 ? 'OUTAGE' : `${c.latency} ms`}
                        </span>
                      </div>

                      <div className="flex flex-col">
                        <span className="text-[8px] text-gray-600 font-extrabold uppercase tracking-widest leading-none mb-1">Node Density</span>
                        <span className="text-[13px] font-mono font-bold leading-none text-white">
                          {c.activeNodes} Units
                        </span>
                      </div>
                    </div>

                    {/* Technical Gauges (Cpu, Load, Temperature, Redundancy) */}
                    <div className="space-y-3 pt-1">
                      
                      {/* CPU Load bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-[8px] font-extrabold uppercase tracking-wider text-gray-500">
                          <span>Compute Core Load</span>
                          <span className="font-mono font-black text-white">{(c.load * 100).toFixed(0)}%</span>
                        </div>
                        <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-700 ${c.load > 0.85 ? 'bg-red-500' : 'bg-[#00f0ff]'}`}
                            style={{ width: `${c.load * 100}%` }}
                          />
                        </div>
                      </div>

                      {/* Temperature Sensor with extreme warning indicator */}
                      <div className="flex justify-between items-center bg-white/[0.02] px-3 py-1.5 rounded-lg border border-white/5">
                        <span className="text-[8px] text-gray-500 font-extrabold uppercase tracking-widest flex items-center gap-1">
                          <Flame size={12} className={c.temp > 75 ? "text-red-500 animate-pulse" : "text-orange-400 opacity-60"} />
                          Thermal Core Temp
                        </span>
                        <span className={`text-[10px] font-mono font-bold ${c.temp > 75 ? 'text-red-500 glow-text' : 'text-gray-300'}`}>
                          {c.temp}°C
                        </span>
                      </div>

                      {/* Traffic Routing Weights */}
                      <div className="flex justify-between items-center bg-white/[0.02] px-3 py-1.5 rounded-lg border border-white/5">
                        <span className="text-[8px] text-gray-500 font-extrabold uppercase tracking-widest flex items-center gap-1">
                          <Activity size={10} className="text-[#00f0ff] opacity-60" />
                          Mesh Routing share
                        </span>
                        <span className="text-[11px] font-mono font-extrabold text-[#00f0ff] glow-text">
                          {trafficShare}%
                        </span>
                      </div>
                    </div>

                    {/* IMMERSIVE TACTICAL CHAOS STRIKER TERMINAL */}
                    <div className="mt-2 pt-3 border-t border-white/5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest">Chaos Waveform</span>
                        <span className="text-[8px] font-mono text-red-500/60 uppercase">DANGER_ZONE</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <select
                          value={selectedShock[c.id]}
                          onChange={(e) => setSelectedShock(prev => ({ ...prev, [c.id]: e.target.value }))}
                          disabled={isInjecting !== null}
                          className="flex-1 bg-black/60 hover:bg-black border border-white/10 px-2 py-1.5 text-[9px] font-mono text-gray-400 rounded-lg outline-none cursor-pointer focus:border-red-500/30 font-bold transition-all uppercase"
                        >
                          <option value="load">Traffic Spike (+95%)</option>
                          <option value="thermal">Thermal Surge (+96°C)</option>
                          <option value="outage">Regional Outage (Crashed)</option>
                        </select>

                        <button
                          onClick={() => handleInjectShock(c.id)}
                          disabled={isInjecting !== null}
                          className="px-3 py-1.5 bg-red-500/20 text-red-500 border border-red-500/30 hover:bg-red-500 hover:text-white rounded-lg text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] shrink-0 flex items-center gap-1 disabled:opacity-50"
                        >
                          {isInjecting === c.id ? (
                            <RefreshCw size={10} className="animate-spin" />
                          ) : (
                            <Flame size={10} />
                          )}
                          STRIKE
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

          {/* LOWER ROW: DECISION LOGIC & STABILITY TIMELINE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2 relative z-10">
            
            {/* Left Side: Autonomic AI decision tree & current mesh routing blueprint */}
            <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 flex flex-col justify-between backdrop-blur-xl gap-5">
              <div className="flex justify-between items-center bg-white/[0.02] p-4 rounded-xl border border-white/8 shadow-[inset_0_0_20px_rgba(0,240,255,0.02)]">
                <div className="flex items-center gap-3">
                  <Brain className="text-purple-400 animate-pulse" size={18} />
                  <span className="text-[11px] font-black tracking-[0.4em] uppercase text-white">Autonomic_Cognitive_Core</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase">READY</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-[11px] text-gray-400 leading-relaxed font-semibold">
                  The SEACM cognitive core is continuously observing routing matrix metrics (latencies, load coefficients, and core temperatures). When deep distressed vectors are injected, Google Gemini models restructure routing weights with millisecond precision to evacuate transactions.
                </p>

                <div className="space-y-2">
                  <span className="text-[9px] text-purple-400 font-black uppercase tracking-widest">Active Infrastructure Topology:</span>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {mesh.clusters.map((c) => (
                      <div key={c.id} className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex flex-col justify-center">
                        <span className="text-[8px] font-mono text-gray-500 uppercase">{c.provider} Routing Map</span>
                        <span className="text-[12px] font-mono font-bold text-white mt-1">{(mesh.routingMap[c.id] || 0)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="text-purple-400" size={14} />
                  <span className="text-[9px] font-black tracking-widest text-[#00f0ff] uppercase">SYSTEM_STABILIZER_VECTORS</span>
                </div>
                <p className="text-[10px] font-mono text-gray-500 leading-normal">
                  Immutable state changes and evolutionary learnings are ledgered natively into Google Cloud Firestore.
                </p>
              </div>
            </div>

            {/* Right Side: Recharts timeline of stability */}
            <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 flex flex-col gap-4 backdrop-blur-xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <TrendingUp className="text-[#00f0ff]" size={16} />
                  <span className="text-[11px] font-black tracking-[0.4em] uppercase text-white">60s_Mesh_Stability_Telemetry</span>
                </div>
                <span className="text-[9px] font-mono text-gray-500 uppercase">High-DPI Vector Projections</span>
              </div>

              <div className="flex-1 min-h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorStability" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#00f0ff" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#c084fc" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#c084fc" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke="#4b5563" fontSize={8} tickLine={false} />
                    <YAxis stroke="#4b5563" fontSize={8} domain={[0, 100]} tickLine={false} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "rgba(0,0,0,0.85)", borderColor: "rgba(255,255,255,0.1)", borderRadius: "12px" }}
                      labelStyle={{ fontSize: "9px", fontFamily: "monospace", color: "#9ca3af" }}
                      itemStyle={{ fontSize: "10px", fontFamily: "monospace", color: "#ffffff" }}
                    />
                    <Area 
                      name="Stability Index" 
                      type="monotone" 
                      dataKey="stability" 
                      stroke="#00f0ff" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorStability)" 
                    />
                    <Area 
                      name="Weighted Latency (x2)" 
                      type="monotone" 
                      dataKey="latency" 
                      stroke="#c084fc" 
                      strokeWidth={1.5}
                      fillOpacity={1} 
                      fill="url(#colorLatency)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* DURABLE MULTI-CLOUD EVOLUTION LEARNING LEDGER PANEL */}
          <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 relative z-10 backdrop-blur-xl mt-2 space-y-5">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div className="flex items-center gap-3">
                <History className="text-purple-400" size={18} />
                <span className="text-[12px] font-black tracking-[0.3em] uppercase text-white">DURABLE_MULTI_CLOUD_EVOLUTION_LEDGER</span>
              </div>
              <span className="text-[9px] font-mono text-gray-500 uppercase flex items-center gap-1.5">
                <Database size={11} className="text-purple-400" />
                FIRESTORE SYNC: {ledger.length} entries committed
              </span>
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto custom-scrollbar pr-2">
              {ledger.length === 0 ? (
                <div className="py-12 text-center text-[11px] text-gray-500 font-mono">
                  ⚡ No incidents ledgered yet. Inject a chaos shock waveform into any cluster to trigger self-healing.
                </div>
              ) : (
                ledger.map((evt) => {
                  const dateStr = evt.timestamp ? new Date(evt.timestamp).toLocaleString() : "Sync error";
                  const isExpanded = expandedLedgerId === evt.id;

                  return (
                    <div
                      key={evt.id}
                      className="bg-black/50 border border-white/5 hover:border-white/10 rounded-xl p-4 transition-all hover:bg-black/80 flex flex-col gap-3 group"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                          <span className="text-[9px] font-mono text-gray-500 font-extrabold">{evt.id}</span>
                          <span className="text-[10px] font-mono text-[#00f0ff] uppercase bg-[#00f0ff]/10 px-2.5 py-0.5 rounded border border-[#00f0ff]/20 font-black tracking-widest">{evt.incidentType}</span>
                        </div>
                        <span className="text-[9px] font-mono text-gray-500">{dateStr}</span>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
                        <div className="space-y-1">
                          <h4 className="text-[12px] font-black text-white hover:text-[#00f0ff] transition-colors cursor-pointer uppercase tracking-tight" onClick={() => setExpandedLedgerId(isExpanded ? null : evt.id)}>
                            {evt.redesignAction}
                          </h4>
                          <p className="text-[10px] text-gray-500 font-medium">
                            Impacted: <span className="text-white font-semibold font-mono">{evt.affectedZone}</span>
                          </p>
                        </div>

                        <div className="flex gap-4 shrink-0 bg-black/40 p-2.5 rounded-lg border border-white/5">
                          <div className="flex flex-col">
                            <span className="text-[7px] text-gray-600 font-black uppercase">Initial Stability</span>
                            <span className="text-[11px] font-mono font-bold text-red-500">{evt.scoreBefore}%</span>
                          </div>
                          <div className="h-6 w-[1px] bg-white/10" />
                          <div className="flex flex-col">
                            <span className="text-[7px] text-gray-600 font-black uppercase">Compensated Stability</span>
                            <span className="text-[11px] font-mono font-bold text-emerald-400">+{evt.scoreAfter - evt.scoreBefore}% ({evt.scoreAfter}%)</span>
                          </div>
                        </div>
                      </div>

                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="pt-3 border-t border-white/5 space-y-3"
                        >
                          <div className="space-y-1 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                            <span className="text-[8px] text-[#00f0ff] font-extrabold uppercase tracking-widest">Inference Synthesis Explanation:</span>
                            <p className="text-[11px] text-gray-300 font-medium leading-relaxed italic mt-1">"{evt.explanation || "N/A"}"</p>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[8px] text-purple-400 font-extrabold uppercase tracking-widest">Tactical Reconfiguration Sequence Details:</span>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {evt.reconfigSteps?.map((step: string, idx: number) => (
                                <div key={idx} className="flex items-center gap-2 p-2 bg-black/40 border border-white/5 rounded-lg text-[10px] font-mono text-gray-300">
                                  <span className="text-purple-500 font-black">0{idx + 1}.</span>
                                  <span className="truncate">{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div className="text-right">
                        <button
                          onClick={() => setExpandedLedgerId(isExpanded ? null : evt.id)}
                          className="text-[9px] font-mono text-[#00f0ff] hover:underline cursor-pointer tracking-wider font-extrabold uppercase"
                        >
                          {isExpanded ? "[ Collapse Details ]" : "[ Expand Recovery Audit Logs ]"}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      ) : infraSubView === "K8S_HYPER_SCALE" ? (
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-12 gap-5 relative z-10"
          >
            {/* L0 K8S TOPOLOGY GRAPHICS */}
            <div className="col-span-12 xl:col-span-8 flex flex-col gap-4">
              <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 flex flex-col justify-between relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">
                      K8s_Cluster_Topology [Namespace: nexus-omega-prod]
                    </h3>
                    <p className="text-[8px] text-gray-500 font-mono uppercase mt-0.5">
                      Visual orchestration mapping representing {k8sReplicas.toLocaleString()} active nodes at {k8sUsers}M users scale
                    </p>
                  </div>
                  <span className="text-[7.5px] font-mono text-purple-400 uppercase px-2 py-0.5 border border-purple-500/20 bg-purple-500/5 rounded font-extrabold">
                    Core_K8s_Scaling_Model
                  </span>
                </div>

                {/* SVG Live mapping coordinates for K8s pod state */}
                <div className="bg-[#050505] border border-white/5 rounded-xl p-4 aspect-[16/6] relative overflow-hidden flex items-center justify-center">
                  <div className="absolute top-2 left-2 text-[7px] font-mono text-gray-700 font-black uppercase">Active Deployment Plane</div>
                  
                  {/* Glowing core representation */}
                  <svg className="w-full h-full min-h-[140px]" viewBox="0 0 300 120">
                    {/* Grid wires */}
                    <line x1="10" y1="60" x2="290" y2="60" stroke="white" strokeWidth="0.1" strokeDasharray="3,3" strokeOpacity="0.15" />
                    <line x1="75" y1="10" x2="75" y2="110" stroke="white" strokeWidth="0.1" strokeDasharray="3,3" strokeOpacity="0.1" />
                    <line x1="150" y1="10" x2="150" y2="110" stroke="white" strokeWidth="0.1" strokeDasharray="3,3" strokeOpacity="0.1" />
                    <line x1="225" y1="10" x2="225" y2="110" stroke="white" strokeWidth="0.1" strokeDasharray="3,3" strokeOpacity="0.1" />

                    {/* Nodes (Ingress, Shards, Cache, Swarm Core) */}
                    <g transform="translate(45, 60)" className="cursor-pointer group">
                      <circle cx="0" cy="0" r="14" fill="#00f0ff" fillOpacity="0.05" stroke="#00f0ff" strokeWidth="0.5" strokeDasharray="1,1" />
                      <circle cx="0" cy="0" r="4" fill="#00f0ff" className="animate-pulse" />
                      <text x="0" y="24" textAnchor="middle" fill="#00f0ff" fontSize="5" fontFamily="monospace" fontWeight="900">k8s-ingress-gateway</text>
                    </g>

                    <path d="M 59,60 L 121,35 M 59,60 L 121,85" stroke="#00f0ff" strokeWidth="0.3" strokeOpacity="0.4" />

                    <g transform="translate(135, 35)">
                      <circle cx="0" cy="0" r="14" fill="#c084fc" fillOpacity="0.05" stroke="#c084fc" strokeWidth="0.5" strokeDasharray="1,1" />
                      <circle cx="0" cy="0" r="4" fill="#c084fc" />
                      <circle cx="-3" cy="-2" r="0.8" fill="#fff" opacity="0.8" />
                      <circle cx="3" cy="2" r="0.8" fill="#fff" opacity="0.8" />
                      <circle cx="1" cy="-3" r="0.8" fill="#fff" opacity="0.8" />
                      <text x="0" y="24" textAnchor="middle" fill="#c084fc" fontSize="5" fontFamily="monospace" fontWeight="900">agent-swarm-worker</text>
                    </g>

                    <g transform="translate(135, 85)">
                      <circle cx="0" cy="0" r="14" fill="#38bdf8" fillOpacity="0.05" stroke="#38bdf8" strokeWidth="0.5" />
                      <circle cx="0" cy="0" r="4" fill="#38bdf8" />
                      <text x="0" y="24" textAnchor="middle" fill="#38bdf8" fontSize="5" fontFamily="monospace" fontWeight="900">vector-ram-cache</text>
                    </g>

                    <path d="M 149,35 L 236,60 M 149,85 L 236,60" stroke="#a855f7" strokeWidth="0.3" strokeOpacity="0.4" />

                    <g transform="translate(250, 60)">
                      <circle cx="0" cy="0" r="16" fill="#10b981" fillOpacity="0.05" stroke="#10b981" strokeWidth="0.5" strokeDasharray="3,3" />
                      <circle cx="0" cy="0" r="5" fill="#10b981" className="animate-pulse" />
                      <text x="0" y="24" textAnchor="middle" fill="#10b981" fontSize="5" fontFamily="monospace" fontWeight="900">collective-inference-core</text>
                    </g>
                  </svg>
                </div>

                {/* Live sliders and calculation factors based on Kubernetes setup */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] font-black text-gray-400 uppercase tracking-wider font-bold">
                        <span>Concurrent Users Scale</span>
                        <span className="text-[#00f0ff] font-mono">{k8sUsers} Million Users</span>
                      </div>
                      <input 
                        type="range" 
                        min="1" 
                        max="30" 
                        step="1"
                        value={k8sUsers}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setK8sUsers(val);
                          setK8sReplicas(val * 450 + 300);
                        }}
                        className="w-full accent-[#00f0ff] bg-white/5 rounded-lg h-1.5 cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] font-black text-gray-400 uppercase tracking-wider font-bold">
                        <span>Kubernetes Pod Replicas</span>
                        <span className="text-purple-400 font-mono">{k8sReplicas.toLocaleString()} Pods</span>
                      </div>
                      <input 
                        type="range" 
                        min="200" 
                        max="15000" 
                        step="100"
                        value={k8sReplicas}
                        onChange={(e) => setK8sReplicas(parseInt(e.target.value))}
                        className="w-full accent-purple-500 bg-white/5 rounded-lg h-1.5 cursor-pointer"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[8px] font-black text-gray-400 uppercase tracking-wider font-bold">
                        <span>Pinecone Cache Hit rate</span>
                        <span className="text-emerald-400 font-mono">{k8sMemoryCache}% Hit Rate</span>
                      </div>
                      <input 
                        type="range" 
                        min="500" 
                        max="999" 
                        step="5"
                        value={k8sMemoryCache * 10}
                        onChange={(e) => setK8sMemoryCache(parseInt(e.target.value) / 10)}
                        className="w-full accent-emerald-500 bg-white/5 rounded-lg h-1.5 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Calculations and capacity feedback cards representing scaled resources */}
                  <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 grid grid-cols-2 gap-3.5">
                    <div className="flex flex-col justify-between">
                      <span className="text-[7.5px] text-gray-500 uppercase font-black leading-tight tracking-widest block font-bold">Inference Compute Capacity</span>
                      <span className="text-sm font-black font-mono text-[#00f0ff] mt-1.5">{(k8sReplicas * 12.8).toFixed(1)} TFLOPS</span>
                      <span className="text-[7px] text-gray-600 font-mono">Dynamic node allocations</span>
                    </div>

                    <div className="flex flex-col justify-between">
                      <span className="text-[7.5px] text-gray-500 uppercase font-black leading-tight tracking-widest block font-bold">Collective Synergy factor</span>
                      <span className="text-sm font-black font-mono text-purple-400 mt-1.5">+{((k8sMemoryCache * 1.5) + (k8sReplicas / 2000)).toFixed(1)}% Gain</span>
                      <span className="text-[7px] text-gray-600 font-mono">Collective Swarm Intelligence</span>
                    </div>

                    <div className="flex flex-col justify-between">
                      <span className="text-[7.5px] text-gray-500 uppercase font-black leading-tight tracking-widest block font-bold">Transaction Routing latency</span>
                      <span className="text-sm font-black font-mono text-emerald-400 mt-1.5">{(32.4 * (1 - (k8sMemoryCache / 100)) + 4).toFixed(2)} ms</span>
                      <span className="text-[7px] text-gray-600 font-mono">Cached embeddings pathway</span>
                    </div>

                    <div className="flex flex-col justify-between">
                      <span className="text-[7.5px] text-gray-500 uppercase font-black leading-tight tracking-widest block font-bold">L7 Safety Compliance rate</span>
                      <span className="text-sm font-black font-mono text-cyan-300 mt-1.5">99.999% Secure</span>
                      <span className="text-[7px] text-gray-600 font-mono">GDPR Article 89.2 Bound</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* DIRECT EXPLANATIVE Q&A PANEL (French focused addressing raw question) */}
            <div className="col-span-12 xl:col-span-4 flex flex-col gap-4">
              <div className="panel-container p-5 rounded-2xl bg-gradient-to-b from-[#151525] to-black/80 border border-purple-500/20 flex flex-col gap-4">
                <div className="flex items-center gap-2.5">
                  <Brain className="text-purple-400 py-0.5 animate-pulse" size={18} />
                  <span className="text-[10px] font-black tracking-widest text-[#00f0ff] uppercase font-bold">RAPPORT SCIENTIFIQUE D'IA</span>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-black text-white hover:text-[#00f0ff] uppercase tracking-tight leading-snug">
                    🔬 EST-CE QUE VOTRE IA SERA PLUS INTELLIGENTE À 10 MILLIONS D'UTILISATEURS ?
                  </h3>

                  <div className="space-y-2.5 text-[10.5px] text-gray-300 leading-normal font-medium">
                    <p>
                      <strong>Le Cerveau de base (Raisonnement) - INCHANGÉ :</strong>
                    </p>
                    <p className="text-gray-400 pl-2 border-l border-white/5 py-0.5 italic text-[10px]">
                      "Les paramètres et poids fixes neuronaux de votre IA restent les mêmes sur 1 instance ou sur 10 000. L'IA n'apprend pas de nouveaux schémas logiques de base simplement car le trafic augmente."
                    </p>

                    <p className="pt-2">
                      <strong>L'Intelligence émergente en Réseau - DÉCUPLÉE (+280%) :</strong>
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-gray-400 text-[10px]">
                      <li><strong className="text-purple-400 font-bold">Collaborations d'Essaim (Swarm) :</strong> Plusieurs micro-agents s'exécutent en parallèle sur K8s pour vérifier, composer et valider le consensus d'une seule requête complexe.</li>
                      <li><strong className="text-emerald-400 font-bold">Mémoire Cache Partagée :</strong> Avec 10M d'utilisateurs interreliés, la base de cache vectoriel Pinecone élimine les redondances et permet d'assimiler les résolutions d'autres threads en 8ms.</li>
                      <li><strong className="text-[#00f0ff] font-bold">Boucle de Rétroaction RLHF :</strong> Kubernetes canalise le feedback de millions de sessions pour auto-améliorer dynamiquement les prompts récursifs.</li>
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 bg-purple-500/5 border border-purple-500/20 rounded-xl text-[9px] text-gray-400 font-mono leading-relaxed">
                  <strong>Conclusion :</strong> Kubernetes ne change pas l'intelligence intrinsèque du modèle, mais fournit le système nerveux central à grande échelle qui permet de multiplier par <strong className="text-purple-300 font-bold">+280%</strong> la précision collective de votre agent d'intelligence.
                </div>
              </div>
            </div>

            {/* INTERACTIVE SHOT TESTING INPUT & LOG TERMINAL */}
            <div className="col-span-12 grid grid-cols-12 gap-5 mt-1">
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex flex-col justify-between min-h-[280px]">
                  <div>
                    <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase mb-1.5 flex items-center gap-1.5">
                      <Play size={12} className="text-[#00f0ff]" />
                      Interactive Scaling Shell Console
                    </h3>
                    <p className="text-[8px] text-gray-500 font-mono uppercase mb-4 font-bold">
                      Submit an orchestrator instruction to compute scale workload response simulation
                    </p>

                    <div className="space-y-3">
                      <div className="flex gap-1.5 flex-wrap">
                        {["Swarm Agent Election", "Search 10M Caches", "Continuous RLHF Sync"].map((lbl, idx) => (
                          <button
                            key={lbl}
                            onClick={() => {
                              if (idx === 0) setK8sQueryText("Run parallel consensus voting split-brain election across worker nodes");
                              else if (idx === 1) setK8sQueryText("Retrieve multi-tenant episodic memory caching clusters");
                              else setK8sQueryText("Aggregate user action telemetry feedback, execute live prompts evolution updates");
                            }}
                            className="bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 text-[8px] font-mono font-bold uppercase rounded-lg px-2.5 py-1.5 transition-all text-gray-400 hover:text-white cursor-pointer"
                          >
                            {lbl}
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        value={k8sQueryText}
                        onChange={(e) => setK8sQueryText(e.target.value)}
                        placeholder="Enter dynamic workflow payload instruction..."
                        className="w-full bg-[#050505] border border-white/10 rounded-xl p-3 font-mono text-[9px] text-white leading-relaxed focus:border-purple-500/40 focus:outline-[#00f0ff] transition-all"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <button
                      onClick={handleSimulateK8sQuery}
                      disabled={isSimulatingK8s}
                      className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_12px_rgba(168,85,247,0.15)] disabled:opacity-40 font-bold"
                    >
                      <Zap size={11} className={isSimulatingK8s ? "animate-bounce" : ""} />
                      {isSimulatingK8s ? "AUTOSCALING NODE RESOURCES..." : "LAUNCH K8S SCALE SIMULATION"}
                    </button>
                  </div>
                </div>
              </div>

              {/* LIVE K8S POD ENGINE OUTPUT TERMINAL */}
              <div className="col-span-12 xl:col-span-6 flex flex-col gap-4">
                <div className="panel-container rounded-2xl bg-black/40 border border-white/5 flex-1 flex flex-col min-h-[280px] overflow-hidden">
                  <div className="p-3 border-b border-white/5 flex justify-between items-center bg-black/20">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
                      <span className="text-[8px] font-black uppercase tracking-wider font-mono text-white">Live K8s Node Pod terminal monitor</span>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-[8.5px] bg-black/80 max-h-[300px]">
                    {k8sTerminalLogs.length === 0 ? (
                      <div className="text-gray-500 text-center py-12 italic font-semibold">
                        Terminal idle. Click 'LAUNCH K8S SCALE SIMULATION' to stream orchestrator pipeline logs...
                      </div>
                    ) : (
                      k8sTerminalLogs.map((log, index) => {
                        let colorClass = "text-gray-300";
                        if (log.includes("🟢") || log.includes("Instantly") || log.includes("successful") || log.includes("resolved") || log.includes("avoided")) colorClass = "text-[#10b981] font-bold";
                        else if (log.includes("Evaluating") || log.includes("Checking")) colorClass = "text-purple-400";
                        else if (log.includes("⚡") || log.includes("HorizontalPodAutoscaler") || log.includes("Kubernetes")) colorClass = "text-[#00f0ff] font-bold";

                        return (
                          <div key={index} className={`leading-relaxed ${colorClass}`}>
                            {log}
                          </div>
                        );
                      })
                    )}

                    {k8sResponse && (
                      <div className="mt-4 p-4 border border-purple-500/20 bg-purple-500/5 rounded-xl space-y-2 font-sans text-xs text-gray-200">
                        {/* Custom parsed summary elements */}
                        <div className="text-purple-400 font-extrabold uppercase font-mono tracking-widest border-b border-white/5 pb-1 flex items-center gap-1.5">
                          <CheckCircle2 size={12} />
                          SCALING INTELLIGENCE OVERVIEW / SYNTHÈSE:
                        </div>
                        <div className="text-[10px] space-y-2 leading-relaxed text-gray-300">
                          <p>
                            <span className="text-[#00f0ff] font-bold">Intelligence Intuitive du modèle :</span> Non, elle reste fixe car la taille du réseau neuronal est inchangée. Un calcul identique se produit au cœur de chaque jeton généré par Gemini.
                          </p>
                          <p>
                            <span className="text-emerald-400 font-bold">Intelligence d'Essaim émergente :</span> <strong>Oui !</strong> En alliant des milliers de réplicas, vous construisez des arbres de vote parallèles d'agents (Planners, Experts, Verifiers) pour une même tâche, éliminant les erreurs logiques isolées et atteignant un taux de succès d'ingénierie supérieur.
                          </p>
                          <p>
                            Le cache global vectorisé Pinecone stocke et partage sémantiquement les solutions complexes résolues à travers les 10M d'utilisateurs, reproduisant une mémoire sémantique collective.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-12 gap-5 relative z-10 text-white font-sans"
        >
          {/* HEADER SUMMARY CARDS & ATTUNEMENT CONTROLLER BAR */}
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Stat 1: National Stability Index */}
            <div className="panel-container p-4 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between group overflow-hidden relative">
              <div className="space-y-1.5 flex-1">
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <Activity size={10} className="text-emerald-400" />
                  Canada Stability Index
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black font-mono text-emerald-400">
                    {(canadaSectors.reduce((acc, s) => acc + s.capacity, 0) / 10).toFixed(1)}%
                  </span>
                  <span className="text-[7px] text-emerald-500 font-mono font-bold uppercase bg-emerald-500/10 px-1 py-0.5 rounded">Optimal</span>
                </div>
                <p className="text-[8px] text-gray-500">Average available operational capacity</p>
              </div>
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 blur-xl pointer-events-none" />
            </div>

            {/* Stat 2: Gov Infrastructure Relief Ratio */}
            <div className="panel-container p-4 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between group overflow-hidden relative">
              <div className="space-y-1.5 flex-1">
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <RefreshCw size={10} className="text-[#00f0ff]" />
                  Active Stressed Systems
                </span>
                <div className="flex items-baseline gap-2">
                  <span className={`text-2xl font-black font-mono ${canadaSectors.filter(s => s.status === "STRESSED").length > 0 ? "text-yellow-400 animate-pulse" : "text-[#00f0ff]"}`}>
                    {canadaSectors.filter(s => s.status === "STRESSED").length}
                  </span>
                  <span className="text-[7px] text-gray-400 font-mono">/ 10 National Sectors</span>
                </div>
                <p className="text-[8px] text-gray-500">Listed sectors requiring active planner mitigation</p>
              </div>
              <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 blur-xl pointer-events-none" />
            </div>

            {/* Stat 3: Simulated Problems Resolved */}
            <div className="panel-container p-4 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between group overflow-hidden relative">
              <div className="space-y-1.5 flex-1">
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-1.5">
                  <CheckCircle2 size={10} className="text-purple-400" />
                  Problems Resolved
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-black font-mono text-purple-400">
                    {simulatedProblemsResolvedCount}
                  </span>
                  <span className="text-[7.5px] text-[#10b981] font-mono font-bold">+100% SUCCESS RATE</span>
                </div>
                <p className="text-[8px] text-gray-500">Autonomous planning solutions executed ex-post</p>
              </div>
              <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 blur-xl pointer-events-none" />
            </div>

            {/* Controller: Run Canada-Wide Optimal Attunement */}
            <div className="panel-container p-4 rounded-xl bg-gradient-to-br from-black/80 to-emerald-950/30 border border-emerald-500/20 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 blur-xl pointer-events-none" />
              <div className="flex justify-between items-center mb-1">
                <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Sovereign Relief Control</span>
                <span className="text-[8px] font-mono text-gray-500">SANDBOX MODE ONLY</span>
              </div>
              
              {isOptimizingSectors ? (
                <div className="space-y-1.5 py-0.5">
                  <div className="flex justify-between text-[8px] font-mono font-bold">
                    <span className="text-[#00f0ff] uppercase animate-pulse">Running Attunement...</span>
                    <span>{sectorOptimizationProgress}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-1 rounded overflow-hidden">
                    <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${sectorOptimizationProgress}%` }} />
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleOptimizeAllSectors}
                  className="w-full py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white text-[9px] font-black uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                >
                  <Droplet size={11} className="animate-bounce" />
                  HOLISTIC ATTUNEMENT ENGINE
                </button>
              )}
              <p className="text-[7px] text-gray-500 mt-1.5 leading-none">Mitigates stress asynchronically to relieve public government structures.</p>
            </div>

          </div>

          {/* MAIN GRID: 10 SECTORS LIST (LEFT) & SECTOR INSPECTOR (RIGHT) */}
          <div className="col-span-12 grid grid-cols-12 gap-5 mt-2">
            
            {/* LEFT: 10 SECTORS INTERACTIVE PANEL */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
              <div className="panel-container p-5 rounded-2xl bg-black/40 border border-white/5 flex flex-col h-[520px]">
                <div className="flex justify-between items-center border-b border-white/5 pb-3.5 mb-3.5">
                  <div className="flex items-center gap-2">
                    <Server size={14} className="text-emerald-400" />
                    <div>
                      <h3 className="text-xs font-black tracking-widest text-[#00f0ff] uppercase">CANADA SECTOR REGISTRY</h3>
                      <p className="text-[7.5px] text-gray-500 font-mono uppercase mt-0.5">ALWAYS-ON MONITOR & AUTONOMOUS REPLICATOR</p>
                    </div>
                  </div>
                  <span className="text-[8px] font-mono text-gray-400 bg-white/5 border border-white/5 px-2 py-0.5 rounded font-extrabold">10 CORES ACTIVE</span>
                </div>

                <div className="flex-1 overflow-y-auto pr-1.5 space-y-2 custom-scrollbar">
                  {canadaSectors.map((sector) => {
                    const isSelected = selectedSectorId === sector.id;
                    const statusColor = sector.status === "STRESSED" ? "bg-yellow-400/10 text-yellow-500 border-yellow-500/20" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/10";
                    
                    return (
                      <button
                        key={sector.id}
                        onClick={() => setSelectedSectorId(sector.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col gap-2 relative overflow-hidden group cursor-pointer
                          ${isSelected 
                            ? "bg-gradient-to-r from-emerald-950/20 to-black/80 border-emerald-500/30 shadow-[inset_0_0_15px_rgba(16,185,129,0.02)]" 
                            : "bg-black/20 border-white/5 hover:border-white/10 hover:bg-black/35"
                          }
                        `}
                      >
                        {isSelected && (
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#10b981]" />
                        )}

                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="text-[7.5px] font-mono font-black text-gray-500 uppercase tracking-widest">{sector.category} SECTOR</span>
                            <h4 className={`text-[11px] font-bold transition-all ${isSelected ? "text-[#00f0ff]" : "text-gray-200 group-hover:text-white"}`}>{sector.name}</h4>
                          </div>
                          
                          <span className={`text-[7px] font-mono px-1.5 py-0.5 rounded border ${statusColor}`}>
                            {sector.status}
                          </span>
                        </div>

                        {/* Capacity and Stress linear meters */}
                        <div className="grid grid-cols-2 gap-3 pt-0.5">
                          <div className="space-y-1">
                            <div className="flex justify-between text-[7px] font-mono text-gray-500">
                              <span>Available Cap:</span>
                              <span className="text-gray-300 font-bold">{sector.capacity}%</span>
                            </div>
                            <div className="w-full bg-white/5 h-0.5 rounded overflow-hidden">
                              <div className="bg-emerald-500 h-full" style={{ width: `${sector.capacity}%` }} />
                            </div>
                          </div>

                          <div className="space-y-1">
                            <div className="flex justify-between text-[7px] font-mono text-gray-500">
                              <span>Local Strain:</span>
                              <span className={`font-bold ${sector.stress > 30 ? "text-yellow-400 animate-pulse" : "text-gray-400"}`}>{sector.stress}%</span>
                            </div>
                            <div className="w-full bg-white/5 h-0.5 rounded overflow-hidden">
                              <div className={`h-full ${sector.stress > 30 ? "bg-yellow-400" : "bg-cyan-500"}`} style={{ width: `${sector.stress}%` }} />
                            </div>
                          </div>
                        </div>

                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* RIGHT: SECTOR INSPECTOR & MANUAL FORCE ACTION DECK */}
            <div className="col-span-12 lg:col-span-7 flex flex-col gap-4">
              {(() => {
                const sector = canadaSectors.find(s => s.id === selectedSectorId) || canadaSectors[0];
                
                const handleManualRelieve = () => {
                  setCanadaSectors(prev => 
                    prev.map(s => s.id === sector.id ? {
                      ...s,
                      capacity: 98.4,
                      stress: 1.8,
                      load: 38.0,
                      status: "OPTIMAL" as const,
                      currentProblem: "No pending active issues. Steady-state optimal capacity achieved.",
                      lastOptimizationLog: "Manual sovereign relief protocol overrides local parameter constraints. Capacity peaked successfully."
                    } : s)
                  );
                  setOptimizationLogs(prev => [
                    `[Supervisor] [${new Date().toLocaleTimeString()}] OVERRIDE: Executed manual distress-relief on [${sector.category}].`,
                    `[Optimizer] [${new Date().toLocaleTimeString()}] RESOLVED: "${sector.currentProblem}"`,
                    ...prev
                  ]);
                  setSimulatedProblemsResolvedCount(p => p + 1);
                };

                const handleManualStress = () => {
                  const shockProblems: Record<string, string> = {
                    energy: "High voltage surge on Bruce Power distribution line 3 during extreme winter overload.",
                    water: "Inflow sediment surge in St. Lawrence pipeline mesh causing turbidity spikes.",
                    food: "Severe grain car queue logistics backlogs at Saskatchewan logistics yards.",
                    transport: "Extreme multi-regional freight delay bottleneck cascading at Port of Vancouver terminal.",
                    health: "Simulated mass-admissions surge on urban metropolitan clinical admissions.",
                    finance: "Macrocad interbank settlement transaction frequency skew across sovereign channels.",
                    government: "Database deadlock on Service Canada identity verification server clusters.",
                    it_comm: "Solar wind storm causing trans-polar satellite link packets loss spike.",
                    security: "High arctic NORAD radar station telemetry connection failure.",
                    manufacturing: "Coolant system failure on automated assembly battery cells core loop."
                  };

                  const problemText = shockProblems[sector.id] || "Critical mechanical and logic drift simulated inside sector sandbox.";
                  
                  setCanadaSectors(prev => 
                    prev.map(s => s.id === sector.id ? {
                      ...s,
                      capacity: 72.4,
                      stress: 78.5,
                      load: 92.0,
                      status: "STRESSED" as const,
                      currentProblem: problemText,
                      lastOptimizationLog: "De-scaling and local distress injected. Reliever feedback loop engaged."
                    } : s)
                  );
                  setOptimizationLogs(prev => [
                    `[Planner] [${new Date().toLocaleTimeString()}] INJECT_SHOCK: Virtual chaos drill started inside [${sector.category}].`,
                    `[Supervisor] [${new Date().toLocaleTimeString()}] DISTRESS: "${problemText}"`,
                    ...prev
                  ]);
                };

                return (
                  <div className="panel-container p-6 rounded-2xl bg-black/40 border border-white/5 flex flex-col justify-between min-h-[580px] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none" />
                    
                    <div>
                      {/* Title Header */}
                      <div className="bg-white/[0.02] p-4 rounded-xl border border-white/5 flex justify-between items-center mb-4">
                        <div className="flex items-center gap-3">
                          <Brain className="text-emerald-400 animate-pulse" size={18} />
                          <div>
                            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Active Selector Target</span>
                            <h2 className="text-base font-black text-white uppercase">{sector.name}</h2>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-emerald-400 font-extrabold bg-[#10b981]/5 border border-[#10b981]/20 px-2.5 py-1 rounded">
                          L7_SANDBOX_CORE
                        </span>
                      </div>

                      {/* GEOGRAPHIC COORDINATE VECTOR MAP */}
                      <div className="mb-4 bg-black/50 border border-white/5 rounded-xl p-3 relative select-none overflow-hidden h-[155px]">
                        {/* Grid background */}
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
                        
                        {/* Legend / Stats overlay */}
                        <div className="absolute top-2 left-3 flex flex-col gap-0.5 z-10 pointer-events-none">
                          <span className="text-[7.5px] font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-1">
                            <Activity size={8} className="animate-pulse text-emerald-400" />
                            Geopolitical Vector Projection Mesh
                          </span>
                          <span className="text-[6px] text-gray-500 font-mono uppercase tracking-wider">Sovereign National Coordinates Mapping</span>
                        </div>

                        <div className="absolute top-2 right-3 flex items-center gap-1.5 z-10 text-[6px] font-mono text-gray-400">
                          <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                          GDPR CCPA ex-post certified
                        </div>

                        {/* SVG Canvas Map */}
                        <svg viewBox="0 0 500 200" className="w-full h-full relative z-0">
                          {/* Arctic Ocean Bounds */}
                          <text x="250" y="24" className="text-[6.5px] fill-gray-500/80 font-mono tracking-[0.4em]" textAnchor="middle">ARCTIC SHIELD ZONE</text>
                          <line x1="10" y1="35" x2="490" y2="35" stroke="rgba(16, 185, 129, 0.12)" strokeDasharray="3,6" />
                          
                          {/* USA Border Bounds */}
                          <line x1="10" y1="185" x2="490" y2="185" stroke="rgba(255,255,255,0.05)" />
                          <text x="250" y="194" className="text-[5.5px] fill-gray-600 font-mono tracking-[0.25em]" textAnchor="middle">SOVEREIGN SOUTHERN TRANSIT CORRIDOR</text>

                          {/* Simplified Geographic Base Path of Canada */}
                          <path 
                            d="M 45,155 L 75,115 L 140,108 L 190,48 L 270,38 L 310,42 L 390,62 L 440,112 L 470,122 L 415,158 L 375,178 L 335,185 L 275,182 L 210,175 L 145,165 Z" 
                            fill="rgba(16, 185, 129, 0.01)" 
                            stroke="rgba(16, 185, 129, 0.08)" 
                            strokeWidth="1" 
                          />

                          {/* Connection lines representing the dynamic synchronized fabric */}
                          <line x1="80" y1="140" x2="190" y2="62" stroke="rgba(0, 240, 255, 0.04)" strokeDasharray="2,3" strokeWidth="0.5" />
                          <line x1="190" y1="62" x2="360" y2="152" stroke="rgba(16, 185, 129, 0.04)" strokeDasharray="2,3" strokeWidth="0.5" />
                          <line x1="360" y1="152" x2="390" y2="145" stroke="rgba(168, 85, 247, 0.04)" strokeWidth="0.5" />

                          {/* Interactive Nodes Loop */}
                          {[
                            { id: "energy", cx: 390, cy: 145, label: "ENERGY" },
                            { id: "water", cx: 340, cy: 168, label: "WATER" },
                            { id: "food", cx: 240, cy: 135, label: "FOOD" },
                            { id: "transport", cx: 80, cy: 140, label: "TRANS" },
                            { id: "health", cx: 125, cy: 132, label: "HEALTH" },
                            { id: "finance", cx: 330, cy: 158, label: "FINANCE" },
                            { id: "government", cx: 360, cy: 152, label: "GOV" },
                            { id: "it_comm", cx: 280, cy: 110, label: "COMM" },
                            { id: "security", cx: 190, cy: 62, label: "SEC" },
                            { id: "manufacturing", cx: 310, cy: 162, label: "MFG" }
                          ].map((node) => {
                            const sectorData = canadaSectors.find(s => s.id === node.id);
                            const isSel = selectedSectorId === node.id;
                            const isStressed = sectorData?.status === "STRESSED";
                            
                            let nodeColor = "#10b981"; // optimal
                            let pulseColor = "rgba(16, 185, 129, 0.3)";
                            
                            if (isStressed) {
                              nodeColor = "#eab308"; // yellow
                              pulseColor = "rgba(234, 179, 8, 0.4)";
                            }
                            if (isSel) {
                              nodeColor = "#00f0ff"; // cyan target
                              pulseColor = "rgba(0, 240, 255, 0.5)";
                            }

                            return (
                              <g 
                                key={node.id} 
                                className="cursor-pointer group"
                                onClick={() => setSelectedSectorId(node.id)}
                              >
                                {isSel && (
                                  <circle 
                                    cx={node.cx} 
                                    cy={node.cy} 
                                    r="10" 
                                    fill="none" 
                                    stroke={nodeColor} 
                                    strokeWidth="0.5" 
                                    strokeDasharray="2,2"
                                    className="animate-spin"
                                    style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                                  />
                                )}
                                <circle 
                                  cx={node.cx} 
                                  cy={node.cy} 
                                  r={isSel ? "6.5" : "4.5"} 
                                  fill={pulseColor} 
                                />
                                <circle 
                                  cx={node.cx} 
                                  cy={node.cy} 
                                  r={isSel ? "2.5" : "1.8"} 
                                  fill={nodeColor}
                                />
                                <text 
                                  x={node.cx} 
                                  y={node.cy - 7} 
                                  className={`text-[5px] font-mono font-bold ${
                                    isSel ? "fill-[#00f0ff] font-extrabold" : "fill-gray-500 hover:fill-gray-300"
                                  }`} 
                                  textAnchor="middle"
                                >
                                  {node.label}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>

                      {/* Diagnostic Metrics Bento Matrix */}
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        
                        <div className="bg-white/[0.01] border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                          <span className="text-[7.5px] text-gray-500 font-bold uppercase tracking-wider block">Available Capacity Limit</span>
                          <span className="text-lg font-mono font-black text-[#00f0ff] mt-1">{sector.capacity}%</span>
                          <span className="text-[7px] text-gray-600 font-mono">Maximum execution headroom</span>
                        </div>

                        <div className="bg-white/[0.01] border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                          <span className="text-[7.5px] text-gray-500 font-bold uppercase tracking-wider block">Real-time Load coefficient</span>
                          <span className="text-lg font-mono font-black text-purple-400 mt-1">{sector.load}%</span>
                          <span className="text-[7px] text-gray-600 font-mono">Production rate indicator</span>
                        </div>

                        <div className="bg-white/[0.01] border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                          <span className="text-[7.5px] text-gray-500 font-bold uppercase tracking-wider block">Sovereign Strain index</span>
                          <span className={`text-lg font-mono font-black mt-1 ${sector.stress > 30 ? "text-yellow-400" : "text-emerald-400"}`}>
                            {sector.stress}%
                          </span>
                          <span className="text-[7px] text-gray-600 font-mono">Governing stress ratio</span>
                        </div>

                      </div>

                      {/* Active Planned Problem and Tactics */}
                      <div className="space-y-4">
                        <div className="p-4 bg-red-500/5 border border-red-500/10 rounded-xl space-y-1.5">
                          <span className="text-[8px] font-black text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                            <AlertTriangle size={11} />
                            Simulated Distress Incident / Problème détecté :
                          </span>
                          <p className="text-[11px] font-mono text-gray-300 leading-relaxed font-semibold">
                            "{sector.currentProblem}"
                          </p>
                        </div>

                        <div className="p-4 bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl space-y-1.5">
                          <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                            <CheckCircle2 size={11} />
                            Planned Mitigation Option / Solution & Optimisation :
                          </span>
                          <p className="text-[10px] text-gray-300 font-medium leading-relaxed italic">
                            "{sector.lastOptimizationLog}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Operational Trigger deck */}
                    <div className="pt-4 border-t border-white/5 flex gap-3">
                      <button
                        onClick={handleManualRelieve}
                        className="flex-1 py-3 bg-[#10b981]/25 hover:bg-[#10b981]/40 border border-[#10b981]/40 text-emerald-300 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 size={12} />
                        OPTIMISE & DESTRESS NETWORKS
                      </button>

                      <button
                        onClick={handleManualStress}
                        className="px-5 py-3 bg-red-500/20 hover:bg-red-500 border border-red-500/30 hover:text-white text-red-500 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:shadow-[0_0_15px_rgba(239,68,68,0.25)]"
                      >
                        <Flame size={12} />
                        INJECT CHAOS DRILL
                      </button>
                    </div>

                  </div>
                );
              })()}
            </div>

          </div>

          {/* CANADA AUTONOMOUS PLANNER LEDGER TERMINAL (BOTTOM COGNITIVE MONITOR FEED) */}
          <div className="col-span-12 flex flex-col gap-4 mt-2">
            <div className="panel-container rounded-2xl bg-black/40 border border-white/5 flex-1 flex flex-col overflow-hidden min-h-[220px]">
              
              <div className="p-3 border-b border-white/5 flex justify-between items-center bg-black/20">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8.5px] font-black uppercase tracking-wider font-mono text-white">Canada Sovereignty Self-Repair Ledger Terminal Monitor</span>
                </div>
                <span className="text-[7.5px] font-mono text-gray-500 uppercase">GDPR Article 89.2 & CCPA ex-post safety certified</span>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-[9px] bg-[#030612]/92 max-h-[240px]">
                {optimizationLogs.map((log, index) => {
                  let alertColor = "text-gray-400";
                  if (log.includes("RESOLVED")) alertColor = "text-[#10b981] font-extrabold";
                  else if (log.includes("AUTO-OPTIMIZE")) alertColor = "text-[#00f0ff] font-bold";
                  else if (log.includes("INJECT_SHOCK")) alertColor = "text-red-400 font-bold";
                  else if (log.includes("STRATEGY")) alertColor = "text-purple-400";
                  else if (log.includes("COMPLETE")) alertColor = "text-emerald-400 font-black";

                  return (
                    <div key={index} className={`leading-relaxed ${alertColor}`}>
                      {log}
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

        </motion.div>
      )}

    </div>
  );
}
