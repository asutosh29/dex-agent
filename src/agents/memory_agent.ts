import { createAgent, toolCallLimitMiddleware } from "langchain";
import { config } from "dotenv";
config();
import { moonShotLLM as llm } from "../llms";
import { createMemory, searchMemories } from "../tools";
import * as z from "zod";
import { MemorySaver, MessagesValue, StateSchema } from "@langchain/langgraph";
import { MEMORY_PROMPT } from "../prompts/MEMORY_PROMPT";
const tools = [createMemory, searchMemories];

// export const memoryContextSchema = z.object({
//   boo: z.string().describe("User ID of the user the agent is chatting with"),
// });
// export type memoryContextType = z.infer<typeof memoryContextSchema>;

export const memoryState = new StateSchema({
  messages: MessagesValue,
  user_id: z
    .string()
    .describe("User ID of the user the agent is chatting with"),
});
export type memoryStateType = typeof memoryState.State;

export const agent = createAgent({
  model: llm,
  description: "Simple React Agent with a memory tool",
  systemPrompt: MEMORY_PROMPT,
  // contextSchema: memoryContextSchema,
  stateSchema: memoryState as any, // as any is a fix.
  tools: tools,
  // middleware: [
  //   toolCallLimitMiddleware({
  //     toolName: "search_memories",
  //     runLimit: 3,
  //   }),
  // ],
});
