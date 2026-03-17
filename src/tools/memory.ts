import { tool, type ToolRuntime } from "langchain";
import * as z from "zod";

export const createMemory = tool(
  ({ memory }, config: ToolRuntime) => {
    console.log("State:", config.state);
    console.log(`Context: ${JSON.stringify(config.context, null, 2)}`);
    console.log(`Updating memory with ${memory}`);

    return `Updating memory with ${memory}`;
  },
  {
    name: "create_memory",
    description:
      "This tool is used to create persistent memories for specific users, which stay available accross conversations.",
    schema: z.object({
      memory: z.string().describe("The Memory u cant to update"),
    }),
  }
);
