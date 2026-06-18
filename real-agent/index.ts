import { run } from "./core/controller";

async function main() {
  const input = process.argv.slice(2).join(" ") || "Provide system info and query recoveries collection";
  console.log(`[REAL-AGENT CORE]: Initiating real-world tool execution loop for: "${input}"`);
  
  try {
    const result = await run(input);
    console.log("\n========== ACTION PLAN EXECUTION COMPLETED ==========");
    console.log(JSON.stringify(result, null, 2));
  } catch (err: any) {
    console.error("Agent system execution halted unexpectedly:", err.message || err);
  }
}

main();
