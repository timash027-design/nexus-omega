import { useRef, useMemo, Component, ReactNode, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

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
    console.warn("Core3D WebGL render crash caught:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.03)_0%,transparent_80%)]" />
        </div>
      );
    }
    return this.props.children;
  }
}

function Particles({ count = 2000, speed = 1 }) {
  const ref = useRef<any>(null);
  const stride = 3;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * stride);
    for (let i = 0; i < count; i++) {
        pos[i * stride] = (Math.random() - 0.5) * 15;
        pos[i * stride + 1] = (Math.random() - 0.5) * 15;
        pos[i * stride + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
        ref.current.rotation.x -= (delta * speed) / 10;
        ref.current.rotation.y -= (delta * speed) / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00f0ff"
          size={0.02 * speed}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function Grid() {
    return (
        <gridHelper 
            args={[30, 30, "#00f0ff05", "#050505"]} 
            position={[0, -3, 0]} 
            rotation={[Math.PI / 8, 0, 0]}
        />
    );
}

function HyperCore({ stability = 1 }) {
    const mesh = useRef<THREE.Mesh>(null);
    const innerMesh = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (mesh.current) {
            mesh.current.rotation.y += delta * (1 / stability);
            mesh.current.rotation.z += (delta / 2) * (1 / stability);
            mesh.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
        }
        if (innerMesh.current) {
            innerMesh.current.rotation.y -= delta * 2;
            innerMesh.current.rotation.x += delta;
        }
    });

    return (
        <Float speed={5 * (1/stability)} rotationIntensity={2} floatIntensity={2}>
            <mesh ref={mesh}>
                <octahedronGeometry args={[1.5, 2]} />
                <meshStandardMaterial 
                    color="#00f0ff" 
                    wireframe 
                    emissive="#00f0ff" 
                    emissiveIntensity={3 * (1/stability)} 
                    transparent 
                    opacity={0.4} 
                />
            </mesh>
            <mesh ref={innerMesh}>
                <torusKnotGeometry args={[0.5, 0.1, 100, 16]} />
                <meshStandardMaterial 
                    color="#F27D26" 
                    emissive="#F27D26" 
                    emissiveIntensity={2}
                />
            </mesh>
            <mesh scale={1.8}>
                <sphereGeometry args={[2, 32, 32]} />
                <meshStandardMaterial 
                    color="#00f0ff" 
                    wireframe 
                    transparent 
                    opacity={0.05} 
                />
            </mesh>
        </Float>
    );
}

interface Core3DProps {
  telemetry?: any;
}

export default function Core3D({ telemetry }: Core3DProps) {
  const stability = telemetry?.telemetry?.stability || 1;
  const speed = telemetry?.telemetry?.engine_acceleration ? Math.max(1, telemetry.telemetry.engine_acceleration / 1000) : 1;
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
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
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.03)_0%,transparent_80%)]" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
      <ErrorBoundary>
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 2]}>
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 5, 20]} />
          <ambientLight intensity={0.1} />
          <pointLight position={[10, 10, 10]} intensity={5} color="#00f0ff" />
          <pointLight position={[-10, -10, -10]} intensity={2} color="#F27D26" />
          <Particles count={3000} speed={speed} />
          <Grid />
          <HyperCore stability={stability} />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
}
