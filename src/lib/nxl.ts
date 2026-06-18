
export interface NXLBlock {
    intent: string;
    domains: string[];
    reasoning: string[];
    execution: string[];
    validation: string[];
    outputs: string[];
}

export const parseNXL = (text: string): NXLBlock | null => {
    const match = text.match(/TASK\s*{([\s\S]*?)}/);
    if (!match) return null;

    const body = match[1];
    const extractArray = (key: string) => {
        const regex = new RegExp(`${key}:\\s*\\[([\\s\\S]*?)\\]`);
        const m = body.match(regex);
        return m ? m[1].split(",").map(s => s.trim().replace(/['"]/g, "")) : [];
    };

    const extractValue = (key: string) => {
        const regex = new RegExp(`${key}:\\s*(\\w+)`);
        const m = body.match(regex);
        return m ? m[1].trim() : "";
    };

    return {
        intent: extractValue("intent"),
        domains: extractArray("domains"),
        reasoning: extractArray("reasoning"),
        execution: extractArray("execution"),
        validation: extractArray("validation"),
        outputs: extractArray("outputs")
    };
};

export const SWC_MAP: Record<string, string> = {
    "INIT": "Initializing Cognitive Graph",
    "PROC": "Processing Intent",
    "SYNT": "Synthesizing Consensus",
    "EXEC": "Executing NXL Pipeline",
    "VALD": "Validating Cognitive Outputs",
    "SYNC": "Synchronizing Global Memory",
    "ERRO": "Cognitive Breakdown Detected",
    "DONE": "Orchestration Complete"
};
