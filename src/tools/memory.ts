import { tool, type ToolRuntime } from "langchain";
import * as z from "zod";
import { convertLgMessageToMem0 } from "./utils";
import { mem0client } from "../memory/client";
import type { dexStateType } from "../agents/dex_agent";

// const USER_ID = "test-1";

const createMemoryPrompt = `
This tool is used to create persistent memories for specific users, which stay available accross conversations. Use this tool when
- User wants you to remember certain instruction.
- You observe being intrested in, facing issue recurrently
- Any user preferences which user may want to remember.

Call this tool and tool will save memories for later retrieval
`;

export const createMemory = tool(
  async ({}, config: ToolRuntime<dexStateType>) => {
    try {
      const userId = config.state.user_id;
      const pastMessages = config.state.messages.slice(-3);
      const memo0Msgs = convertLgMessageToMem0(pastMessages);
      const results = await mem0client.add(memo0Msgs, { userId });
      return `Updated memory for user ${userId}`;
    } catch (error) {
      return `Error creating memory: ${error}`;
    }
  },
  {
    name: "create_memory",
    description: createMemoryPrompt,
    schema: z.object({}),
  }
);

const searchMemoryPrompt = `
This tool is used to search through persistent memories for specific users, which have been gathered over past chats with the user. Use this tool when
- You want to personalise the response for the user
- User asks if u remember something regarding it
- You are unclear on what to respond and need more information

If the result returned is not relevant to the question asked then feel free to change input and try again
`;

export const searchMemories = tool(
  async ({ query }, config: ToolRuntime<dexStateType>) => {
    try {
      const userId = config.state.user_id;
      const { results } = await mem0client.search(query, {
        userId,
        limit: 5,
      });
      if (results.length === 0) {
        return "No memories found. Use the create_memory tool to add memories if any";
      }
      let relevantMemory = "";
      results.forEach((result) => {
        const memory = `Memory: ${result.memory}\nScore: ${result.score}\nCreated At: ${result.createdAt}\nUpdated At: ${result.updatedAt}\n\n`;
        relevantMemory += memory;
      });
      return `Relevant memory for your past interactions with the user\n\n${relevantMemory}`;
    } catch (error) {
      return `Error searching memory: ${error}`;
    }
  },
  {
    name: "search_memories",
    description: searchMemoryPrompt,
    schema: z.object({
      query: z
        .string()
        .describe("Query to search memories around. Precise queries"),
    }),
  }
);

export default [searchMemories, createMemory];
