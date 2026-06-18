import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Network, 
  Cpu, 
  Clock, 
  DollarSign, 
  Database, 
  LineChart, 
  GitBranch, 
  Activity, 
  CornerDownRight, 
  Play, 
  CheckCircle2, 
  AlertTriangle,
  FileText,
  Search,
  ChevronRight
} from "lucide-react";

interface Span {
  id: string;
  name: string;
  service: string;
  status: "OK" | "WARNING" | "ERROR";
  durationMs: number;
  tokensUsed: number;
  costUSD: number;
  timestamp: string;
  depth: number; // For indentation
  phase: string;
}

export default function ObservabilityDashboard() {
  const [selectedTraceId, setSelectedTraceId] = useState<string>("T-2026-NEX-01");
  const [activeTab, setActiveTab] = useState<"SPANS" | "METRICS">("SPANS");
  const [searchTerm, setSearchTerm] = useState("");

  // Seed trace 1: Multi-Agent Cascade (Orchestrated synthesis)
  const trace1Spans: Span[] = [
    { id: "s-01", name: "COGNITIVE_OVERLINK_ROUTE", service: "Supreme Supervisor", status: "OK", durationMs: 450, tokensUsed: 1250, costUSD: 0.0025, timestamp: "14:15:20.100", depth: 0, phase: "Initialization" },
    { id: "s-02", name: "MCTS_PATHFINDING_ENUM", service: "Planner Agent", status: "OK", durationMs: 220, tokensUsed: 520, costUSD: 0.0010, timestamp: "14:15:20.150", depth: 1, phase: "Planning" },
    { id: "s-03", name: "EPISODIC_RECALL_QUERY", service: "Memory OS Substrate", status: "OK", durationMs: 85, tokensUsed: 120, costUSD: 0.0002, timestamp: "14:15:20.210", depth: 2, phase: "Retrieval" },
    { id: "s-04", name: "FRACTAL_KNOWLEDGE_SEARCH", service: "Research Agent", status: "OK", durationMs: 380, tokensUsed: 4200, costUSD: 0.0084, timestamp: "14:15:20.295", depth: 2, phase: "Deep Research" },
    { id: "s-05", name: "NATIVE_ACTION_COMPILING", service: "Builder Agent", status: "WARNING", durationMs: 190, tokensUsed: 800, costUSD: 0.0016, timestamp: "14:15:20.320", depth: 2, phase: "Build" },
    { id: "s-06", name: "CANADIAN_SUBGRID_BALANCING", service: "Executor Agent", status: "OK", durationMs: 140, tokensUsed: 310, costUSD: 0.0006, timestamp: "14:15:20.450", depth: 3, phase: "Execute" },
    { id: "s-07", name: "GDPR_ARTICLE_89.2_VALIDATION", service: "Security Agent", status: "OK", durationMs: 95, tokensUsed: 1540, costUSD: 0.0031, timestamp: "14:15:20.520", depth: 1, phase: "Audit" }
  ];

  // Seed trace 2: Standard Client Prompt Response
  const trace2Spans: Span[] = [
    { id: "s-20", name: "CONVERSATIONAL_MATRIX_RECEIVE", service: "Supreme Supervisor", status: "OK", durationMs: 110, tokensUsed: 250, costUSD: 0.0005, timestamp: "14:18:01.002", depth: 0, phase: "Initialization" },
    { id: "s-21", name: "INTENT_GROUNDING_SEMANTICS", service: "Planner Agent", status: "OK", durationMs: 75, tokensUsed: 180, costUSD: 0.0003, timestamp: "14:18:01.012", depth: 1, phase: "Planning" },
    { id: "s-22", name: "GEMINI_COGNITIVE_SYNTHESIS", service: "Research Agent", status: "OK", durationMs: 820, tokensUsed: 8400, costUSD: 0.0168, timestamp: "14:18:01.087", depth: 1, phase: "Deep Research" }
  ];

  const getActiveSpans = () => {
    const rawSpans = selectedTraceId === "T-2026-NEX-01" ? trace1Spans : trace2Spans;
    return rawSpans.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.service.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.phase.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const getStatusColor = (status: Span["status"]) => {
    switch (status) {
      case "OK": return "text-emerald-400";
      case "WARNING": return "text-amber-400";
      case "ERROR": return "text-rose-400";
      default: return "text-gray-400";
    }
  };

  const getStatusBg = (status: Span["status"]) => {
    switch (status) {
      case "OK": return "bg-emerald-500/10 border-emerald-500/20";
      case "WARNING": return "bg-amber-500/10 border-amber-500/20";
      case "ERROR": return "bg-rose-500/10 border-rose-500/20";
      default: return "bg-white/5 border-white/5";
    }
  };

  // Aggregated totals for high quality metrics widgets
  const trace1TotalMs = trace1Spans.reduce((a, b) => a + b.durationMs, 0);
  const trace1TotalTokens = trace1Spans.reduce((a, b) => a + b.tokensUsed, 0);
  const trace1TotalCost = trace1Spans.reduce((a, b) => a + b.costUSD, 0);

  const trace2TotalMs = trace2Spans.reduce((a, b) => a + b.durationMs, 0);
  const trace2TotalTokens = trace2Spans.reduce((a, b) => a + b.tokensUsed, 0);
  const trace2TotalCost = trace2Spans.reduce((a, b) => a + b.costUSD, 0);

  // Agent wise breakdowns for cumulative metrics tab representation
  const agentWiseMetrics = [
    { name: "Supreme Supervisor", spans: 124, avgLatency: "115ms", tokens: "420K", cost: "$0.840", efficiency: "99.2%" },
    { name: "Planner Agent", spans: 98, avgLatency: "210ms", tokens: "210K", cost: "$0.420", efficiency: "98.5%" },
    { name: "Research Agent", spans: 85, avgLatency: "650ms", tokens: "1.4M", cost: "$2.800", efficiency: "95.6%" },
    { name: "Builder Agent", spans: 42, avgLatency: "480ms", tokens: "600K", cost: "$1.200", efficiency: "97.4%" },
    { name: "Executor Agent", spans: 110, avgLatency: "195ms", tokens: "180K", cost: "$0.360", efficiency: "93.0%" },
    { name: "Security Agent", spans: 120, avgLatency: "92ms", tokens: "810K", cost: "$1.620", efficiency: "100%" }
  ];

  return (
    <div className="panel-container bg-black/60 border border-white/5 rounded-2xl p-5 space-y-4 flex flex-col relative z-10 w-full select-none">
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div className="flex items-center gap-2">
          <CornerDownRight className="text-[#00f0ff] animate-pulse" size={16} />
          <div>
            <h4 className="text-xs font-black tracking-widest text-white uppercase">OPENTELEMETRY TRACE EXPLORER (SANDBOX L7)</h4>
            <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest block mt-0.5">Continuous Distributed Span Latency, Token Load, & Micro-cost Telemetry</span>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-2 font-mono">
          {(["SPANS", "METRICS"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[8.5px] font-black px-3 py-1.5 border rounded-lg transition-all cursor-pointer font-extrabold ${activeTab === tab ? "border-[#00f0ff]/50 bg-[#00f0ff]/15 text-[#00f0ff]" : "border-white/5 text-gray-400 hover:text-white"}`}
            >
              {tab === "SPANS" ? "OPENTELEMETRY SPANS" : "AGENT BREAKDOWNS"}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "SPANS" ? (
        <div className="space-y-4">
          {/* Top Selection / Summary HUD */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center bg-black/30 border border-white/5 p-4 rounded-xl">
            <div>
              <span className="text-[7.5px] font-black text-gray-500 uppercase block mb-1">TARGET TRANSACTION TRACE</span>
              <select
                value={selectedTraceId}
                onChange={e => setSelectedTraceId(e.target.value)}
                className="bg-black/90 border border-white/5 rounded-lg text-xs py-2 px-3 text-white outline-none focus:border-[#00f0ff] w-full font-mono cursor-pointer"
              >
                <option value="T-2026-NEX-01">T-2026-NEX-01 [MULTI-AGENT CASCADE]</option>
                <option value="T-2026-NEX-02">T-2026-NEX-02 [USER CHAT COGNITION]</option>
              </select>
            </div>

            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-center font-mono">
              <span className="text-[7px] text-gray-500 block uppercase">CUMULATIVE LATENCY</span>
              <span className="text-sm text-white font-extrablack mt-1 block">
                {selectedTraceId === "T-2026-NEX-01" ? `${trace1TotalMs}ms` : `${trace2TotalMs}ms`}
              </span>
            </div>

            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-center font-mono">
              <span className="text-[7px] text-gray-500 block uppercase">TOTAL CONTEXT BURDEN</span>
              <span className="text-sm text-amber-500 font-extrablack mt-1 block">
                {selectedTraceId === "T-2026-NEX-01" ? `${trace1TotalTokens.toLocaleString()} Tok` : `${trace2TotalTokens.toLocaleString()} Tok`}
              </span>
            </div>

            <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg text-center font-mono">
              <span className="text-[7px] text-gray-500 block uppercase">MICRO-TRANSACTION COST</span>
              <span className="text-sm text-[#00f0ff] font-extrablack mt-1 block">
                {selectedTraceId === "T-2026-NEX-01" ? `$${trace1TotalCost.toFixed(4)}` : `$${trace2TotalCost.toFixed(4)}`}
              </span>
            </div>
          </div>

          <div className="relative">
            <input 
              type="text"
              placeholder="FILTER SPANS IN COHERENCY BUFFER..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-black border border-white/5 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 outline-none focus:border-[#00f0ff]"
            />
          </div>

          {/* Span Tree gantt visualization */}
          <div className="panel-container bg-black/60 border border-white/5 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-[1.5fr_1fr_100px_90px_90px] gap-4 px-6 py-3 border-b border-white/5 text-[8.5px] font-black text-gray-500 uppercase tracking-wider select-none bg-black/20">
              <span>Span Node Name & Hierarchy</span>
              <span>Active Service Engine</span>
              <span>Duration (Ms)</span>
              <span>Token Burden</span>
              <span>Computed Cost</span>
            </div>

            <div className="divide-y divide-white/[0.03] max-h-[240px] overflow-y-auto custom-scrollbar">
              {getActiveSpans().map((span) => {
                const indentClass = span.depth === 1 ? "pl-6" : span.depth === 2 ? "pl-12" : span.depth === 3 ? "pl-18" : "pl-3";
                const barWidthPct = Math.max(10, Math.min(100, (span.durationMs / (selectedTraceId === "T-2026-NEX-01" ? trace1TotalMs : trace2TotalMs)) * 100));

                return (
                  <div key={span.id} className="grid grid-cols-[1.5fr_1fr_100px_90px_90px] gap-4 px-6 py-4 items-center hover:bg-white/[0.02] border-l border-transparent hover:border-[#00f0ff] transition-all">
                    
                    {/* Span Hierarchy Representation */}
                    <div className="min-w-0 pr-2">
                      <div className={`flex items-center gap-2 ${indentClass}`}>
                        {span.depth > 0 && <CornerDownRight size={10} className="text-[#00f0ff]/50 shrink-0" />}
                        <span className="text-xs font-black text-white uppercase tracking-tight truncate font-mono">{span.name}</span>
                        <span className="text-[7px] font-mono text-gray-600 lowercase bg-white/5 border border-white/5 px-1 rounded shrink-0">{span.id}</span>
                      </div>
                      
                      {/* Gantt Timeline Bar */}
                      <div className="w-full h-1 bg-white/5 rounded-full mt-2 relative overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-[#00f0ff] rounded-full"
                          style={{ 
                            width: `${barWidthPct}%`,
                            marginLeft: `${span.depth * 15}%` 
                          }} 
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono text-gray-300 font-extrabold uppercase">{span.service}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-white font-mono">{span.durationMs}ms</span>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-amber-500 font-mono">
                        {span.tokensUsed.toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-black text-[#00f0ff] font-mono">
                        ${span.costUSD.toFixed(4)}
                      </span>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Agent breakout metrics tab */
        <div className="space-y-4">
          <div className="text-[9px] font-mono text-gray-500 uppercase tracking-widest select-none">
            CUMULATIVE AGENT PERFORMANCE BREAKDOWN (ALL GATES RUNNING)
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentWiseMetrics.map((agentVal, i) => (
              <div key={i} className="panel-container bg-black/60 border border-white/5 p-4 rounded-xl flex flex-col justify-between hover:border-[#00f0ff]/20 transition-all">
                <div className="flex justify-between items-start border-b border-white/5 pb-2.5 mb-2.5">
                  <div>
                    <h5 className="text-[11px] font-black text-white uppercase tracking-wider">{agentVal.name}</h5>
                    <span className="text-[7.5px] font-mono text-gray-500 uppercase block mt-0.5">Sovereign Node v4.0</span>
                  </div>
                  <Cpu className="text-[#00f0ff]/50" size={14} />
                </div>

                <div className="space-y-2 font-mono text-[9.5px]">
                  <div className="flex justify-between py-1 border-b border-white/[0.02]">
                    <span className="text-gray-500 uppercase">TRANS ACTIONS</span>
                    <span className="text-white font-bold">{agentVal.spans} traces</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.02]">
                    <span className="text-gray-500 uppercase">AVG LATENCY</span>
                    <span className="text-white font-bold">{agentVal.avgLatency}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.02]">
                    <span className="text-gray-500 uppercase">TOKEN VOLUME</span>
                    <span className="text-amber-500 font-bold">{agentVal.tokens}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500 uppercase">CUMULATIVE COST</span>
                    <span className="text-[#00f0ff] font-black">{agentVal.cost}</span>
                  </div>
                </div>

                <div className="mt-3.5 flex justify-between items-center bg-black/40 p-2 border border-white/5 rounded-lg text-[8px] font-mono">
                  <span className="text-gray-500">COHESIE ACCURACY</span>
                  <span className="text-emerald-400 font-black">{agentVal.efficiency}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-[7.5px] text-gray-500 font-mono uppercase leading-relaxed text-center">
            Tracing system hooked using custom OpenTelemetry exporter proxying telemetry streams securely inside container boundary.
          </div>
        </div>
      )}
    </div>
  );
}
