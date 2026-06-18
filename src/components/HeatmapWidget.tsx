import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export function HeatmapWidget() {
    const svgRef = useRef<SVGSVGElement>(null);
    useEffect(() => {
        if (!svgRef.current) return;
        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();
        
        // Simple heatmap simulation of sovereign nodes
        const data = Array.from({length: 25}, (_, i) => ({x: i%5, y: Math.floor(i/5), value: Math.random()}));
        
        svg.selectAll("rect")
           .data(data)
           .enter()
           .append("rect")
           .attr("x", d => d.x * 24)
           .attr("y", d => d.y * 24)
           .attr("width", 20)
           .attr("height", 20)
           .attr("rx", 2)
           .attr("fill", d => d.value > 0.7 ? "#ef4444" : d.value > 0.3 ? "#3b82f6" : "#1a1f33");
    }, []);
    return <svg ref={svgRef} className="w-full h-full" viewBox="0 0 120 120" />;
}
