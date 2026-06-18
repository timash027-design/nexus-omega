import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

interface MeshLoadChartProps {
  data: number[]; // Array of load_pct values
}

export default function MeshLoadChart({ data }: MeshLoadChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || data.length < 2) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 300;
    const height = 150;
    const margin = { top: 10, right: 10, bottom: 20, left: 30 };

    const x = d3.scaleLinear()
      .domain([0, data.length - 1])
      .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
      .domain([0, 1]) // load_pct 0 to 1
      .range([height - margin.bottom, margin.top]);

    const line = d3.line<number>()
      .x((_, i) => x(i))
      .y(d => y(d))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#00f0ff")
      .attr("stroke-width", 2)
      .attr("d", line);

    // Axis
    svg.append("g")
      .attr("transform", `translate(0, ${height - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(5))
      .attr("color", "#4b5563");

    svg.append("g")
      .attr("transform", `translate(${margin.left}, 0)`)
      .call(d3.axisLeft(y).ticks(5))
      .attr("color", "#4b5563");

  }, [data]);

  return <svg ref={svgRef} width="300" height="150" viewBox="0 0 300 150" className="w-full h-auto" />;
}
