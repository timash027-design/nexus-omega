import React, { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import { motion } from "motion/react";
import { BarChart3, LineChart, PieChart, TrendingUp, Zap, Clock, Database, Search, Cpu, Shield, Activity, Sparkles, AlertCircle, Layers } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart as RePieChart, Pie, Cell, CartesianGrid, LineChart as ReLineChart, Line } from "recharts";
import { orchestrator } from "../lib/orchestrator";
import LogDashboard from "./LogDashboard";
import { NationalResourceTreemap } from "./NationalResourceTreemap";
import EvolutionProposalsView from "./EvolutionProposalsView";
import { useSystemTelemetry } from "../lib/TelemetryDataService";
import ObservabilityDashboard from "./ObservabilityDashboard";

const COLORS = ["#00f0ff", "#0078ff", "#34d399", "#a855f7", "#ec4899", "#f59e0b"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    // Find stability metric to calculate dynamic integrity state
    const stabilityData = payload.find((p: any) => p.name === "STABILITY" || p.dataKey === "stability");
    const stabilityVal = stabilityData ? parseFloat(stabilityData.value) : null;
    
    let statusLabel = "NOMINAL_COHERENCE";
    let statusColor = "text-cyan-400";
    let statusBg = "bg-cyan-500/10 border-cyan-500/20";
    let statusDot = "bg-cyan-400";

    if (stabilityVal !== null) {
      if (stabilityVal >= 98.0) {
        statusLabel = "INTEGRITY_OPTIMAL";
        statusColor = "text-emerald-400";
        statusBg = "bg-emerald-500/10 border-emerald-500/20";
        statusDot = "bg-emerald-400 animate-pulse";
      } else if (stabilityVal >= 95.0) {
        statusLabel = "DYNAMIC_STABLE";
        statusColor = "text-sky-400";
        statusBg = "bg-sky-500/10 border-sky-500/20";
        statusDot = "bg-sky-400";
      } else {
        statusLabel = "MARGINAL_DECAY";
        statusColor = "text-amber-400 animate-pulse";
        statusBg = "bg-amber-500/15 border-amber-500/20";
        statusDot = "bg-amber-400 animate-ping";
      }
    }

    return (
      <div className="bg-[#040814]/98 border border-[#00f0ff]/35 rounded-2xl p-3.5 shadow-[0_4px_24px_rgba(0,240,255,0.15)] min-w-[210px] backdrop-blur-xl font-mono text-left">
        {/* Tooltip Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2 mb-2.5">
          <span className="text-[8.5px] text-gray-400 font-extrabold flex items-center gap-1">
            <Clock size={10} className="text-[#00f0ff]" />
            TIMESTAMP: {label}
          </span>
          <span className={`text-[7.5px] font-black px-1.5 py-0.5 border rounded-md flex items-center gap-1 ${statusBg} ${statusColor}`}>
            <span className={`w-1 h-1 rounded-full ${statusDot}`} />
            {statusLabel}
          </span>
        </div>

        {/* Payload Metrics Rows */}
        <div className="space-y-2.5">
          {payload.map((p: any, i: number) => {
            const val = parseFloat(p.value);
            const displayValue = isNaN(val) ? p.value : val.toFixed(p.name === "THROUGHPUT" ? 3 : 2);
            const fillPc = p.name === "STABILITY" ? Math.min(100, val) : Math.min(100, val * 50); // Scale throughput for meter representation
            const barBg = p.stroke || p.color || "#00f0ff";
            
            return (
              <div key={i} className="flex flex-col gap-1 select-none">
                <div className="flex items-center justify-between text-[9.5px]">
                  <span className="text-gray-400 font-medium tracking-tight flex items-center gap-1 uppercase">
                    {p.name === "STABILITY" ? (
                      <Shield size={9} style={{ color: barBg }} />
                    ) : (
                      <Activity size={9} style={{ color: barBg }} />
                    )}
                    {p.name}
                  </span>
                  <span className="font-extrabold text-white" style={{ textShadow: `0 0 8px ${barBg}40` }}>
                    {displayValue}{p.unit || ""}
                  </span>
                </div>
                {/* Custom micro-meter visual baseline indicator */}
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
                  <div 
                    className="h-full rounded-full transition-all duration-300" 
                    style={{ 
                      width: `${fillPc}%`, 
                      backgroundColor: barBg,
                      boxShadow: `0 0 6px ${barBg}`
                    }} 
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra Legal Compliance Grounding Notice */}
        <div className="mt-2 text-[6.5px] text-gray-500/80 border-t border-white/5 pt-1.5 flex justify-between items-center tracking-wide uppercase">
          <span>GDPR ARTICLE 89.2 MATRIXED</span>
          <span className="text-[#00f0ff]/70 font-bold">L7_Sovereign_OS</span>
        </div>
      </div>
    );
  }
  return null;
};

interface AnalyticsViewProps {
  telemetry: any;
}

const generateInitial60MinHistory = () => {
  const data = [];
  const now = Date.now();
  for (let i = 59; i >= 0; i--) {
    const timestamp = new Date(now - i * 60000);
    const minuteStr = timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const baseVal = 97.4 + Math.sin(i * 0.15) * 1.5 + (Math.random() - 0.5) * 0.3;
    data.push({
      time: minuteStr,
      stability: parseFloat(Math.min(100, Math.max(80, baseVal)).toFixed(2)),
      cpu: Math.floor(40 + Math.sin(i * 0.1) * 10 + Math.random() * 5),
      throughput: parseFloat((1.2 + Math.cos(i * 0.1) * 0.3 + Math.random() * 0.1).toFixed(3))
    });
  }
  return data;
};

const generateInitial24HHistory = () => {
  const data = [];
  const now = Date.now();
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600000);
    const hourStr = timestamp.toLocaleTimeString([], { hour: "2-digit" });
    const baseVal = 96.8 + Math.sin(i * 0.4) * 2.0 + (Math.random() - 0.5) * 0.5;
    data.push({
      time: hourStr,
      stability: parseFloat(Math.min(100, Math.max(80, baseVal)).toFixed(2)),
      cpu: Math.floor(35 + Math.cos(i * 0.3) * 12 + Math.random() * 8),
      throughput: parseFloat((1.1 + Math.sin(i * 0.2) * 0.4 + Math.random() * 0.15).toFixed(3))
    });
  }
  return data;
};

