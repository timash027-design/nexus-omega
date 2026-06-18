import { tools, ToolType } from "../config/tools.registry";

export async function execute(action: { tool: string; args: any[] }) {
  const toolName = action.tool as ToolType;
  const toolFn = tools[toolName];

  if (!toolFn) {
    return { error: `Tool execution constraint: unknown tool [${action.tool}] in Sandbox registry` };
  }

  try {
    return await (toolFn as any)(...action.args);
  } catch (err: any) {
    return { error: err.message || String(err) };
  }
}
