import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { db, auth } from "./firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

// --- Types ---
export interface SimulatedStream {
  id: string;
  name: string;
  latency: number;       // ms
  throughput: number;    // req/sec
  errorRate: number;     // % (0 to 1)
  cpu: number;           // % (0 to 1)
  status: "NOMINAL" | "WARN" | "CRITICAL";
}

export interface TelemetryData {
  timestamp: number;
  streams: SimulatedStream[];
  aggregated: {
    latency: number;
    throughput: number;
    errorRate: number;
    cpu: number;
    stability: number;
  };
}

export interface StabilityPrediction {
  timestamp?: string;
  time?: string;
  stability: number;
  cpu: number;
  throughput: number;
}

// --- Predictive Stability Engine (LSTM Simulation) ---
export class PredictiveStabilityEngine {
  // LSTM Weights (simulated for Forget, Input, Candidate, Output gates)
  // Input dimension is 3 (stability, cpu, latency) and hidden layer size is 1
  private Wf = [0.12, -0.25, 0.08];
  private Wi = [0.35, 0.15, -0.12];
  private Wc = [-0.18, 0.42, 0.22];
  private Wo = [0.28, -0.11, 0.36];

  private bf = 0.05;
  private bi = -0.02;
  private bc = 0.12;
  private bo = 0.08;

  private sigmoid(x: number): number {
    return 1 / (1 + Math.exp(-x));
  }

  private tanh(x: number): number {
    return Math.tanh(x);
  }

  // Pre-warms the weight layers to optimize calculations
  public prewarm(): void {
    console.log("[LSTM ENG] Optimizing weight matrices...");
  }

  // Runs LSTM step: input is x = [stability, cpu, latency], returns [next_h, next_c]
  private step(x: [number, number, number], prevH: number, prevC: number): [number, number] {
    // scale inputs between 0 and 1
    const scaledX: [number, number, number] = [
      x[0] / 100,
      x[1] / 100,
      x[2] / 500
    ];

    // Compute Gates
    const f_g = this.sigmoid(
      this.Wf[0] * scaledX[0] + this.Wf[1] * scaledX[1] + this.Wf[2] * scaledX[2] + prevH * 0.1 + this.bf
    );
    const i_g = this.sigmoid(
      this.Wi[0] * scaledX[0] + this.Wi[1] * scaledX[1] + this.Wi[2] * scaledX[2] + prevH * 0.1 + this.bi
    );
    const c_tilde = this.tanh(
      this.Wc[0] * scaledX[0] + this.Wc[1] * scaledX[1] + this.Wc[2] * scaledX[2] + prevH * 0.1 + this.bc
    );

    const c = f_g * prevC + i_g * c_tilde;

    const o_g = this.sigmoid(
      this.Wo[0] * scaledX[0] + this.Wo[1] * scaledX[1] + this.Wo[2] * scaledX[2] + prevH * 0.1 + this.bo
    );
    const h = o_g * this.tanh(c);

    return [h, c];
  }