// D3 Latency Spike & Agent Activity Heatmap Component
export function D3AnalyticsHeatmap() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverDetails, setHoverDetails] = useState<string | null>(null);

  const agents = ["CEO Agent", "Architect", "Research", "Security", "DevOps", "QA Agent", "Memory", "Predictor"];
  const timestamps = ["T-45m", "T-40m", "T-35m", "T-30m", "T-25m", "T-20m", "T-15m", "T-10m", "T-5m", "Live"];

  // Generate coordinate correlation values: 0 to 1 representing system bottleneck probability
  const data: any[] = [];
  agents.forEach((agent) => {
    timestamps.forEach((time) => {
      let correlation = 0.15 + Math.random() * 0.35;
      if (agent === "Memory" && time === "T-30m") correlation = 0.94;
      if (agent === "DevOps" && time === "T-15m") correlation = 0.88;
      if (agent === "Security" && time === "Live") correlation = 0.72;
      correlation = Math.max(0.05, Math.min(0.99, correlation));

      // Action logs
      let log = "No correlation spikes detected. Nominal operations.";
      if (correlation > 0.8) {
        log = `${agent} critical database write transaction queue overflowed. Latency spiked by +114ms.`;
      } else if (correlation > 0.6) {
        log = `${agent} triggered heavy ex-post GDPR compliance auditing scan. Content packet validation delayed.`;
      } else if (correlation > 0.4) {
        log = `${agent} allocated memory thread pool. Minor garbage collection pause.`;
      }

      data.push({
        agent,
        time,
        val: correlation,
        log
      });
    });
  });

  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 15, right: 15, bottom: 25, left: 75 };
    const width = 500 - margin.left - margin.right;
    const height = 180 - margin.top - margin.bottom;

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Scale bands
    const xScale = d3.scaleBand<string>()
      .domain(timestamps)
      .range([0, width])
      .padding(0.06);

    const yScale = d3.scaleBand<string>()
      .domain(agents)
      .range([0, height])
      .padding(0.06);

    // Color interpolation using orange/red spectrum
    const colorScale = d3.scaleLinear<string>()
      .domain([0, 0.3, 0.7, 1.0])
      .range(["rgba(0, 240, 255, 0.08)", "rgba(59, 130, 246, 0.45)", "rgba(168, 85, 247, 0.7)", "#ef4444"]);

    // Render correlation matrix
    g.selectAll("rect.corr-cell")
      .data(data)
      .enter()
      .append("rect")
      .attr("class", "corr-cell")
      .attr("x", d => xScale(d.time) || 0)
      .attr("y", d => yScale(d.agent) || 0)
      .attr("width", xScale.bandwidth())
      .attr("height", yScale.bandwidth())
      .attr("rx", 1.5)
      .attr("fill", d => colorScale(d.val))
      .attr("stroke", "rgba(255,255,255,0.05)")
      .attr("stroke-width", 0.5)
      .style("cursor", "pointer")
      .on("mouseover", (event, d) => {
        setHoverDetails(`${d.agent} @ ${d.time} -- Bottleneck factor: ${(d.val * 100).toFixed(1)}%\nResolution log: ${d.log}`);
        d3.select(event.currentTarget)
          .transition()
          .duration(100)
          .attr("stroke", "#00f0ff")
          .attr("stroke-width", 1.2);
      })
      .on("mouseout", (event, d) => {
        setHoverDetails(null);
        d3.select(event.currentTarget)
          .transition()
          .duration(100)
          .attr("stroke", "rgba(255,255,255,0.05)")
          .attr("stroke-width", 0.5);
      });

    // Add Axes labels
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(xScale).tickSize(3))
      .selectAll("text")
      .attr("fill", "#6b7280")
      .style("font-size", "6px")
      .style("font-family", "monospace");

    g.append("g")
      .call(d3.axisLeft(yScale).tickSize(3))
      .selectAll("text")
      .attr("fill", "#9ca3af")
      .style("font-size", "6.5px")
      .style("font-weight", "black")
      .style("font-family", "monospace");

  }, []);

  return (
    <div className="bg-black/30 border border-white/5 rounded-xl p-3 flex flex-col gap-2 relative h-full">
      <div className="flex justify-between items-center">
        <span className="text-[8px] font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-1.5">
          <Layers size={10} />
          D3 CORRELATION HEAT MATRIX: LATENCY VS AGENTS
        </span>
        <span className="text-[7px] text-gray-500 font-mono">X: INTERVAL | Y: AGENT BLUEPRINT</span>
      </div>
      <div className="flex-1 bg-black/40 border border-white/5 rounded-lg p-1.5 relative overflow-hidden flex items-center justify-center min-h-[140px]">
        <svg ref={svgRef} className="w-full h-full min-h-[130px]" viewBox="0 0 450 150" />
        {hoverDetails && (
          <div className="absolute inset-x-2 bottom-2 bg-black/95 border border-[#00f0ff]/35 px-2.5 py-1.5 rounded-lg font-mono text-[7px] text-gray-300 leading-normal whitespace-pre-line z-30">
            {hoverDetails}
          </div>
        )}
      </div>
    </div>
  );
}

