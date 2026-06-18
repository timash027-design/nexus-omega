import React, { useRef, useMemo, Component, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Points, PointMaterial, Sphere, Torus, Stars } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette, Glitch } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn("QuantumSingularity caught high-level rendering exception (probably WebGL or React 19 R3F mismatch):", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center pointer-events-none">
          {/* Animated Ambient Cyber Grid Fallback of modern elegance */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_30%,transparent_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.06)_0%,transparent_75%)] animate-pulse" />
        </div>
      );
    }

    return this.props.children;
  }
}

const ParticleField = ({ count = 5000 }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        p[i * 3] = (Math.random() - 0.5) * 15;
        p[i * 3 + 1] = (Math.random() - 0.5) * 15;
        p[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return p;
  }, [count]);

  const ref = useRef<THREE.Points>(null!);

  useFrame((state) => {
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.03;
    ref.current.rotation.x = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00f0ff"
        size={0.01}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
};

const HyperStructure = () => {
    const groupRef = useRef<THREE.Group>(null!);
    const coreRef = useRef<THREE.Mesh>(null!);
    
    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        groupRef.current.rotation.z = time * 0.1;
        coreRef.current.rotation.y = time * 2;
        coreRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
    });

    return (
        <group ref={groupRef}>
            {/* Singularity Core */}
            <Sphere ref={coreRef} args={[0.8, 64, 64]}>
                <MeshDistortMaterial
                    color="#00f0ff"
                    speed={8}
                    distort={0.6}
                    radius={0.8}
                    emissive="#00f0ff"
                    emissiveIntensity={4}
                    transparent
                    opacity={0.7}
                />
            </Sphere>
            
            {/* Event Horizon Rings */}
            {[1, 1.5, 2.2].map((radius, i) => (
                <Float key={i} speed={2} rotationIntensity={3} floatIntensity={1}>
                    <Torus args={[radius, 0.01, 16, 100]} rotation={[Math.PI / (i + 1), i, 0]}>
                        <meshStandardMaterial 
                            color="#00f0ff" 
                            emissive="#00f0ff" 
                            emissiveIntensity={10} 
                            transparent 
                            opacity={0.4} 
                        />
                    </Torus>
                </Float>
            ))}

            {/* Kinetic Energy Streaks */}
            <Stars radius={50} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        </group>
    );
};

export const QuantumSingularity: React.FC<{ telemetry?: any }> = ({ telemetry }) => {
  const stability = telemetry?.telemetry?.stability || 1;
  const speed = telemetry?.telemetry?.engine_acceleration ? Math.max(1, telemetry.telemetry.engine_acceleration / 5000) : 1;
  const [webglSupported, setWebglSupported] = React.useState(true);

  React.useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const supported = !!(window.WebGLRenderingContext && (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
      setWebglSupported(supported);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return (
      <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_30%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.06)_0%,transparent_75%)] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-0 bg-black">
      <ErrorBoundary>
        <Canvas 
            camera={{ position: [0, 0, 7], fov: 60 }}
            dpr={[1, 2]} 
            gl={{ antialias: false, powerPreference: "high-performance" }}
        >
            <color attach="background" args={['#000']} />
            <ambientLight intensity={0.2} />
            <pointLight position={[10, 10, 10]} intensity={2 * speed} color="#00f0ff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#F27D26" />
            
            <HyperStructure />
            <ParticleField count={Math.min(10000, 5000 * speed)} />
            
            <EffectComposer>
                <Bloom 
                    luminanceThreshold={0.1} 
                    mipmapBlur 
                    intensity={1.5 + (1 - stability)} 
                    radius={0.5} 
                />
                <ChromaticAberration 
                    blendFunction={BlendFunction.NORMAL} 
                    offset={new THREE.Vector2(0.001 * speed, 0.001 * speed)} 
                />
                <Noise opacity={0.03} />
                <Vignette eskil={false} offset={0.1} darkness={1.1} />
                <Glitch
                    delay={new THREE.Vector2(2, 5)}
                    duration={new THREE.Vector2(0.3, 0.8)}
                    strength={new THREE.Vector2(0.2 * (1 - stability), 0.5 * (1 - stability))}
                    active={stability < 0.9}
                    ratio={0.85}
                />
            </EffectComposer>
            
            <fog attach="fog" args={['#000', 5, 25]} />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
};
