import { createAgent, toolCallLimitMiddleware } from "langchain";
import { config } from "dotenv";
config();
import { moonShotLLM as llm } from "../llms";
import * as z from "zod";
import { MessagesValue, StateSchema } from "@langchain/langgraph";
import { MEMORY_PROMPT } from "../prompts/MEMORY_PROMPT";
import { streamData } from "../tools/streamTool";
import { SYSTEM_PROMPT } from "../prompts";
const tools = [streamData];
export const memoryState = new StateSchema({
  messages: MessagesValue,
  user_id: z
    .string()
    .describe("User ID of the user the agent is chatting with"),
});
export type memoryStateType = typeof memoryState.State;

export const agent = createAgent({
  model: llm,
  description: "Simple React Agent for testing agent",
  systemPrompt: SYSTEM_PROMPT,
  stateSchema: memoryState as any, // as any is a fix.
  tools: tools,
});
