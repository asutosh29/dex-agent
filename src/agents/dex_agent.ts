import { createAgent, summarizationMiddleware } from "langchain";
import { config } from "dotenv";
import { DEX_PROMPT } from "../prompts";
import { mcpClient } from "../mcp/client";
import { llamaLLM as summaryModel, moonShotLLM as llm } from "../llms";
import { streamData } from "../tools/streamTool";
import { MessagesValue, StateSchema } from "@langchain/langgraph";
import memTools from "../tools/memory";
config();
import * as z from "zod";
import { tavilySearchTool } from "../tools";
import { logToolCallMiddleware } from "../middlewares/logToolCall";

const dexTools = await mcpClient.getTools();
const tools = [...dexTools, ...memTools, tavilySearchTool, streamData];

export const dexState = new StateSchema({
  messages: MessagesValue,
  user_id: z
    .string()
    .describe("User ID of the user the agent is chatting with"),
});
export type dexStateType = typeof dexState.State;

export const agent = createAgent({
  model: llm,
  description:
    "ReAct Dex agent. An agent which has access to dex, a CMS for links but better!",
  systemPrompt: DEX_PROMPT,
  middleware: [
    summarizationMiddleware({
      model: summaryModel,
      trigger: { tokens: 4000 },
      keep: { messages: 20 },
    }),
    logToolCallMiddleware,
  ],
  tools: tools,
  stateSchema: dexState as any, // as any is a fix!
});
