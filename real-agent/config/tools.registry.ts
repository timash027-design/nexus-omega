import { webSearch } from "../tools/web";
import { runCommand } from "../tools/os";
import { queryCollection } from "../tools/db";
import { callAPI } from "../tools/api";

export const tools = {
  webSearch,
  runCommand,
  queryCollection,
  callAPI
};

export type ToolType = keyof typeof tools;
export type ToolsMap = typeof tools;
