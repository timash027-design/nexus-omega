import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Points, PointMaterial, Center, Text3D, MeshDistortMaterial } from "@react-three/drei";
import { motion } from "motion/react";
import * as THREE from "three";

function BrainParticles({ count = 5000 }) {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const phi = Math.acos(-1 + (2 * i) / count);
        const theta = Math.sqrt(count * Math.PI) * phi;
        const radius = 2 + (Math.random() - 0.5) * 0.4;
        
        p[i * 3] = radius * Math.sin(phi) * Math.cos(theta) * 0.85;
        p[i * 3 + 1] = radius * Math.cos(phi) * 1.15;
        p[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = time * 0.4; // Faster rotation
    pointsRef.current.rotation.z = Math.sin(time * 0.5) * 0.2;
    
    // Synaptic discharge effect - more frequent
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
        if (Math.random() > 0.995) { // More frequent sparks
            const pulse = (Math.random() - 0.5) * 0.15;
            positions[i * 3] += pulse;
            positions[i * 3 + 1] += pulse;
            positions[i * 3 + 2] += pulse;
            pointsRef.current.geometry.attributes.position.needsUpdate = true;
        }
    }
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.04}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
}

function HighTechSparks({ count = 50 }) {
    const groupRef = useRef<THREE.Group>(null);
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.01;
            groupRef.current.children.forEach((child: any, i) => {
                child.position.y += Math.sin(state.clock.getElapsedTime() + i) * 0.01;
                child.material.opacity = 0.2 + Math.random() * 0.8;
            });
        }
    });

    return (
        <group ref={groupRef}>
            {Array.from({ length: count }).map((_, i) => (
                <mesh key={i} position={[(Math.random() - 0.5) * 5, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 5]}>
                    <sphereGeometry args={[0.015, 4, 4]} />
                    <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
                </mesh>
            ))}
        </group>
    );
}

function BrainCore() {
    const meshRef = useRef<THREE.Mesh>(null);
    const auraRef = useRef<THREE.Mesh>(null);
    
    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.z = Math.sin(time * 0.5) * 0.1;
            meshRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.05); // 4D Pulse
        }
        if (auraRef.current) {
            auraRef.current.rotation.y = -time * 0.3;
            auraRef.current.scale.setScalar(1.2 + Math.cos(time * 2) * 0.1);
        }
    });

    return (
        <group>
            <mesh ref={meshRef}>
                <sphereGeometry args={[1.5, 64, 64]} />
                <MeshDistortMaterial
                    color="#002233"
                    speed={3}
                    distort={0.5}
                    radius={1}
                    transparent
                    opacity={0.4}
                />
            </mesh>
            <mesh ref={auraRef}>
                <sphereGeometry args={[1.7, 32, 32]} />
                <meshBasicMaterial
                    color="#00f0ff"
                    wireframe
                    transparent
                    opacity={0.1}
                />
            </mesh>
        </group>
    );
}

export default function HolographicBrain({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full h-full min-h-[300px] ${className}`}>
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} className="z-10">
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} color="#00f0ff" intensity={3} />
        <pointLight position={[-10, -10, -10]} color="#ff0080" intensity={2} />
        <spotLight position={[0, 10, 0]} angle={0.15} penumbra={1} intensity={5} color="#00f0ff" />
        
        <Center>
            <Float speed={4} rotationIntensity={1.5} floatIntensity={1.5}>
                <BrainParticles count={10000} />
                <BrainCore />
                <HighTechSparks count={150} />
            </Float>
        </Center>
        
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>

      {/* Decorative UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-between p-4 mix-blend-screen overflow-hidden">
        <div className="flex justify-between items-start">
            <div className="flex flex-col">
                <span className="text-[10px] font-black text-[#00f0ff] tracking-[0.4em] uppercase">Neural_Substrate_V4</span>
                <span className="text-[8px] font-mono text-gray-500 uppercase mt-1">Status: SYNAPTIC_OVERDRIVE</span>
            </div>
            <div className="text-[9px] font-mono text-cyan-500/50">
                0x00FF_COGNITIVE_YIELD
            </div>
        </div>
        
        <div className="flex justify-between items-end border-t border-[#00f0ff]/20 pt-2">
            <div className="flex gap-4">
                <div className="flex flex-col">
                    <span className="text-[7px] text-gray-600 uppercase">Throughput</span>
                    <span className="text-[10px] font-black text-white">128.4 T-OPS/s</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[7px] text-gray-600 uppercase">Entropy</span>
                    <span className="text-[10px] font-black text-white">0.00122</span>
                </div>
            </div>
            
            <motion.div 
                animate={{ opacity: [0.3, 1, 0.3] }} 
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-[8px] font-black text-[#00f0ff] uppercase italic"
            >
                LIVE_COGNITIVE_RECONSTRUCTION
            </motion.div>
        </div>
      </div>
      
      {/* 3D Grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.05)_0%,transparent_70%)] pointer-events-none" />
    </div>
  );
}
