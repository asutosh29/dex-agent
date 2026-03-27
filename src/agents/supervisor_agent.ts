import { createAgent, summarizationMiddleware } from "langchain";
import { config } from "dotenv";
import { mcpClient } from "../mcp/client";
import { llamaLLM as summaryModel, moonShotLLM as llm } from "../llms";
import { streamData } from "../tools/streamTool";
import { MessagesValue, StateSchema } from "@langchain/langgraph";
config();
import * as z from "zod";
import { logToolCallMiddleware } from "../middlewares/logToolCall";
import { SUBAGENT_PROMPT } from "../prompts/SUBAGENT_PROMPT";
import { logChatMiddleware } from "../middlewares/logChat";
import { callWebResearchAgent } from "../subagents/subagent";

const dexTools = await mcpClient.getTools();
const tools = [...dexTools, callWebResearchAgent, streamData];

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
  systemPrompt: SUBAGENT_PROMPT,
  middleware: [
    logChatMiddleware,
    logToolCallMiddleware,
    summarizationMiddleware({
      model: summaryModel,
      trigger: { tokens: 10000 },
      keep: { messages: 20 },
    }),
  ],
  tools: tools,
  stateSchema: dexState as any, // as any is a fix!
});