  // Forecast next 60 minutes based on historical state inputs
  public forecast60Min(historicalStates: StabilityPrediction[]): StabilityPrediction[] {
    const predictions: StabilityPrediction[] = [];
    const now = new Date();

    // Setup initial LSTM states from recent histories
    let prevH = 0.95;
    let prevC = 0.90;

    // Bootstrapped inputs if history is empty
    const states = historicalStates.length > 0 ? historicalStates : this.bootstrapHistory();
    const lastState = states[states.length - 1];

    let currentStability = lastState.stability;
    let currentCpu = lastState.cpu;
    let currentThroughput = lastState.throughput;

    for (let i = 1; i <= 60; i++) {
      // Inputs for step
      const x: [number, number, number] = [currentStability, currentCpu, currentThroughput * 100];
      const [nextH, nextC] = this.step(x, prevH, prevC);

      prevH = nextH;
      prevC = nextC;

      // Project next state variables with LSTM-driven delta adjustments
      const pctStabilityDelta = (nextH * 0.5 - 0.2) * (1 + Math.sin(i * 0.15) * 0.2);
      currentStability = Math.min(100, Math.max(70, currentStability + pctStabilityDelta));
      
      const pctCpuDelta = (0.5 - nextH * 0.4) * Math.sin(i * 0.2);
      currentCpu = Math.min(100, Math.max(10, currentCpu + pctCpuDelta));

      const pctThroughputDelta = (nextH * 0.1) * Math.cos(i * 0.1);
      currentThroughput = Math.max(0.1, currentThroughput + pctThroughputDelta);

      const predictionTime = new Date(now.getTime() + i * 60 * 1000);
      predictions.push({
        time: predictionTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        stability: parseFloat(currentStability.toFixed(2)),
        cpu: parseFloat(currentCpu.toFixed(1)),
        throughput: parseFloat(currentThroughput.toFixed(3))
      });
    }

    return predictions;
  }

  private bootstrapHistory(): StabilityPrediction[] {
    const list: StabilityPrediction[] = [];
    const now = new Date();
    for (let i = 9; i >= 0; i--) {
      list.push({
        time: new Date(now.getTime() - i * 60 * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        stability: 99.8 - i * 0.1,
        cpu: 45 + i * 2,
        throughput: 1.25 + i * 0.01
      });
    }
    return list;
  }
}

// --- Context Definitions ---
interface TelemetryContextType {
  telemetry: TelemetryData | null;
  history60: StabilityPrediction[];
  predictions: StabilityPrediction[];
  isPredicting: boolean;
  prewarmStatus: string;
  triggerPrewarm: () => void;
  optimizationInterval: number;
  isThrottled: boolean;
}

const TelemetryContext = createContext<TelemetryContextType | undefined>(undefined);

// --- Provider Component ---
export const TelemetryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [telemetry, setTelemetry] = useState<TelemetryData | null>(null);
  const [history60, setHistory60] = useState<StabilityPrediction[]>([]);
  const [predictions, setPredictions] = useState<StabilityPrediction[]>([]);
  const [isPredicting, setIsPredicting] = useState(false);
  const [prewarmStatus, setPrewarmStatus] = useState("STANDBY");
  const [optimizationInterval, setOptimizationInterval] = useState(2000);
  const [isThrottled, setIsThrottled] = useState(false);
  const engineRef = useRef(new PredictiveStabilityEngine());

