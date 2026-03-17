import { createAgent, summarizationMiddleware } from "langchain";
import { config } from "dotenv";
import { DEX_PROMPT } from "../prompts";
import { mcpClient } from "../mcp/client";
import { llamaLLM as summaryModel, moonShotLLM as llm } from "../llms";
config();

const dexTools = await mcpClient.getTools();
const tools = dexTools;

export const agent = createAgent({
  model: llm,
  description: "Simple React Agent with a weather tool",
  systemPrompt: DEX_PROMPT,
  middleware: [
    summarizationMiddleware({
      model: summaryModel,
      trigger: { tokens: 4000 },
      keep: { messages: 20 },
    }),
  ],
  tools: tools,
});
