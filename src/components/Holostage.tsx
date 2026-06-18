import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";
import { Maximize2, Minimize2, Move, X } from "lucide-react";
import { useWindowManager } from "../contexts/WindowManagerContext";

type MonitorMode = "NORMAL" | "FULL" | "FLOATING";

interface HolostageProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  maxTilt?: number;
  perspective?: number;
  glowColor?: string;
  allowModes?: boolean;
}

export default function Holostage({
  children,
  className = "",
  id,
  maxTilt = 8,
  perspective = 1200,
  glowColor = "rgba(0, 240, 255, 0.12)",
  allowModes = true,
}: HolostageProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [mode, setMode] = useState<MonitorMode>("NORMAL");
  const { getWindow, updatePosition, bringToFront, fullscreenId, requestFullscreen, exitFullscreen, viewportScale } = useWindowManager();
  const windowData = id ? getWindow(id) : undefined;
  
  const isFullscreen = id === fullscreenId;

  // Track position for persistence
  const [position, setPosition] = useState({ x: windowData?.x || 0, y: windowData?.y || 0 });

  useEffect(() => {
     if (windowData) setPosition({ x: windowData.x, y: windowData.y });
  }, [windowData]);

  // Handle mode change based on fullscreen state
  useEffect(() => {
    if (isFullscreen) {
        setMode("FULL");
    } else if (mode === "FULL") {
        setMode("NORMAL");
    }
  }, [isFullscreen]);

  // Mouse hover coordinate tracking (normalized from 0 to 1)
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateXSpring = useSpring(useTransform(y, [0, 1], [maxTilt, -maxTilt]), { damping: 25, stiffness: 250, mass: 0.5 });
  const rotateYSpring = useSpring(useTransform(x, [0, 1], [-maxTilt, maxTilt]), { damping: 25, stiffness: 250, mass: 0.5 });

  // Dynamic perspective origin based on mouse
  const perspectiveOriginX = useSpring(useTransform(x, [0, 1], ["30%", "70%"]), { damping: 25, stiffness: 250 });
  const perspectiveOriginY = useSpring(useTransform(y, [0, 1], ["30%", "70%"]), { damping: 25, stiffness: 250 });

  // Tracer flare light coordinates
  const glowX = useMotionValue(-200);
  const glowY = useMotionValue(-200);
  const glowOpacity = useSpring(0, { damping: 20, stiffness: 200 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    x.set(mouseX / width);
    y.set(mouseY / height);

    glowX.set(mouseX);
    glowY.set(mouseY);

    cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
    cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    glowOpacity.set(1);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0.5);
    y.set(0.5);
    glowOpacity.set(0);
  };

  const toggleFull = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (id) {
        if (isFullscreen) {
            exitFullscreen();
        } else {
            requestFullscreen(id);
        }
    }
  };

  const toggleFloating = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMode(mode === "FLOATING" ? "NORMAL" : "FLOATING");
  };

  // 3D Border styles
  const border3DStyle = "absolute inset-0 rounded-3xl border-2 border-white/5 pointer-events-none";

  const renderContent = () => (
    <div style={{ transformStyle: "preserve-3d" }} className="w-full h-full relative z-20">
      {allowModes && (
        <div 
          className="absolute top-2 right-2 flex gap-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ transform: "translateZ(50px)" }}
        >
          <button 
            onClick={toggleFloating}
            className={`p-1.5 rounded-lg border border-white/10 ${mode === "FLOATING" ? "bg-[#00f0ff] text-black" : "bg-black/60 text-white/60 hover:text-white"}`}
            title="Floating Mode"
          >
            <Move size={12} />
          </button>
          <button 
            onClick={toggleFull}
            className={`p-1.5 rounded-lg border border-white/10 ${mode === "FULL" ? "bg-[#00f0ff] text-black" : "bg-black/60 text-white/60 hover:text-white"}`}
            title="Full Screen Mode"
          >
            {mode === "FULL" ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
          </button>
        </div>
      )}
      {children}
    </div>
  );

  return (
    <>
      <motion.div
        ref={cardRef}
        id={id}
        layout
        drag={mode === "FLOATING"}
        dragMomentum={false}
        onDragEnd={(_e, info) => {
          if (id) {
            updatePosition(id, position.x + info.offset.x, position.y + info.offset.y);
            setPosition(prev => ({ x: prev.x + info.offset.x, y: prev.y + info.offset.y }));
          }
        }}
        onMouseDown={() => id && bringToFront(id)}
        className={`relative rounded-3xl bg-black/40 border border-white/5 shadow-2xl backdrop-blur-xl transition-all duration-300 group holostage-glass ${className} ${
          isFullscreen ? "fixed inset-0 z-[9999] !m-0 overflow-auto" : 
          mode === "FLOATING" ? "absolute w-[400px] h-[300px] shadow-[0_0_50px_rgba(0,240,255,0.4)] cursor-move" : 
          ""
        }`}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transformStyle: "preserve-3d",
          perspective: `${perspective}px`,
          perspectiveOrigin: useTransform(
            [perspectiveOriginX, perspectiveOriginY],
            ([ox, oy]) => `${ox} ${oy}`
          ),
          rotateX: mode === "NORMAL" ? rotateXSpring : 0,
          rotateY: mode === "NORMAL" ? rotateYSpring : 0,
          scale: isFullscreen ? viewportScale : (mode === "FLOATING" ? 1.05 : 1),
          x: mode === "FLOATING" ? position.x : 0,
          y: mode === "FLOATING" ? position.y : 0,
          zIndex: windowData?.zIndex || 100,
          width: isFullscreen ? '1920px' : 'auto',
          height: isFullscreen ? '1080px' : 'auto',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {/* Extreme 3D Depth Border - Multiple layers */}
        <div className={border3DStyle} style={{ transform: "translateZ(4px)", borderColor: "rgba(255,255,255,0.05)" }} />
        <div className={border3DStyle} style={{ transform: "translateZ(12px)", borderColor: "rgba(0,240,255,0.1)" }} />
        <div className={border3DStyle} style={{ transform: "translateZ(20px)", borderColor: "rgba(255,255,255,0.03)" }} />
        
        {/* Spark Effects (Decorative borders) */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{ transform: "translateZ(15px)" }}
        >
          <div className="absolute top-0 left-1/4 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/40 to-transparent animate-pulse" />
          <div className="absolute bottom-0 left-1/3 w-1/3 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/40 to-transparent animate-pulse" />
          <div className="absolute left-0 top-1/4 w-[1px] h-1/2 bg-gradient-to-b from-transparent via-[#00f0ff]/40 to-transparent animate-pulse" />
          <div className="absolute right-0 top-1/3 w-[1px] h-1/3 bg-gradient-to-b from-transparent via-[#00f0ff]/40 to-transparent animate-pulse" />
        </div>

        {/* 3D Corner Sparks */}
        <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#00f0ff]/40 pointer-events-none" style={{ transform: "translateZ(25px)" }} />
        <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#00f0ff]/40 pointer-events-none" style={{ transform: "translateZ(25px)" }} />
        <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#00f0ff]/40 pointer-events-none" style={{ transform: "translateZ(25px)" }} />
        <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#00f0ff]/40 pointer-events-none" style={{ transform: "translateZ(25px)" }} />

        {/* Ambient glowing sweep cursor-following spotlight */}
        <motion.div
          className="absolute inset-0 pointer-events-none mix-blend-screen z-10"
          style={{
            background: useTransform(
              [glowX, glowY, glowOpacity],
              ([gx, gy, go]) =>
                `radial-gradient(350px circle at ${gx}px ${gy}px, ${glowColor} 0%, rgba(168, 85, 247, 0.04) 50%, transparent 100%)`
            ),
            opacity: glowOpacity,
          }}
        />

        {/* Render children in elevated perspective container */}
        {renderContent()}
      </motion.div>
      
      {/* Dimmer for Full Screen mode */}
      <AnimatePresence>
        {mode === "FULL" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-lg z-[190]"
            onClick={exitFullscreen}
          />
        )}
      </AnimatePresence>
    </>
  );
}
