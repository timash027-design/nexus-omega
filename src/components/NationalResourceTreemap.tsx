import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface TreemapProps {
  data: any;
}

export const NationalResourceTreemap: React.FC<TreemapProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data) return;

    const width = 800;
    const height = 500;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const root = d3.hierarchy(data)
      .sum(d => d.value)
      .sort((a, b) => (b.value || 0) - (a.value || 0));

    d3.treemap<any>()
      .size([width, height])
      .padding(2)(root);

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const nodes = svg.selectAll('g')
      .data(root.leaves())
      .enter()
      .append('g')
      .attr('transform', (d: any) => `translate(${d.x0},${d.y0})`);

    nodes.append('rect')
      .attr('width', (d: any) => d.x1 - d.x0)
      .attr('height', (d: any) => d.y1 - d.y0)
      .attr('fill', (d: any) => color(d.parent?.data.name || ""))
      .attr('stroke', '#000');

    nodes.append('text')
      .text(d => d.data.name)
      .attr('x', 5)
      .attr('y', 15)
      .attr('font-size', '10px')
      .attr('fill', 'white');

  }, [data]);

  return <svg ref={svgRef} width="100%" height="500" viewBox="0 0 800 500" />;
};
