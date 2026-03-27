import {
  ClearToolUsesEdit,
  contextEditingMiddleware,
  createAgent,
  summarizationMiddleware,
  tool,
} from "langchain";
import * as z from "zod";
import { moonShotLLM, llamaLLM as summaryModel } from "../llms";
import { tavilySearchTool } from "../tools";
import { SEARCH_AGENT_PROMPT } from "./SEARCH_AGENT";
import { logToolCallMiddleware } from "../middlewares/logToolCall";
import { logChatMiddleware } from "../middlewares/logChat";

export const webResearchSubagent = createAgent({
  model: moonShotLLM,
  tools: [tavilySearchTool],
  systemPrompt: SEARCH_AGENT_PROMPT,
  middleware: [
    summarizationMiddleware({
      model: summaryModel,
      trigger: { tokens: 9000 },
      keep: { messages: 20 },
    }),
    contextEditingMiddleware({
      edits: [
        new ClearToolUsesEdit({
          triggerTokens: 9000,
          keep: {
            fraction: 0.8,
          },
        }),
      ],
    }),
    logToolCallMiddleware,
    logChatMiddleware,
  ],
});

// Wrap it as a tool
// TODO: Figure out how to stream subagent
export const callWebResearchAgent = tool(
  async ({ query }, config) => {
    const result = await webResearchSubagent.invoke(
      {
        messages: [{ role: "user", content: query }],
      },
      config
    );
    return result.messages.at(-1)?.content;
  },
  {
    name: "call_web_research_agent",
    description:
      "Research a topic and return findings in well explained format",
    schema: z.object({ query: z.string() }),
  }
);
