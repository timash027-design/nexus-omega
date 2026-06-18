export function addLog(message: string, level = "INFO") {
  console.log(`[${new Date().toISOString()}] [${level}] -- ${message}`);
}