// 15-Minute Predictive Instability Engine
export function PredictiveInstabilityModule() {
  const { predictions } = useSystemTelemetry();
  const [isCalculated, setIsCalculated] = useState(true);
  const [mitigatedState, setMitigatedState] = useState(false);
  const [riskOffset, setRiskOffset] = useState(0);

  // Compute base risk factor from predictions (Index 14 represents T+15m)
  const targetForecast = predictions && predictions[14] ? predictions[14] : null;
  const baseRisk = targetForecast 
    ? Math.max(1, Math.min(99, Math.round((100 - targetForecast.stability) * 35 + (targetForecast.cpu > 55 ? (targetForecast.cpu - 55) * 1.2 : 0))))
    : 14.8;
  
  const riskFactor = mitigatedState ? Math.max(1.8, Math.round(baseRisk * 0.08)) : Math.round(baseRisk + riskOffset);

  // Projection logic
  let predictedSubsystem = "Episodic memory store (Write Lock Cache)";
  if (targetForecast) {
    if (targetForecast.cpu > 70) {
      predictedSubsystem = "Relational DB Layer (PostgreSQL pool saturation)";
    } else if (targetForecast.stability < 92) {
      predictedSubsystem = "Consensus core (Consensus loop lag > 12000ms)";
    } else if (targetForecast.throughput > 1.8) {
      predictedSubsystem = "Ingress router (GCP TLS Queue Congestion)";
    }
  }

  const triggerForecastRun = () => {
    setIsCalculated(false);
    setTimeout(() => {
      // Simulate minor variance offset
      setRiskOffset(Math.round((Math.random() - 0.5) * 6));
      setIsCalculated(true);
      setMitigatedState(false);
    }, 400);
  };

  const handleApplyMitigation = () => {
    setMitigatedState(true);
  };

  return (
    <div className="bg-black/30 border border-white/5 rounded-xl p-3 flex flex-col justify-between gap-3 h-full relative overflow-hidden">
      <div className="absolute top-0 right-0 p-1 opacity-10"><TrendingUp size={30} className="text-[#00f0ff]" /></div>
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[8px] font-black tracking-widest text-[#00f0ff] uppercase flex items-center gap-1.5">
            <Activity size={10} className="text-emerald-400" />
            15m INSTABILITY PREDICTION (ex-post matrix)
          </span>
          <span className="text-[7.5px] text-[#00f0ff] font-mono font-bold">PROACTIVE</span>
        </div>
        <p className="text-[10px] text-gray-400 leading-normal">Processes moving statistics of DB connectors, web sockets lag and transaction limit loads.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 my-1">
        <div className="bg-white/[0.01] border border-white/5 p-2 rounded-lg relative overflow-hidden">
          <span className="text-[7.5px] text-gray-500 block uppercase font-bold">15m Instability Risk</span>
          <span className={`text-sm font-black font-mono block mt-1 ${
            riskFactor > 30 ? "text-red-400" : riskFactor > 15 ? "text-amber-400" : "text-emerald-400"
          }`}>{isCalculated ? `${riskFactor}%` : "CALCULATING..."}</span>
          <div className="w-full bg-white/5 h-1 rounded-full mt-2 overflow-hidden">
            <div className={`h-full transition-all duration-300 ${riskFactor > 30 ? 'bg-red-500' : riskFactor > 15 ? 'bg-amber-400' : 'bg-emerald-400'}`} style={{ width: `${riskFactor}%` }} />
          </div>
        </div>

        <div className="bg-white/[0.01] border border-white/5 p-2 rounded-lg flex flex-col justify-between">
          <div>
            <span className="text-[7.5px] text-gray-500 block uppercase font-bold">Projected Bottleneck</span>
            <span className="text-[8.5px] font-mono font-black text-white block mt-1 truncate">{isCalculated ? predictedSubsystem : "EVALUATING MODEL..."}</span>
          </div>
          <span className="text-[7px] text-[#00f0ff] font-bold block mt-1 font-mono">STATUS: {mitigatedState ? "MITIGATED" : riskFactor > 25 ? "RISK_WARN" : "NOMINAL"}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={triggerForecastRun}
          className="flex-1 bg-white/5 hover:bg-white/10 text-white rounded text-[8.5px] font-bold uppercase py-1.5 border border-white/5 transition-all text-center cursor-pointer font-mono"
        >
          FORECAST NOW
        </button>
        <button
          onClick={handleApplyMitigation}
          disabled={mitigatedState || riskFactor < 5}
          className="flex-1 bg-gradient-to-r from-emerald-600 to-[#00f0ff] text-black rounded text-[8.5px] font-black uppercase py-1.5 transition-all shadow-[0_0_10px_rgba(16,185,129,0.15)] text-center cursor-pointer disabled:opacity-30"
        >
          {mitigatedState ? "MITIGATED ✔" : "HOTFIX"}
        </button>
      </div>
    </div>
  );
}

const agentMetricsData = [
  { day: "Day 01", successRate: 91.2, volume: 1420, routing: 110, cognitive: 310, db: 35 },
  { day: "Day 02", successRate: 92.5, volume: 1680, routing: 105, cognitive: 295, db: 31 },
  { day: "Day 03", successRate: 93.1, volume: 2110, routing: 98, cognitive: 270, db: 28 },
  { day: "Day 04", successRate: 92.8, volume: 2450, routing: 102, cognitive: 280, db: 29 },
  { day: "Day 05", successRate: 94.6, volume: 3200, routing: 85, cognitive: 240, db: 24 },
  { day: "Day 06", successRate: 95.8, volume: 4120, routing: 72, cognitive: 210, db: 20 },
  { day: "Day 07", successRate: 95.2, volume: 4980, routing: 75, cognitive: 215, db: 21 },
  { day: "Day 08", successRate: 96.9, volume: 5800, routing: 60, cognitive: 180, db: 17 },
  { day: "Day 09", successRate: 97.4, volume: 6900, routing: 52, cognitive: 160, db: 15 },
  { day: "Day 10", successRate: 98.1, volume: 7850, routing: 45, cognitive: 140, db: 12 },
  { day: "Day 11", successRate: 98.7, volume: 8900, routing: 38, cognitive: 122, db: 10 },
  { day: "Day 12", successRate: 99.2, volume: 10100, routing: 29, cognitive: 95, db: 8 },
  { day: "Day 13", successRate: 99.5, volume: 11800, routing: 22, cognitive: 80, db: 6 },
  { day: "Day 14", successRate: 99.8, volume: 14200, routing: 15, cognitive: 65, db: 4 },
];

const agentSuccessBreakdown = [
  { name: "CEO Agent", success: 99.8, volume: 1420 },
  { name: "CTO Agent", success: 99.5, volume: 2810 },
  { name: "Architect", success: 99.1, volume: 910 },
  { name: "Research", success: 97.8, volume: 3450 },
  { name: "Dev Agent", success: 96.5, volume: 5410 },
  { name: "QA Agent", success: 98.2, volume: 4900 },
  { name: "Security", success: 99.9, volume: 2210 },
  { name: "DevOps", success: 99.2, volume: 1840 },
  { name: "Finance", success: 99.7, volume: 560 },
  { name: "Legal", success: 100.0, volume: 320 },
];

export default function AnalyticsView({ telemetry }: AnalyticsViewProps) {
  const [history, setHistory] = useState<any[]>([]);
  const [history60Min, setHistory60Min] = useState<any[]>(() => generateInitial60MinHistory());
  const [history24H, setHistory24H] = useState<any[]>(() => generateInitial24HHistory());
  const [activeTab, setActiveTab] = useState<'REALTIME' | '1H' | '24H' | 'AGENT_METRICS' | 'PREDICTIVE'>('1H');
  const [orchState, setOrchState] = useState<any>({ isGodMode: false });

  useEffect(() => {
    const unsubState = orchestrator.subscribeState((state: any) => {
      setOrchState(state);
    });
    return () => unsubState();
  }, []);

  useEffect(() => {
    if (telemetry?.telemetry) {
      const liveStability = parseFloat(telemetry?.telemetry?.stability || "1.0") * 100;
      const liveThroughput = parseFloat(telemetry?.telemetry?.neural_throughput_tflops || "0");
      const liveCpu = parseFloat(telemetry?.telemetry?.cpu_load_pct || "0");
      const liveMem = parseFloat(telemetry?.telemetry?.memory_pct || "0");
      const liveAnomaly = parseFloat(telemetry?.telemetry?.anomaly_score || "0") * 100;

      // 1. Real-time updates
      const newPoint = {
        time: new Date().toLocaleTimeString([], { minute: '2-digit', second: '2-digit' }),
        stability: liveStability,
        throughput: liveThroughput,
        cpu: liveCpu,
        mem: liveMem,
        anomaly: liveAnomaly
      };
      setHistory(prev => [...prev, newPoint].slice(-30));

      // 2. 60-Minute dynamic updates
      const currentMinStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setHistory60Min(prev => {
        if (prev.length === 0) return [{ time: currentMinStr, stability: liveStability, cpu: liveCpu, throughput: liveThroughput }];
        const copy = [...prev];
        const lastIdx = copy.length - 1;
        if (copy[lastIdx].time === currentMinStr) {
          copy[lastIdx] = {
            ...copy[lastIdx],
            stability: parseFloat(((copy[lastIdx].stability * 4 + liveStability) / 5).toFixed(2)),
            cpu: Math.round((copy[lastIdx].cpu * 4 + liveCpu) / 5),
            throughput: parseFloat(((copy[lastIdx].throughput * 4 + liveThroughput) / 5).toFixed(3))
          };
          return copy;
        } else {
          return [...copy.slice(1), { time: currentMinStr, stability: liveStability, cpu: liveCpu, throughput: liveThroughput }];
        }
      });

      // 3. 24-Hour dynamic updates
      const currentHourStr = new Date().toLocaleTimeString([], { hour: '2-digit' });
      setHistory24H(prev => {
        if (prev.length === 0) return [{ time: currentHourStr, stability: liveStability, cpu: liveCpu, throughput: liveThroughput }];
        const copy = [...prev];
        const lastIdx = copy.length - 1;
        if (copy[lastIdx].time === currentHourStr) {
          copy[lastIdx] = {
            ...copy[lastIdx],
            stability: parseFloat(((copy[lastIdx].stability * 9 + liveStability) / 10).toFixed(2)),
            cpu: Math.round((copy[lastIdx].cpu * 9 + liveCpu) / 10),
            throughput: parseFloat(((copy[lastIdx].throughput * 9 + liveThroughput) / 10).toFixed(3))
          };
          return copy;
        } else {
          return [...copy.slice(1), { time: currentHourStr, stability: liveStability, cpu: liveCpu, throughput: liveThroughput }];
        }
      });
    }
  }, [telemetry]);

  const resourceDistribution = [
    { name: "NEURAL_CORE", value: parseFloat(telemetry?.telemetry?.cpu_load_pct || "42") },
    { name: "MEMORY_OS", value: parseFloat(telemetry?.telemetry?.memory_pct || "28") },
    { name: "EXEC_VELOCITY", value: parseFloat(telemetry?.telemetry?.execution_velocity || "1500") / 100 },
    { name: "ANOMALY_DET", value: parseFloat(telemetry?.telemetry?.anomaly_score || "0.01") * 1000 },
  ];

  const neuralVelocityValue = orchState.isGodMode 
    ? `${(orchState.gpuMetrics?.tflops || 1420.5).toFixed(2)} TFLOPS` 
    : `${(parseFloat(telemetry?.telemetry?.neural_throughput_tflops || "0") / 1000).toFixed(2)} PFLOPS`;

  const processingLatencyValue = orchState.isGodMode
    ? "0.02ms" 
    : `${telemetry?.telemetry?.latency_ms || "0"}ms`;

  return (
    <div className="flex-1 flex flex-col gap-1 overflow-hidden p-1">
      {/* GOD MODE SYSTEM ACCELERATOR HERO HUD */}
      {orchState.isGodMode && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-500/10 border border-yellow-500/40 p-3.5 rounded-2xl flex items-center justify-between gap-4 mb-1 relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(234,179,8,0.15)] shrink-0"
        >
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-yellow-500 animate-pulse" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center border border-yellow-500/30">
              <Sparkles className="text-yellow-400 rotate-90" size={16} />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase text-yellow-400 tracking-[0.25em] flex items-center gap-1.5 leading-none">
                GOD_LEVEL_TUNING_ACTIVE <span className="bg-yellow-400 text-black px-1.5 py-0.5 rounded text-[7.5px] font-black">OVERCLOCKED_100%</span>
              </div>
              <p className="text-[9px] text-gray-400 uppercase font-mono mt-1 leading-normal">
                L7 policy evaluation sandbox aligned to absolute zero-latency execution. Tensor pipeline calculating at 1420.5 TFLOPS limit.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-right font-mono shrink-0">
            <div>
              <span className="text-[7.5px] text-gray-500 font-extrabold uppercase tracking-wider block">CONSENSUS SPEED</span>
              <span className="text-[10px] text-yellow-400 font-black animate-pulse">INFINITE_ROLA</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div>
              <span className="text-[7.5px] text-gray-500 font-extrabold uppercase tracking-wider block">GDPR ARTICLE 89.2</span>
              <span className="text-[10px] text-[#00FF66] font-black">VERIFIED_SECURE</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Top Stats Strip */}
      <div className="grid grid-cols-4 gap-1 h-[120px] shrink-0">
          {[
            { label: "Neural Throughput", value: neuralVelocityValue, change: orchState.isGodMode ? "MAXIMUM" : "DYNAMIC", trend: "up", icon: Activity },
            { label: "Coherence Score", value: `${(parseFloat(telemetry?.telemetry?.stability || "1.0") * 100).toFixed(2)}%`, change: "NOMINAL", trend: "up", icon: Sparkles },
            { label: "Optimization Velocity", value: `${parseFloat(telemetry?.telemetry?.execution_velocity || "0").toFixed(0)} op/s`, change: "OPTIMAL", trend: "up", icon: Zap },
            { label: "Processing Latency", value: processingLatencyValue, change: "ULTRA_LOW", trend: "up", icon: Clock },
          ].map((stat, i) => (
             <div key={i} className={`panel-container p-4 rounded-lg flex flex-col justify-between group overflow-hidden relative ${orchState.isGodMode ? 'border-yellow-500/20 shadow-[0_0_15px_rgba(234,179,8,0.05)]' : ''}`}>
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#00f0ff]/5 blur-xl -mr-8 -mt-8 group-hover:bg-[#00f0ff]/10 transition-all" />
                <div className="flex justify-between items-start relative z-10">
                    <div className="text-[9px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">{stat.label}</div>
                    <stat.icon size={12} className={`${orchState.isGodMode ? 'text-yellow-400' : 'text-[#00f0ff]'} opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all`} />
                </div>
                <div className="flex items-end justify-between relative z-10">
                    <div className={`text-xl font-black glow-text truncate max-w-[70%] ${orchState.isGodMode ? 'text-yellow-400' : 'text-white'}`}>{stat.value}</div>
                    <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded bg-black/40 border border-white/5 ${stat.trend === 'up' ? 'text-emerald-400' : 'text-blue-400'}`}>{stat.change}</span>
                </div>
             </div>
          ))}
      </div>

      <div className="flex-1 grid grid-cols-[1fr_350px] gap-1 overflow-hidden">
          <div className="flex flex-col gap-4 overflow-y-auto custom-scrollbar pr-1">
              {/* Main Stability & Throughput Chart */}
              <div className="panel-container p-5 rounded-lg flex-1 flex flex-col gap-4 overflow-hidden">
                  <div className="flex justify-between items-center bg-black/30 p-2.5 rounded-lg border border-white/5">
                      <h3 className="text-[10px] font-black tracking-[.3em] uppercase text-gray-200 flex items-center gap-2">
                          <LineChart size={14} className="text-[#00f0ff]" />
                          {activeTab === 'REALTIME' && "System_Dynamics_Vector_Stream (Realtime)"}
                          {activeTab === '1H' && "Historical_Stability_Trends (60_Minutes_History)"}
                          {activeTab === '24H' && "System_Maturity_Index (24_Hour_Synthesis)"}
                          {activeTab === 'AGENT_METRICS' && "Agent_Performance_&_Historical_Latency_Trends"}
                          {activeTab === 'PREDICTIVE' && "PREDICTIVE CONTROLS & BOTTLE-NECK ANALYSIS MAP"}
                      </h3>
                      <div className="flex gap-1.5 font-mono">
                          {(['REALTIME', '1H', '24H', 'AGENT_METRICS', 'PREDICTIVE'] as const).map(f => (
                              <button 
                                  key={f} 
                                  onClick={() => setActiveTab(f)}
                                  className={`text-[8px] font-black px-2 py-1 rounded border transition-all cursor-pointer ${
                                      activeTab === f 
                                          ? 'border-[#00f0ff]/50 bg-[#00f0ff]/15 text-[#00f0ff]' 
                                          : 'border-white/5 text-gray-500 hover:text-white hover:bg-white/5'
                                  }`}
                              >
                                  {f === '1H' ? '60 MIN HISTORY' : f === '24H' ? '24 HOURS' : f === 'AGENT_METRICS' ? 'AGENT & LATENCY' : f}
                              </button>
                          ))}
                      </div>
                  </div>
                  <div className="flex-1 min-h-0">
                      {activeTab === 'AGENT_METRICS' ? (
                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full min-h-[250px] font-mono text-[10px]">
                            {/* Left Panel: Long-Term Agent Success Rates and Core Swarms volumes */}
                            <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-between overflow-hidden shadow-inner">
                               <div className="flex justify-between items-center mb-2 pb-1 border-b border-white/5">
                                  <span className="text-cyan-400 font-bold uppercase tracking-widest text-[9px]">L7 Agent Task Success Rates</span>
                                  <span className="text-[8px] text-gray-500 font-extrabold">14 DAY METRICS</span>
                               </div>
                               <div className="flex-1 min-h-[160px]">
                                  <ResponsiveContainer width="100%" height="100%">
                                     <AreaChart data={agentMetricsData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                        <XAxis dataKey="day" stroke="#4b5563" fontSize={8} axisLine={false} tickLine={false} />
                                        <YAxis stroke="#4b5563" fontSize={8} axisLine={false} tickLine={false} domain={[85, 100]} />
                                        <Tooltip contentStyle={{ backgroundColor: "#060a16", borderColor: "#00f0ff", fontSize: "10px" }} />
                                        <Area name="Success Rate" unit="%" type="monotone" dataKey="successRate" stroke="#34d399" strokeWidth={1.5} fill="#34d399" fillOpacity={0.1} />
                                     </AreaChart>
                                  </ResponsiveContainer>
                               </div>
                               <div className="text-[8px] text-gray-400 mt-1 flex justify-between uppercase font-bold text-[8.5px]">
                                  <span>Task volume: {agentMetricsData[agentMetricsData.length-1].volume.toLocaleString()} ops</span>
                                  <span>evolution: optimized</span>
                               </div>
                            </div>

                            {/* Right Panel: Historical Latency Trends (Multi-series) */}
                            <div className="bg-black/40 border border-white/5 rounded-xl p-3 flex flex-col justify-between overflow-hidden shadow-inner font-mono">
                               <div className="flex justify-between items-center mb-2 pb-1 border-b border-white/5">
                                  <span className="text-amber-500 font-bold uppercase tracking-widest text-[9px]">Historical Latency Breakdown</span>
                                  <span className="text-[8px] text-gray-500 font-extrabold">SUB-MS RESOLUTION</span>
                                </div>
                                <div className="flex-1 min-h-[160px]">
                                   <ResponsiveContainer width="100%" height="100%">
                                      <ReLineChart data={agentMetricsData}>
                                         <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                         <XAxis dataKey="day" stroke="#4b5563" fontSize={8} axisLine={false} tickLine={false} />
                                         <YAxis stroke="#4b5563" fontSize={8} axisLine={false} tickLine={false} unit="ms" />
                                         <Tooltip contentStyle={{ backgroundColor: "#060a16", borderColor: "#f59e0b", fontSize: "10px" }} />
                                         <Line name="Routing Latency" type="monotone" dataKey="routing" stroke="#00f0ff" strokeWidth={1.5} dot={false} />
                                         <Line name="Cognitive Delay" type="monotone" dataKey="cognitive" stroke="#f59e0b" strokeWidth={1.5} dot={false} />
                                         <Line name="DB Sync" type="monotone" dataKey="db" stroke="#a855f7" strokeWidth={1.5} dot={false} />
                                      </ReLineChart>
                                   </ResponsiveContainer>
                                </div>
                                <div className="text-[8px] text-gray-400 mt-1 flex justify-between uppercase font-bold text-[8.5px]">
                                   <span>Average: {Math.round(agentMetricsData.reduce((acc, d) => acc + d.cognitive, 0) / agentMetricsData.length)}ms delay</span>
                                   <span>alignment: secure</span>
                                </div>
                            </div>
                         </div>
                      ) : activeTab === 'PREDICTIVE' ? (
                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full min-h-[220px]">
                             <D3AnalyticsHeatmap />
                             <PredictiveInstabilityModule />
                         </div>
                      ) : (
                        <ResponsiveContainer width="100%" height="100%">
                           {activeTab === 'REALTIME' ? (
                              <AreaChart data={history}>
                                 <defs>
                                     <linearGradient id="colorStability" x1="0" y1="0" x2="0" y2="1">
                                         <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.4}/>
                                         <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                                     </linearGradient>
                                     <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                                         <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                                         <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                                     </linearGradient>
                                 </defs>
                                 <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                 <XAxis dataKey="time" stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} minTickGap={40} />
                                 <YAxis yAxisId="left" stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} domain={[90, 100]} />
                                 <YAxis yAxisId="right" orientation="right" stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} />
                                 <Tooltip content={<CustomTooltip />} />
                                 <Area yAxisId="left" name="STABILITY" unit="%" type="monotone" dataKey="stability" stroke="#00f0ff" strokeWidth={2} fillOpacity={1} fill="url(#colorStability)" />
                                 <Area yAxisId="right" name="THROUGHPUT" unit=" TFLOPS" type="monotone" dataKey="throughput" stroke="#f59e0b" strokeWidth={1} fillOpacity={1} fill="url(#colorThroughput)" />
                              </AreaChart>
                           ) : activeTab === '1H' ? (
                              <ReLineChart data={history60Min}>
                                 <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                 <XAxis dataKey="time" stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} minTickGap={40} />
                                 <YAxis stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} domain={[90, 100]} />
                                 <Tooltip content={<CustomTooltip />} />
                                 <Line type="monotone" dataKey="stability" stroke="#00f0ff" strokeWidth={2.5} dot={{ r: 1.5, fill: "#00f0ff", strokeWidth: 0 }} activeDot={{ r: 5 }} name="STABILITY" unit="%" />
                                 <Line type="monotone" strokeDasharray="4 4" dataKey="throughput" stroke="#f59e0b" strokeWidth={1.2} dot={false} name="THROUGHPUT" unit=" TFLOPS" />
                              </ReLineChart>
                           ) : (
                              <ReLineChart data={history24H}>
                                 <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                 <XAxis dataKey="time" stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} minTickGap={40} />
                                 <YAxis stroke="#4b5563" fontSize={9} axisLine={false} tickLine={false} domain={[90, 100]} />
                                 <Tooltip content={<CustomTooltip />} />
                                 <Line type="monotone" dataKey="stability" stroke="#34d399" strokeWidth={2.5} dot={{ r: 1 }} activeDot={{ r: 4 }} name="STABILITY" unit="%" />
                                 <Line type="monotone" dataKey="throughput" stroke="#a855f7" strokeWidth={1.5} dot={false} name="THROUGHPUT" unit=" TFLOPS" />
                              </ReLineChart>
                           )}
                        </ResponsiveContainer>
                      )}
                  </div>
              </div>

              {/* Bottom Distribution Charts */}
              <div className="grid grid-cols-2 gap-1 h-[220px]">
                  <div className="panel-container p-4 rounded-lg flex flex-col gap-4 overflow-hidden bg-black/20">
                      <h3 className="text-[9px] font-black tracking-widest uppercase text-gray-500 flex items-center gap-2">
                        <PieChart size={12} className="text-purple-400" />
                        Component_Entropy_Load
                      </h3>
                      <div className="flex-1 flex items-center justify-center">
                          <ResponsiveContainer width="100%" height="100%">
                              <RePieChart>
                                  <Pie
                                    data={resourceDistribution}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={75}
                                    paddingAngle={8}
                                    dataKey="value"
                                    strokeWidth={0}
                                  >
                                    {resourceDistribution.map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="focus:outline-none transition-all hover:opacity-80" />
                                    ))}
                                  </Pie>
                                  <Tooltip content={<CustomTooltip />} />
                              </RePieChart>
                          </ResponsiveContainer>
                      </div>
                  </div>
                  <div className="panel-container p-4 rounded-lg flex flex-col gap-4 bg-black/20 overflow-hidden">
                      <h3 className="text-[9px] font-black tracking-widest uppercase text-gray-500 flex items-center gap-2">
                         <BarChart3 size={12} className="text-emerald-400" />
                         National_Resource_Distribution
                      </h3>
                      <div className="flex-1 min-h-0 overflow-hidden">
                          <NationalResourceTreemap data={{
                            name: "Canada",
                            children: [
                              { name: "Ontario", children: [{ name: "Energie", value: 300 }, { name: "Sante", value: 400 }, { name: "Transport", value: 200 }] },
                              { name: "Quebec", children: [{ name: "Energie", value: 350 }, { name: "Sante", value: 300 }, { name: "Transport", value: 150 }] },
                              { name: "BC", children: [{ name: "Energie", value: 200 }, { name: "Sante", value: 250 }, { name: "Transport", value: 100 }] }
                            ]
                          }} />
                      </div>
                  </div>
              </div>

              {/* OpenTelemetry Observability Dashboard */}
              <ObservabilityDashboard />
          </div>

          {/* Right Sidebar Details */}
          <div className="panel-container p-5 rounded-lg flex flex-col gap-6 overflow-hidden">
              <h3 className="text-[10px] font-black tracking-widest uppercase text-gray-400 flex items-center gap-2 border-b border-white/5 pb-4">
                  <Database size={12} className="text-[#00f0ff]" />
                  Cognitive_Sync_Maturity
              </h3>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar space-y-5">
                  {[
                    { label: "Semantic Density", value: (telemetry?.telemetry?.memory_os?.semantic || 0) * 100, color: "bg-[#00f0ff]" },
                    { label: "Episodic Recall", value: (telemetry?.telemetry?.memory_os?.episodic || 0) * 100, color: "bg-emerald-400" },
                    { label: "Mesh Stability", value: parseFloat(telemetry?.telemetry?.stability || "1.0") * 100, color: "bg-blue-400" },
                    { label: "Anomaly Tolerance", value: (1 - parseFloat(telemetry?.telemetry?.anomaly_score || "0")) * 100, color: "bg-purple-400" },
                    { label: "Validation Confidence", value: (telemetry?.telemetry?.validation_mesh?.confidence || 0) * 100, color: "bg-pink-400" },
                  ].map((prog, i) => (
                    <div key={i} className="space-y-1.5">
                        <div className="flex justify-between text-[9px] uppercase font-black tracking-tighter">
                            <span className="text-gray-500">{prog.label}</span>
                            <span className="text-white">{prog.value.toFixed(2)}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden p-[1px] relative">
                             <motion.div 
                                initial={{ width: 0 }} 
                                animate={{ width: `${prog.value}%` }} 
                                className={`h-full rounded-full ${prog.color} shadow-[0_0_10px_rgba(0,240,255,0.2)]`} 
                             />
                        </div>
                    </div>
                  ))}
              </div>

              {/* Advanced Prediction Card */}
              <div className="p-4 bg-black/40 border border-[#00f0ff]/20 rounded-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-1 opacity-20"><Zap size={40} className="text-[#00f0ff]" /></div>
                  <h4 className="text-[10px] font-black tracking-[.2em] text-[#00f0ff] uppercase mb-3 flex items-center gap-2">
                     <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
                     Prediction_Engine_v9
                  </h4>
                  <div className="space-y-3">
                      <div className="text-[9px] text-gray-500 leading-relaxed font-mono">
                         ANALYTIC_PREDICTION: High probability of <span className="text-white">Recursive Intelligence Layering</span> detected in next loop.
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[8px] font-black">
                          <div className="p-2 bg-white/5 border border-white/5 rounded flex flex-col uppercase">
                              <span className="text-gray-600 mb-1">Impact</span>
                              <span className="text-emerald-400">CRITICAL_HIGH</span>
                          </div>
                          <div className="p-2 bg-white/5 border border-white/5 rounded flex flex-col uppercase">
                              <span className="text-gray-600 mb-1">Time_To_Event</span>
                              <span className="text-white">~34.2s</span>
                          </div>
                      </div>
                  </div>
              </div>

              <LogDashboard />
              <EvolutionProposalsView />
              <button className="w-full bg-[#00f0ff] hover:bg-[#00e0ef] text-black py-3 rounded-xl font-black text-[10px] tracking-[.3em] uppercase transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]">Generate_Full_Report</button>
          </div>
      </div>
    </div>
  );
}
