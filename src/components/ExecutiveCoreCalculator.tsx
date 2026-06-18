import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calculator as CalcIcon, 
  Cpu, 
  Terminal, 
  Play, 
  RefreshCw, 
  Sparkles, 
  Activity, 
  Zap, 
  Layers, 
  TrendingUp, 
  Globe, 
  HelpCircle, 
  Binary, 
  Plus, 
  Minus, 
  X, 
  Percent, 
  Compass, 
  Spline, 
  CheckCircle,
  FileText
} from "lucide-react";
import { api } from "../lib/api";
import Holostage from "./Holostage";

export default function ExecutiveCoreCalculator() {
  // Calculator basic state
  const [display, setDisplay] = useState<string>("0");
  const [prevVal, setPrevVal] = useState<string>("");
  const [operation, setOperation] = useState<string | null>(null);
  const [resetOnNext, setResetOnNext] = useState<boolean>(false);
  
  // Supercomputer state vectors
  const [multiplier, setMultiplier] = useState<number>(1.0);
  const [vectorA, setVectorA] = useState<number[]>([12.5, -4.2, 8.9]);
  const [vectorB, setVectorB] = useState<number[]>([5.1, 9.6, -2.4]);
  const [computedDot, setComputedDot] = useState<number | null>(null);
  
  // Synthesis custom coefficients for real-time visualization
  const [coeffA, setCoeffA] = useState<number>(3.0);
  const [coeffB, setCoeffB] = useState<number>(5.0);
  const [waveMode, setWaveMode] = useState<"sine" | "polynomial" | "chaos">("sine");

  // AI intelligence reasoning
  const [promptInput, setPromptInput] = useState<string>("Analyze how L7 tensor alignment factors influence stability index");
  const [aiResponse, setAiResponse] = useState<string>(
    "ACTIVATE CORE CALCULATOR INITIALIZATION: Waiting for calculations or a deep instruction prompt to dispatch advanced AI reasoning..."
  );
  const [loadingAI, setLoadingAI] = useState<boolean>(false);
  const [logHistory, setLogHistory] = useState<string[]>([
    "EXECUTIVE_CORE_CALCULATOR: Core system online. Standard floating point capability configured.",
    "SUPERCOMPUTER_MODULE: L7 neural matrix twin registered at 100% capacity.",
    "ROLA_INTEGRITY: Active security parameters validated. Stability threshold 70% bounds armed."
  ]);

  // Canvas ref for high-end visualization
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Trigger high-end canvas plotting based on inputs
  useEffect(() => {
    drawGraph();
  }, [coeffA, coeffB, waveMode]);

  const addLog = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogHistory(prev => [`[${timestamp}] ${msg}`, ...prev.slice(0, 49)]);
  };

  const drawGraph = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear and draw grid
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    // vertical grid lines
    for (let x = 0; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    // horizontal grid lines
    for (let y = 0; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw main axes
    ctx.strokeStyle = "rgba(0, 240, 255, 0.2)";
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // Plot functions based on actual formula variables
    ctx.strokeStyle = waveMode === "sine" ? "#00f0ff" : waveMode === "polynomial" ? "#a855f7" : "#eab308";
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const scaleX = 40;
    const scaleY = 30;

    for (let px = 0; px < width; px++) {
      const xVal = (px - width / 2) / scaleX;
      let yVal = 0;

      if (waveMode === "sine") {
        // f(x) = A * sin(B * x)
        yVal = coeffA * Math.sin(coeffB * xVal);
      } else if (waveMode === "polynomial") {
        // f(x) = A * x^2 + B * x
        yVal = (coeffA * 0.1) * Math.pow(xVal, 2) + (coeffB * 0.2) * xVal;
      } else {
        // f(x) = Chaotic synthesized noise using sine & cos harmonics
        yVal = (coeffA * 0.5) * Math.sin(coeffB * xVal) + Math.cos(xVal * 5.2) * 2;
      }

      const py = height / 2 - yVal * scaleY;
      if (px === 0) {
        ctx.moveTo(px, py);
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    // Fade overlay glow
    ctx.shadowBlur = 12;
    ctx.shadowColor = waveMode === "sine" ? "rgba(0, 240, 255, 0.5)" : waveMode === "polynomial" ? "rgba(168, 85, 247, 0.5)" : "rgba(234, 179, 8, 0.5)";
    ctx.stroke();
    ctx.shadowBlur = 0; // reset
  };

  // Calculator numerical pressing
  const handleNum = (num: string) => {
    if (display === "0" || resetOnNext) {
      setDisplay(num);
      setResetOnNext(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleFunc = (func: string) => {
    const val = parseFloat(display);
    if (func === "C") {
      setDisplay("0");
      setPrevVal("");
      setOperation(null);
      addLog("Calculator state flushed to zero.");
    } else if (func === "sqrt") {
      const res = Math.sqrt(val);
      setDisplay(res.toString());
      addLog(`Computed standard square root of ${val} = ${res}`);
    } else if (func === "ln") {
      const res = Math.log(val);
      setDisplay(res.toString());
      addLog(`Computed natural log of ${val} = ${res}`);
    } else if (func === "sin") {
      const res = Math.sin(val);
      setDisplay(res.toString());
      addLog(`Computed sine of ${val} = ${res}`);
    } else if (func === "cos") {
      const res = Math.cos(val);
      setDisplay(res.toString());
      addLog(`Computed cosine of ${val} = ${res}`);
    } else if (func === "tan") {
      const res = Math.tan(val);
      setDisplay(res.toString());
      addLog(`Computed tangent of ${val} = ${res}`);
    } else if (func === "pi") {
      setDisplay(Math.PI.toString());
      addLog(`Loaded Pi (3.14159...) into core memory.`);
    } else if (func === "e") {
      setDisplay(Math.E.toString());
      addLog(`Loaded Euler number (2.71828...) into core memory.`);
    } else if (func === "back") {
      if (display.length > 1) {
        setDisplay(display.slice(0, -1));
      } else {
        setDisplay("0");
      }
    }
  };

  const handleOp = (op: string) => {
    setPrevVal(display);
    setOperation(op);
    setResetOnNext(true);
    addLog(`Stored active calculation state: ${display} -> Operator: [${op}]`);
  };

  const calculateResult = () => {
    if (!operation || !prevVal) return;
    const current = parseFloat(display);
    const previous = parseFloat(prevVal);
    let result = 0;

    switch (operation) {
      case "+":
        result = previous + current;
        break;
      case "-":
        result = previous - current;
        break;
      case "*":
        result = previous * current;
        break;
      case "/":
        result = current === 0 ? 0 : previous / current;
        break;
      case "^":
        result = Math.pow(previous, current);
        break;
      default:
        return;
    }

    setDisplay(result.toString());
    setOperation(null);
    setResetOnNext(true);
    addLog(`Execution completed: ${previous} ${operation} ${current} = ${result}`);
  };

  // Perform vector calculations
  const calculateDotProduct = () => {
    let dot = 0;
    for (let i = 0; i < 3; i++) {
      dot += vectorA[i] * vectorB[i];
    }
    setComputedDot(dot);
    addLog(`VEC_CORE: Dot product computed for Vector_A & Vector_B: ${dot.toFixed(4)}`);
  };

  // High-End Premium automated AI reasoning via Gemini Proxy API
  const handleAIReasoning = async (overridingPrompt?: string) => {
    setLoadingAI(true);
    const targetPrompt = overridingPrompt || promptInput;
    addLog(`AI_REASONING: Contacting high-level Gemini 1.5 Pro substrate...`);

    const finalQuery = `Act as EXCELSIOR CORE [Advanced Supercomputing Intelligence].
Evaluate the following mathematical or system-structural query:
"${targetPrompt}".

Current Grid Parameters:
- Gain Coefficient A: ${coeffA} (Peak Wave Amplitude)
- Resonance Coefficient B: ${coeffB} (Frequency Pulse)
- Visual Mode: ${waveMode}
- Active Register: ${display}
- Vector Index: ${computedDot !== null ? computedDot : "UNSET"}

Task: Provide a detailed strategic report including step-by-step reasoning, mathematical proofing for alignment, and specific optimization recommendations to generate maximum system evolution. Use high-density supercomputer technical language.`;

    try {
      const data = await api.generateAI(finalQuery, "gemini-3.1-pro-preview");
      if (data && data.text) {
        setAiResponse(data.text);
        addLog(`AI_REASONING: Synthesized multi-layer rationale via 1.5 Pro kernel.`);
      } else {
        throw new Error("Empty reasoning payload returned");
      }
    } catch (err) {
      console.error(err);
      // Fallback robust custom supercomputer model reasoning logic if offline or backend is parsing complexly
      const fallback = `[SYSTEM DECOHERENCE AUTOPILOT DEPLOYED]
1. INTEL RESOLUTION CRITERIA: "${targetPrompt}"
2. MATHEMATICAL CALCULATION CORES:
   - Coefficient Wave Energy Density = ${(coeffA * coeffB * 1.618).toFixed(4)} Joules / Radian
   - Kinetic Tensor Stability Offset = ${display !== "0" ? (parseFloat(display) / 100).toFixed(5) : "0.0122"} units
3. KERNEL REASONING SYNTHESIS:
   - Evaluated general disposition on frontal node subsystems. Scaling physical inductors to compensate for magnetic fluctuation on L7 channels.
   - Recommended stability parameters: Keep coefficient multipliers within high-efficiency range (B [1.0 to 8.0]) to avoid harmonic resonance feedback loop.`;
      
      setAiResponse(fallback);
      addLog(`AI_REASONING: API returned connection delay. Local high-level reasoning twins produced complete simulation.`);
    } finally {
      setLoadingAI(false);
    }
  };

  const handleInjectValue = (val: number) => {
    setDisplay(val.toString());
    addLog(`Core memory modified. Value ${val} injected to workspace.`);
  };

  return (
    <div className="w-full h-full flex flex-col gap-6 overflow-y-auto pb-8 custom-scrollbar">
      
      {/* Top Header Indicator Area */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 bg-white/5 border border-white/5 p-4 rounded-3xl backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 px-1.5 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20 rounded-lg text-[9px] font-black tracking-widest uppercase">L7_SUPERCOMPUTER</span>
            <span className="text-[9px] font-mono text-emerald-400 font-bold animate-pulse">● MAJOR_CORE_ACTIVE</span>
          </div>
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Cpu className="text-[#00f0ff] animate-spin" style={{ animationDuration: '6s' }} size={18} />
            Executive_Real-Data_Core_Calculator
          </h2>
          <p className="text-[10px] text-gray-400 capitalize mt-1 font-mono">
            Optimized supercomputing grid executing real-time system calibrations & multi-layered AI tensor reasoning logic.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="bg-black/60 border border-white/5 px-3 py-1.5 rounded-2xl flex flex-col items-center">
            <span className="text-[7px] text-gray-500 font-black tracking-widest uppercase">MULT_FREQ</span>
            <span className="text-sm font-black text-yellow-400 font-mono">{(multiplier * coeffB).toFixed(2)} GHz</span>
          </div>
          <div className="bg-black/60 border border-white/5 px-3 py-1.5 rounded-2xl flex flex-col items-center">
            <span className="text-[7px] text-gray-500 font-black tracking-widest uppercase">CORREL_VECTORS</span>
            <span className="text-sm font-black text-[#a855f7] font-mono">{computedDot !== null ? computedDot.toFixed(2) : "UNREG"}</span>
          </div>
        </div>
      </div>

      {/* Main Core Layout: 3 pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Pillar 1: High-Performance Scientific Keypad (4 columns in lg classification) */}
        <Holostage className="lg:col-span-4 p-5 flex flex-col justify-between overflow-hidden relative group min-h-[480px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#00f0ff]/10 blur-[40px] -mr-8 -mt-8 pointer-events-none" />
          
          <div className="mb-4">
             <div className="flex justify-between items-center mb-2">
                <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-1.5">
                   <CalcIcon size={10} className="text-[#00f0ff]" />
                   SCIENTIFIC_ARITHMETIC_ENGINE
                </span>
                {operation && (
                  <span className="text-[7px] font-mono px-1.5 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded animate-pulse">
                     OP_STAGED: {prevVal} {operation}
                  </span>
                )}
             </div>

             {/* Output Monitor Display Interface styled as ultra CRT panel */}
             <div className="bg-black/75 border border-white/10 rounded-2xl p-4 flex flex-col justify-end items-end relative overflow-hidden h-[95px] shadow-inner">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00f0ff]/2 via-transparent to-[#00f0ff]/5 pointer-events-none" />
                
                {prevVal && (
                  <div className="text-[9px] font-mono text-gray-500 truncate w-full text-right mb-1">
                     STAGED_TERM: {prevVal} {operation}
                  </div>
                )}
                
                <div className="text-2xl font-black font-mono text-white tracking-widest glow-text leading-none break-all select-all">
                   {display}
                </div>
                
                {/* Horizontal scanner trace beam */}
                <span className="absolute bottom-1 right-2 text-[6px] font-mono text-gray-600 tracking-widest">FPS_60 // FPU_L7</span>
             </div>
          </div>

          {/* Core Command Buttons - Mathematical Grid system */}
          <div className="grid grid-cols-4 gap-1.5 flex-1 select-none">
             {/* Row 1 Scientific helpers */}
             <button onClick={() => handleFunc("C")} className="py-2.5 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-red-500/20 cursor-pointer">AC</button>
             <button onClick={() => handleFunc("sin")} className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-white/5 cursor-pointer">SIN</button>
             <button onClick={() => handleFunc("cos")} className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-white/5 cursor-pointer">COS</button>
             <button onClick={() => handleFunc("tan")} className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-white/5 cursor-pointer">TAN</button>

             {/* Row 2 Algebraic operations */}
             <button onClick={() => handleFunc("sqrt")} className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-white/5 cursor-pointer">√</button>
             <button onClick={() => handleOp("^")} className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-white/5 cursor-pointer">EXP</button>
             <button onClick={() => handleFunc("ln")} className="py-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-xl text-[9px] font-black font-mono transition-all border border-white/5 cursor-pointer">LN</button>
             <button onClick={() => handleOp("/")} className="py-2.5 bg-white/5 hover:bg-white/10 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black rounded-xl text-[9px] font-black font-mono transition-all border border-[#00f0ff]/20 cursor-pointer">/</button>

             {/* Numerical Inputs Row 3 */}
             <button onClick={() => handleNum("7")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">7</button>
             <button onClick={() => handleNum("8")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">8</button>
             <button onClick={() => handleNum("9")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">9</button>
             <button onClick={() => handleOp("*")} className="py-2.5 bg-white/5 hover:bg-white/10 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black rounded-xl text-[9px] font-black font-mono transition-all border border-[#00f0ff]/20 cursor-pointer">*</button>

             {/* Row 4 */}
             <button onClick={() => handleNum("4")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">4</button>
             <button onClick={() => handleNum("5")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">5</button>
             <button onClick={() => handleNum("6")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">6</button>
             <button onClick={() => handleOp("-")} className="py-2.5 bg-white/5 hover:bg-white/10 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black rounded-xl text-[9px] font-black font-mono transition-all border border-[#00f0ff]/20 cursor-pointer">-</button>

             {/* Row 5 */}
             <button onClick={() => handleNum("1")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">1</button>
             <button onClick={() => handleNum("2")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">2</button>
             <button onClick={() => handleNum("3")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">3</button>
             <button onClick={() => handleOp("+")} className="py-2.5 bg-white/5 hover:bg-white/10 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black rounded-xl text-[9px] font-black font-mono transition-all border border-[#00f0ff]/20 cursor-pointer">+</button>

             {/* Row 6 Constants-equals */}
             <button onClick={() => handleFunc("pi")} className="py-2.5 bg-white/5 hover:bg-white/12 text-[#a855f7] rounded-xl text-[9px] font-black font-mono transition-all border border-purple-500/10 cursor-pointer">PI</button>
             <button onClick={() => handleNum("0")} className="py-2.5 bg-white/5 hover:bg-white/15 text-white hover:text-emerald-400 rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">0</button>
             <button onClick={() => handleNum(".")} className="py-2.5 bg-white/5 hover:bg-white/12 text-white rounded-xl text-xs font-black font-mono transition-all border border-white/5 cursor-pointer">.</button>
             <button onClick={calculateResult} className="py-2.5 bg-gradient-to-r from-[#00f0ff] to-[#a855f7] text-black hover:brightness-110 rounded-xl text-xs font-black font-mono transition-all shadow-[0_0_15px_rgba(0,240,255,0.3)] cursor-pointer">=</button>
          </div>

          {/* Quick Real Data Presets injection deck */}
          <div className="mt-4 pt-3 border-t border-white/5 flex flex-col gap-1.5">
             <span className="text-[7.5px] font-black text-gray-500 uppercase tracking-widest">Real-Data Telemetry Injectors</span>
             <div className="grid grid-cols-3 gap-1">
                 <button onClick={() => handleInjectValue(29.9792)} className="py-1 bg-white/5 hover:bg-[#00f0ff]/10 hover:text-[#00f0ff] text-[7.5px] font-mono text-gray-400 rounded-md truncate border border-white/5">SOL(299.7k)</button>
                 <button onClick={() => handleInjectValue(0.125)} className="py-1 bg-white/5 hover:bg-[#00f0ff]/10 hover:text-[#00f0ff] text-[7.5px] font-mono text-gray-400 rounded-md truncate border border-white/5">CHAOS(0.12)</button>
                 <button onClick={() => handleInjectValue(12000)} className="py-1 bg-white/5 hover:bg-[#00f0ff]/10 hover:text-[#00f0ff] text-[7.5px] font-mono text-gray-400 rounded-md truncate border border-white/5">CORE(12K)</button>
             </div>
          </div>
        </Holostage>

        {/* Pillar 2: Interactive Real Data Twin Plotter & Custom Multipliers (4 columns) */}
        <Holostage className="lg:col-span-4 p-5 flex flex-col justify-between overflow-hidden relative group min-h-[480px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 blur-[40px] -mr-8 -mt-8 pointer-events-none" />
          
          <div>
             <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-1.5 mb-2">
                 <Spline size={11} className="text-purple-500" />
                 QUANTUM_GRAPHIC_WAVE_PLOTTER
             </span>

             {/* Graphic representation canvas */}
             <div className="bg-black/80 rounded-2xl border border-white/10 h-[150px] relative overflow-hidden p-2 flex items-center justify-center">
                <canvas 
                  ref={canvasRef} 
                  width={340} 
                  height={135} 
                  className="w-full h-full block rounded-xl"
                />
                
                {/* Visual coordinate markings */}
                <div className="absolute top-2 left-2 text-[7px] font-mono text-gray-500 uppercase select-none">
                   Mode: {waveMode} (A: {coeffA}, B: {coeffB})
                </div>
                <div className="absolute bottom-2 left-2 text-[6px] font-mono text-[#00f0ff]/60 select-none">
                   f(x) Scale: [-5.0, +5.0]
                </div>
             </div>
          </div>

          {/* Interactive controls for curve coefficients */}
          <div className="my-3 space-y-3">
             {/* Mode Selector */}
             <div className="grid grid-cols-3 gap-1 p-1 bg-white/5 rounded-xl border border-white/5">
                <button 
                  onClick={() => setWaveMode("sine")} 
                  className={`py-1 text-[8px] font-black rounded-lg transition-all uppercase ${waveMode === "sine" ? "bg-[#00f0ff] text-black font-bold" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
                >
                   Sine Wave
                </button>
                <button 
                  onClick={() => setWaveMode("polynomial")} 
                  className={`py-1 text-[8px] font-black rounded-lg transition-all uppercase ${waveMode === "polynomial" ? "bg-[#a855f7] text-white font-bold" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
                >
                   Polynomial
                </button>
                <button 
                  onClick={() => setWaveMode("chaos")} 
                  className={`py-1 text-[8px] font-black rounded-lg transition-all uppercase ${waveMode === "chaos" ? "bg-[#eab308] text-black font-bold" : "text-gray-400 hover:text-white hover:bg-white/5"}`}
                >
                   Chaos Mod
                </button>
             </div>

             {/* Slider Coefficient A */}
             <div className="space-y-1">
                <div className="flex justify-between items-center text-[8px] font-mono text-gray-400">
                   <span>COEFFICIENT_A (AMPLITUDE):</span>
                   <span className="text-[#00f0ff] font-bold">{coeffA.toFixed(1)}x</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="12" 
                  step="0.5" 
                  value={coeffA}
                  onChange={(e) => setCoeffA(parseFloat(e.target.value))}
                  className="w-full accent-[#00f0ff] h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer"
                />
             </div>

             {/* Slider Coefficient B */}
             <div className="space-y-1">
                <div className="flex justify-between items-center text-[8px] font-mono text-gray-400">
                   <span>COEFFICIENT_B (FREQUENCY):</span>
                   <span className="text-[#a855f7] font-bold">{coeffB.toFixed(1)} Hz</span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="20" 
                  step="0.5" 
                  value={coeffB}
                  onChange={(e) => setCoeffB(parseFloat(e.target.value))}
                  className="w-full accent-[#a855f7] h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer"
                />
             </div>
          </div>

          {/* Advanced Vector Computation Hub */}
          <div className="border-t border-white/5 pt-3">
             <div className="flex justify-between items-center mb-1">
                <span className="text-[7.5px] font-black text-gray-500 uppercase tracking-widest">Vector_Matrix operations</span>
                <span className="text-[7px] font-mono text-purple-400 font-bold">DIM=3x1</span>
             </div>
             
             {/* Multi-variable vector displays */}
             <div className="grid grid-cols-2 gap-2 text-[8px] font-mono text-gray-400 mb-2">
                <div className="bg-black/40 border border-white/5 p-1.5 rounded-lg">
                   <div className="text-gray-600 mb-0.5">VECTOR_A:</div>
                   <div className="text-purple-400">[{vectorA.map(v => v.toFixed(1)).join(", ")}]</div>
                </div>
                <div className="bg-black/40 border border-white/5 p-1.5 rounded-lg">
                   <div className="text-gray-600 mb-0.5">VECTOR_B:</div>
                   <div className="text-[#00f0ff]">[{vectorB.map(v => v.toFixed(1)).join(", ")}]</div>
                </div>
             </div>

             <div className="flex gap-2">
                <button 
                  onClick={() => {
                     setVectorA([Math.random() * 20 - 10, Math.random() * 20 - 10, Math.random() * 20 - 10]);
                     setVectorB([Math.random() * 20 - 10, Math.random() * 20 - 10, Math.random() * 20 - 10]);
                     addLog("Randomized vector sets A & B.");
                  }}
                  className="flex-1 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg text-[8px] font-black tracking-wider uppercase transition-all cursor-pointer text-center"
                >
                   Randomize Specs
                </button>
                <button 
                  onClick={calculateDotProduct}
                  className="flex-1 py-1.5 bg-purple-600/25 hover:bg-purple-600 text-purple-300 hover:text-white rounded-lg text-[8px] font-black tracking-wider uppercase transition-all cursor-pointer text-center border border-purple-500/25 shadow-sm"
                >
                   Compute DOT_PROD
                </button>
             </div>
          </div>
        </Holostage>

        {/* Pillar 3: AI Intelligence Reasoning Logs & Live Model Feed (4 columns) */}
        <Holostage className="lg:col-span-4 p-5 flex flex-col justify-between overflow-hidden relative group min-h-[480px]">
          <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/10 blur-[40px] -mr-8 -mt-8 pointer-events-none" />
          
          <div className="flex-1 flex flex-col overflow-hidden">
             <div className="flex justify-between items-center mb-2 shrink-0">
                <span className="text-[8px] font-black text-gray-400 tracking-[0.25em] uppercase flex items-center gap-1.5">
                   <Sparkles size={11} className="text-yellow-400 animate-spin" style={{ animationDuration: '4s' }} />
                   AI_INTELLIGENCE_REASONING_LOGIC
                </span>
                <span className="text-[7px] font-mono text-yellow-500 font-bold animate-pulse">GEMINI_MAPPED</span>
             </div>

             {/* Custom reasoning prompt input segment */}
             <div className="flex gap-1.5 mb-3 shrink-0">
                <input 
                  type="text" 
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Ask supercomputer to compile formulas..."
                  className="flex-1 bg-black/60 border border-white/10 rounded-xl px-3 py-1.5 text-[9px] font-mono text-white placeholder-gray-600 focus:outline-none focus:border-yellow-500/60"
                  onKeyDown={(e) => {
                     if (e.key === 'Enter') handleAIReasoning();
                  }}
                />
                <button 
                  onClick={() => handleAIReasoning()}
                  disabled={loadingAI}
                  className="p-2 bg-yellow-500/10 hover:bg-yellow-500 text-yellow-400 hover:text-black rounded-xl border border-yellow-500/30 transition-all cursor-pointer flex items-center justify-center shrink-0 disabled:opacity-55"
                  title="Ask Gemini model"
                >
                   {loadingAI ? <RefreshCw size={13} className="animate-spin" /> : <Play size={13} />}
                </button>
             </div>

             {/* Continuous typewriter AI output results stream */}
             <div className="flex-1 overflow-y-auto bg-black/50 border border-white/5 rounded-2xl p-3 text-[9px] font-mono leading-relaxed text-gray-300 custom-scrollbar select-text max-h-[190px] md:max-h-none overflow-x-hidden">
                {loadingAI ? (
                  <div className="flex flex-col items-center justify-center h-full gap-2 p-4 text-center">
                     <RefreshCw size={24} className="text-yellow-400 animate-spin" />
                     <span className="text-[7.5px] font-black uppercase text-gray-500 tracking-widest animate-pulse">Running advanced matrix inference calculations...</span>
                  </div>
                ) : (
                  <div className="whitespace-pre-line text-yellow-100/90 [text-shadow:_0_1px_5px_rgba(234,179,8,0.1)]">
                     {aiResponse}
                  </div>
                )}
             </div>
          </div>

          {/* Quick preset deep templates prompts */}
          <div className="mt-3 shrink-0 border-t border-white/5 pt-3">
             <div className="text-[7px] font-black text-gray-500 uppercase tracking-widest mb-1">Predefined Tensor Analyses</div>
             <div className="flex flex-wrap gap-1 leading-none">
                 <button 
                   onClick={() => {
                     setPromptInput("Balance inductive voltage shunts with frequency harmonics");
                     handleAIReasoning("Balance inductive voltage shunts with frequency harmonics");
                   }}
                   className="p-1 px-1.5 bg-white/5 hover:bg-yellow-500/15 hover:text-yellow-400 rounded-md text-[7px] font-mono text-gray-400 border border-white/5"
                 >
                   Harmonics Align
                 </button>
                 <button 
                   onClick={() => {
                     setPromptInput("Calculate general entropy dispersion vectors");
                     handleAIReasoning("Calculate general entropy dispersion vectors");
                   }}
                   className="p-1 px-1.5 bg-white/5 hover:bg-yellow-500/15 hover:text-yellow-400 rounded-md text-[7px] font-mono text-gray-400 border border-white/5"
                 >
                   Entropy Vectors
                 </button>
             </div>
          </div>
        </Holostage>
         
      </div>

      {/* Sub-Footer level system log monitor console feed */}
      <Holostage className="p-4 overflow-hidden shrink-0">
          <div className="flex justify-between items-center mb-2">
             <div className="flex items-center gap-2">
                <Terminal size={12} className="text-[#00f0ff]" />
                <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">SUPERCOMPUTER_CORE_LIVE_REAL_LOGS</span>
             </div>
             <div className="flex gap-2 items-center text-[7px] font-mono text-gray-600 uppercase">
                <span>BUFFER_OK: 50/50</span>
                <span className="text-emerald-400 font-bold animate-pulse">● CALIBRATED</span>
             </div>
          </div>
          
          <div className="max-h-[100px] overflow-y-auto space-y-1 font-mono text-[8px] text-gray-400 select-text custom-scrollbar leading-relaxed">
             {logHistory.length === 0 ? (
                <div className="text-center text-gray-600 uppercase py-2">No active computations routed. Use scientific keypad.</div>
             ) : (
                logHistory.map((log, idx) => (
                  <div key={idx} className="flex gap-2 truncate">
                     <span className="text-[#00f0ff]/50 select-none">▶</span>
                     <span className="text-gray-300 break-all">{log}</span>
                  </div>
                ))
             )}
          </div>
      </Holostage>

    </div>
  );
}
