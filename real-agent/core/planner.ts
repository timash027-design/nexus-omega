export interface PlannedAction {
  tool: string;
  args: any[];
}

export function plan(input: string): PlannedAction[] {
  const actions: PlannedAction[] = [];
  const query = input.toLowerCase();

  if (query.includes("search") || query.includes("http") || query.includes("web") || query.includes("lookup") || query.includes("crawl")) {
    const targetUrl = query.includes("http") 
      ? (input.match(/https?:\/\/[^\s]+/) || ["https://example.com"])[0]
      : `https://example.com/search?q=${encodeURIComponent(input)}`;
    actions.push({
      tool: "webSearch",
      args: [targetUrl]
    });
  }

  if (query.includes("version") || query.includes("system") || query.includes("host") || query.includes("node") || query.includes("os")) {
    actions.push({
      tool: "runCommand",
      args: [query.includes("node") ? "node -v" : "uname -a || echo virtual-sandbox-node-env"]
    });
  }

  if (query.includes("db") || query.includes("collection") || query.includes("users") || query.includes("data") || query.includes("firestore")) {
    const colName = query.includes("users") ? "users" : "discoveries";
    actions.push({
      tool: "queryCollection",
      args: [colName, 3]
    });
  }

  if (query.includes("api") || query.includes("github") || query.includes("ip") || query.includes("json") || query.includes("endpoint")) {
    const targetApi = query.includes("github") 
      ? "https://api.github.com/users/google" 
      : "https://api.github.com";
    actions.push({
      tool: "callAPI",
      args: [targetApi, "GET"]
    });
  }

  // Fallback to safe exploratory default actions if no specific keywords match
  if (actions.length === 0) {
    actions.push({
      tool: "runCommand",
      args: ["node -v"]
    });
    actions.push({
      tool: "queryCollection",
      args: ["users", 2]
    });
  }

  return actions;
}
