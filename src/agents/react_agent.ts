import { ChatGroq } from "@langchain/groq";
import { createAgent } from "langchain";
import { config } from "dotenv";
import { weatherTool } from "../tools";
import { SYSTEM_PROMPT } from "../prompts";
config();

const MOONSHOT_LLM = "moonshotai/kimi-k2-instruct-0905";

const llm = new ChatGroq({
  model: MOONSHOT_LLM,
});

const tools = [weatherTool];

export const agent = createAgent({
  model: llm,
  description: "Simple React Agent with a weather tool",
  systemPrompt: SYSTEM_PROMPT,
  tools: tools,
});
