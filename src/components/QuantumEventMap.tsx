import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import * as d3 from 'd3';
import { QuantumTimeline } from './QuantumTimeline';
import { AnomalyContextCard } from './AnomalyContextCard';

function Particles({ count = 5000, anomalies = [] }: { count?: number; anomalies?: any[] }) {
  const points = useRef<THREE.Points>(null!);
  
  // Base particles (the background quantum foam)
  const baseParticles = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, [count]);

  // Anomaly points (active events)
  const anomalyParticles = useMemo(() => {
    const pos = new Float32Array(anomalies.length * 3);
    anomalies.forEach((a, i) => {
      // Deterministic positions based on ID or hash
      const seed = a.id || i;
      const x = (Math.sin(seed * 43758.5453) * 0.5) * 8;
      const y = (Math.cos(seed * 12345.6789) * 0.5) * 8;
      const z = (Math.sin(seed * 98765.4321) * 0.5) * 8;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    });
    return pos;
  }, [anomalies]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    points.current.rotation.y = time * 0.05;
    points.current.rotation.x = time * 0.02;
  });

  return (
    <group>
      {/* Background Starfield */}
      <Points positions={baseParticles} stride={3} ref={points}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.3}
        />
      </Points>

      {/* Anomalies (pulsing red/cyan points) */}
      {anomalies.length > 0 && (
        <Points positions={anomalyParticles} stride={3}>
           <PointMaterial
            transparent
            color="#ff0044"
            size={0.08}
            sizeAttenuation={true}
            depthWrite={false}
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </Points>
      )}
    </group>
  );
}

export default function QuantumEventMap({ anomalies = [], instabilityData = [] }: { anomalies?: any[], instabilityData?: number[] }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedAnomaly, setSelectedAnomaly] = useState<any | null>(null);

  useEffect(() => {
      if (!svgRef.current || instabilityData.length < 2) return;
      const svg = d3.select(svgRef.current);
      svg.selectAll("*").remove();

      const width = 800; // Screen size approx
      const height = 400;

      const x = d3.scaleLinear().domain([0, instabilityData.length - 1]).range([0, width]);
      const y = d3.scaleLinear().domain([0, d3.max(instabilityData) || 1]).range([height, 0]);

      const line = d3.line<number>().x((_, i) => x(i)).y(d => y(d)).curve(d3.curveBasis);

      svg.append("path")
          .datum(instabilityData)
          .attr("fill", "none")
          .attr("stroke", "rgba(239, 68, 68, 0.5)")
          .attr("stroke-width", 3)
          .attr("stroke-dasharray", "5,5")
          .attr("d", line);
  }, [instabilityData]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas 
        dpr={[1, 2]} 
        gl={{ antialias: true, toneMapping: THREE.ReinhardToneMapping }}
        camera={{ position: [0, 0, 5], fov: 60 }}
      >
        <Particles anomalies={anomalies} />
        <EffectComposer>
          <Bloom luminanceThreshold={0.2} mipmapBlur luminanceSmoothing={0.9} intensity={1.5} />
        </EffectComposer>
        <ambientLight intensity={0.5} />
      </Canvas>
      <svg ref={svgRef} className="absolute inset-0 w-full h-full z-10" viewBox="0 0 800 400" />
      
      {selectedAnomaly && (
        <AnomalyContextCard 
          anomaly={selectedAnomaly} 
          onClose={() => setSelectedAnomaly(null)} 
        />
      )}
      
      <QuantumTimeline 
        anomalies={anomalies} 
        onSelect={(anomaly) => setSelectedAnomaly(anomaly)} 
      />
    </div>
  );
}
