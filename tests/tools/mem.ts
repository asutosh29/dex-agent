import { AIMessage, createAgent, fakeModel, HumanMessage } from "langchain";
import { createMemory } from "../../src/tools";
import * as z from "zod";
import { agent } from "../../src/agents/memory_agent";

// Add the args for tools to test here
const toolTestingModel = fakeModel().respond(
  new AIMessage({
    tool_calls: [
      {
        type: "tool_call",
        name: "create_memory",
        id: crypto.randomUUID(),
        args: {
          memory: "New memory",
        },
      },
    ],
  })
);

// Context object for the agent
const contextSchema = z.object({
  user_id: z.string(),
});

// Create Agent with the mock llm
export const testAgent = createAgent({
  model: toolTestingModel,
  tools: [createMemory],
  contextSchema: contextSchema,
});

export async function testCustomState() {
  agent.invoke(
    {
      messages: [new HumanMessage(" hi ther")],
      count: 1,
    },
    { context: { boo: "1" } }
  );
}
// test();
