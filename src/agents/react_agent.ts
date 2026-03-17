import { ChatGroq } from "@langchain/groq";
import { createAgent } from "langchain";
import { config } from "dotenv";
import { weatherTool } from "../tools";
import { SYSTEM_PROMPT } from "../prompts";
config();
import { llamaLLM as llm } from "../llms";
const tools = [weatherTool];

export const agent = createAgent({
  model: llm,
  description: "Simple React Agent with a weather tool",
  systemPrompt: SYSTEM_PROMPT,
  tools: tools,
});
