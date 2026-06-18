import { OmegaEngine } from "./engine/OmegaEngine";

const engine = new OmegaEngine();

const result = engine.run({
  objective: "build distributed auth system",
  constraints: ["low latency", "secure"]
});

console.log(JSON.stringify(result, null, 2));
