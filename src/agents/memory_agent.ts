import { createAgent } from "langchain";
import { config } from "dotenv";
import { SYSTEM_PROMPT } from "../prompts";
config();
import { llamaLLM as llm } from "../llms";
import { createMemory } from "../tools";
const tools = [createMemory];

export const agent = createAgent({
  model: llm,
  description: "Simple React Agent with a memory tool",
  systemPrompt: SYSTEM_PROMPT,
  tools: tools,
});
