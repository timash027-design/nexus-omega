import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Sliders, Activity, Zap, BarChart2, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AnomalyDataPoint {
  day: string;
  count: number;
  criticalRatio: number; // 0 to 1
  primaryFactor: string;
}

export default function QuantumAnomalyDashboard() {
  const d3ContainerRef = useRef<SVGSVGElement | null>(null);
  const [hoverNode, setHoverNode] = useState<AnomalyDataPoint | null>(null);
  const [selectedFactor, setSelectedFactor] = useState<string>("ALL");
  const [historicalData, setHistoricalData] = useState<AnomalyDataPoint[]>([
    { day: "Mon", count: 12, criticalRatio: 0.15, primaryFactor: "Ingress Router" },
    { day: "Tue", count: 18, criticalRatio: 0.35, primaryFactor: "PostgreSQL Pools" },
    { day: "Wed", count: 8, criticalRatio: 0.12, primaryFactor: "Nominal" },
    { day: "Thu", count: 24, criticalRatio: 0.58, primaryFactor: "Episodic memory store" },
    { day: "Fri", count: 15, criticalRatio: 0.22, primaryFactor: "Agent Consensus" },
    { day: "Sat", count: 28, criticalRatio: 0.64, primaryFactor: "PostgreSQL Pools" },
    { day: "Sun", count: 9, criticalRatio: 0.10, primaryFactor: "Nominal" },
  ]);

  const [hapticLogged, setHapticLogged] = useState<string | null>(null);

  const triggerHaptic = (ms: number | number[]) => {
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(ms);
    }
    const displayValue = Array.isArray(ms) ? ms.join(",") : ms;
    setHapticLogged(`Triggered Mobile Haptic: [${displayValue}ms]`);
    setTimeout(() => setHapticLogged(null), 2500);
  };

  const handleRefresh = () => {
    triggerHaptic(80);
    // Shuffle counts randomly to display live reactive updates
    setHistoricalData(prev => prev.map(item => ({
      ...item,
      count: Math.floor(Math.random() * 32) + 5,
      criticalRatio: parseFloat(Math.random().toFixed(2))
    })));
  };

  useEffect(() => {
    if (!d3ContainerRef.current) return;
    const svg = d3.select(d3ContainerRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 25, right: 20, bottom: 40, left: 45 };
    const width = 580 - margin.left - margin.right;
    const height = 240 - margin.top - margin.bottom;

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // X Scale
    const xScale = d3.scaleBand<string>()
      .domain(historicalData.map(d => d.day))
      .range([0, width])
      .padding(0.2);

    // Y Scale (Counts)
    const yScale = d3.scaleLinear()
      .domain([0, 40])
      .range([height, 0]);

    // Color gradient for bars based on critical ratio
    // Low: Emerald, Med: Amber, High: Red
    const barColorScale = d3.scaleLinear<string>()
      .domain([0, 0.3, 0.6, 1.0])
      .range(["#10b981", "#f59e0b", "#ef4444", "#dc2626"]);

    // Render Grid Lines
    g.append("g")
      .attr("class", "grid")
      .attr("opacity", 0.15)
      .call(d3.axisLeft(yScale)
        .tickSize(-width)
        .tickFormat(null)
      )
      .selectAll("line")
      .attr("stroke", "#ffffff")
      .attr("stroke-dasharray", "2 2");

    // Draw Bars with beautiful curvature
    const bars = g.selectAll(".anomaly-bar")
      .data(historicalData)
      .enter()
      .append("g")
      .attr("class", "anomaly-bar");

    bars.append("rect")
      .attr("x", d => xScale(d.day) || 0)
      .attr("y", height) // start at bottom for transition
      .attr("width", xScale.bandwidth())
      .attr("height", 0)
      .attr("rx", 3)
      .attr("fill", d => barColorScale(d.criticalRatio))
      .attr("fill-opacity", 0.65)
      .attr("stroke", d => barColorScale(d.criticalRatio))
      .attr("stroke-width", 1.5)
      .style("cursor", "pointer")
      .on("mouseover", (event, d) => {
        setHoverNode(d);
        d3.select(event.currentTarget)
          .transition()
          .duration(150)
          .attr("fill-opacity", 0.95)
          .attr("stroke", "#ffffff")
          .attr("stroke-width", 2);
      })
      .on("mouseout", (event, d) => {
        setHoverNode(null);
        d3.select(event.currentTarget)
          .transition()
          .duration(150)
          .attr("fill-opacity", 0.65)
          .attr("stroke", barColorScale(d.criticalRatio))
          .attr("stroke-width", 1.5);
      })
      .on("click", (event, d) => {
        triggerHaptic(65);
        setSelectedFactor(d.primaryFactor);
      })
      .transition()
      .duration(700)
      .attr("y", d => yScale(d.count))
      .attr("height", d => height - yScale(d.count));

    // Dynamic Dot/Indicators inside the bars representing peak intensity cycles
    bars.append("circle")
      .attr("cx", d => (xScale(d.day) || 0) + xScale.bandwidth() / 2)
      .attr("cy", height)
      .attr("r", 3.5)
      .attr("fill", "#ffffff")
      .attr("opacity", 0)
      .transition()
      .duration(750)
      .attr("cy", d => yScale(d.count) + 10)
      .attr("opacity", 0.7);

    // Axes Layout
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(xScale).tickSize(5))
      .selectAll("text")
      .attr("fill", "#9ca3af")
      .style("font-size", "8px")
      .style("font-family", "monospace");

    g.append("g")
      .call(d3.axisLeft(yScale).ticks(5))
      .selectAll("text")
      .attr("fill", "#9ca3af")
      .style("font-size", "8px")
      .style("font-family", "monospace");

    // Add Axis Labels
    svg.append("text")
      .attr("x", 20)
      .attr("y", 15)
      .attr("fill", "#6b7280")
      .style("font-size", "7px")
      .style("font-family", "monospace")
      .text("ANOMALY Y-FREQ (PULSES)");

  }, [historicalData]);

  return (
    <div className="panel-container p-5 rounded-xl bg-[#030612]/75 border border-white/5 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f0ff]/5 blur-3xl pointer-events-none" />

      {/* Vibration Indicator Notice */}
      <AnimatePresence>
        {hapticLogged && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute top-4 right-4 bg-purple-600 text-white font-mono text-[8px] px-2.5 py-1 rounded-full z-50 uppercase font-black tracking-widest shadow-lg flex items-center gap-1.5"
          >
            <Activity className="animate-pulse" size={10} />
            {hapticLogged}
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-[9px] font-black tracking-[.25em] text-[#00f0ff] uppercase flex items-center gap-2">
            <ShieldAlert size={12} className="text-purple-400 animate-pulse" />
            QUANTUM HISTORICAL ANOMALY COGNITIVE REGISTRY
          </span>
          <button
            onClick={handleRefresh}
            className="p-1 px-2 rounded bg-white/5 border border-white/10 text-gray-400 hover:text-white cursor-pointer transition-all flex items-center gap-1 text-[8px] font-mono font-bold uppercase"
          >
            <RefreshCw size={10} />
            Sync Pulse
          </button>
        </div>
        <p className="text-[10px] text-gray-400 leading-normal">
          A D3-driven physical coordinate registry parsing anomalies, failover ratios and active bottlenecks over a 7-day cyclical model.
        </p>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center relative my-3 bg-black/40 border border-white/5 rounded-xl overflow-hidden p-3 select-none">
        <svg ref={d3ContainerRef} className="w-full max-w-[540px] h-[210px]" viewBox="0 0 580 240" />

        <AnimatePresence>
          {hoverNode ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-3 left-3 bg-black/95 border border-[#00f0ff]/40 p-2 rounded-lg font-mono text-[8px] text-gray-300 pointer-events-none uppercase space-y-0.5 z-40 max-w-[280px]"
            >
              <div>Day: <span className="text-[#00f0ff] font-black">{hoverNode.day}</span></div>
              <div>Frequency: <span className="text-white font-bold">{hoverNode.count} pulses</span></div>
              <div>Critical Ratio: <span className="text-red-400 font-bold">{(hoverNode.criticalRatio * 100).toFixed(0)}%</span></div>
              <div>Primary Factor: <span className="text-purple-300 font-bold">{hoverNode.primaryFactor}</span></div>
            </motion.div>
          ) : (
            <div className="absolute bottom-3 left-3 text-[7px] font-mono text-gray-500 uppercase">
              💡 Hover/Click columns to audit specific clusters.
            </div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div className="bg-white/[0.01] border border-white/5 p-2.5 rounded-lg flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[7.5px] text-gray-500 uppercase font-black">Filtered Subsystem Driver</span>
            <span className="text-[11px] font-mono font-black text-[#00f0ff] uppercase mt-0.5">{selectedFactor}</span>
          </div>
          <button 
            onClick={() => { triggerHaptic([30]); setSelectedFactor("ALL"); }}
            className="text-[7px] text-gray-400 hover:text-white uppercase font-bold border border-white/10 px-1.5 py-0.5 rounded cursor-pointer"
          >
            Clear Filter
          </button>
        </div>

        <div className="text-right text-[8px] text-gray-500 font-mono leading-relaxed uppercase">
          GDPR ARTICLE 89.2 AUDITING COMPLIANT & EX-POST EXAMINED.<br />  
          LATENCY SPOKE ANOMALIZATION CORRELATED SYSTEMATICALLY.
        </div>
      </div>
    </div>
  );
}