  // Dynamic poll loop setup
  const tickCountRef = useRef(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const tick = () => {
      tickCountRef.current++;
      const now = Date.now();

      // Correlate 4 simulated metrics streams
      const ingress: SimulatedStream = {
        id: "ingress-router",
        name: "Ingress Router Mesh",
        latency: 3.5 + Math.random() * 4 + (Math.sin(tickCountRef.current * 0.1) > 0.8 ? 12 : 0),
        throughput: 125000 + Math.floor(Math.sin(tickCountRef.current * 0.05) * 5000 + Math.random() * 2000),
        errorRate: 0.001 + (Math.random() > 0.95 ? 0.02 : 0.001),
        cpu: 0.22 + Math.random() * 0.1,
        status: "NOMINAL"
      };

      const postgres: SimulatedStream = {
        id: "postgres-pool",
        name: "PostgreSQL Pool Manager",
        latency: 18.2 + Math.random() * 15 + (Math.random() > 0.97 ? 45 : 0),
        throughput: 14500 + Math.floor(Math.random() * 600),
        errorRate: 0.005 + (Math.random() > 0.96 ? 0.03 : 0),
        cpu: 0.35 + Math.random() * 0.12,
        status: "NOMINAL"
      };

      const memoryStore: SimulatedStream = {
        id: "memory-store",
        name: "Episodic Memory Cache",
        latency: 8.5 + Math.random() * 6,
        throughput: 45000 + Math.floor(Math.random() * 2000),
        errorRate: 0.001,
        cpu: 0.18 + Math.random() * 0.05,
        status: "NOMINAL"
      };

      const consensus: SimulatedStream = {
        id: "consensus-core",
        name: "Agent Consensus Coordinator",
        latency: 45.1 + Math.random() * 22,
        throughput: 4500 + Math.floor(Math.random() * 300),
        errorRate: 0.008,
        cpu: 0.52 + Math.random() * 0.15,
        status: "NOMINAL"
      };

      const streams = [ingress, postgres, memoryStore, consensus];
      streams.forEach(s => {
        if (s.latency > 50 || s.cpu > 0.8 || s.errorRate > 0.05) {
          s.status = "CRITICAL";
        } else if (s.latency > 25 || s.cpu > 0.6 || s.errorRate > 0.02) {
          s.status = "WARN";
        }
      });

      const avgLatency = streams.reduce((sum, s) => sum + s.latency, 0) / streams.length;
      const totalThroughput = streams.reduce((sum, s) => sum + s.throughput, 0);
      const avgErrorRate = streams.reduce((sum, s) => sum + s.errorRate, 0) / streams.length;
      const avgCpu = streams.reduce((sum, s) => sum + s.cpu, 0) / streams.length;
      const integrityStability = 1.0 - (avgErrorRate * 0.4 + (avgCpu > 0.8 ? (avgCpu - 0.8) * 0.6 : 0));

      // Autonomous Stability Rebalancer Logic
      if (integrityStability < 0.7) {
        setIsThrottled(true);
        setOptimizationInterval(5000); // Throttle to 5s poll
      } else {
        setIsThrottled(false);
        setOptimizationInterval(2000); // Nominal 2s poll
      }

      const telemetryData: TelemetryData = {
        timestamp: now,
        streams,
        aggregated: {
          latency: parseFloat(avgLatency.toFixed(2)),
          throughput: totalThroughput,
          errorRate: parseFloat((avgErrorRate * 100).toFixed(4)),
          cpu: parseFloat((avgCpu * 100).toFixed(2)),
          stability: parseFloat(Math.max(0.1, integrityStability).toFixed(4))
        }
      };

      setTelemetry(telemetryData);
      const timeStr = new Date(now).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setHistory60(prev => {
        const nextHist = [...prev, {
          time: timeStr,
          stability: parseFloat((integrityStability * 100).toFixed(2)),
          cpu: parseFloat((avgCpu * 100).toFixed(1)),
          throughput: parseFloat((totalThroughput / 100000).toFixed(3))
        }];
        return nextHist.slice(-60);
      });

      timeoutId = setTimeout(tick, optimizationInterval);
    };

    timeoutId = setTimeout(tick, optimizationInterval);

    return () => clearTimeout(timeoutId);
  }, [optimizationInterval]);

  // Compute forecasts via LSTM Engine
  useEffect(() => {
    if (history60.length === 0) return;
    setIsPredicting(true);
    const calculatedForecasts = engineRef.current.forecast60Min(history60);
    setPredictions(calculatedForecasts);
    setIsPredicting(false);
  }, [history60]);

  const triggerPrewarm = () => {
    setPrewarmStatus("PREWARMING");
    engineRef.current.prewarm();
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    setTimeout(() => {
      setPrewarmStatus("DEPLOYED");
      setTimeout(() => setPrewarmStatus("STANDBY"), 3000);
    }, 2000);
  };

  return (
    <TelemetryContext.Provider value={{ telemetry, history60, predictions, isPredicting, prewarmStatus, triggerPrewarm, optimizationInterval, isThrottled }}>
      {children}
    </TelemetryContext.Provider>
  );
};

export const useSystemTelemetry = () => {
  const context = useContext(TelemetryContext);
  if (!context) {
    throw new Error("useSystemTelemetry must be used within a TelemetryProvider");
  }
  return context;
};
