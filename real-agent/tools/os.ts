import { exec } from "child_process";

export function runCommand(cmd: string): Promise<string> {
  // Enhanced security filter to prevent dangerous outbound actions in the virtual sandbox environment
  const bannedKeywords = ["rm -rf", "sudo", "killall", "rm ", "dd ", "chmod", "chown", "mkfs"];
  if (bannedKeywords.some(keyword => cmd.toLowerCase().includes(keyword))) {
    return Promise.reject(new Error("Command blocked: security sandbox constraint violation"));
  }
  
  return new Promise((resolve, reject) => {
    exec(cmd, { timeout: 3000 }, (err, stdout, stderr) => {
      if (err) return reject(new Error(stderr || err.message));
      resolve(stdout);
    });
  });
}
