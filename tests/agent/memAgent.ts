import { HumanMessage } from "langchain";
import { agent } from "../../src/agents/memory_agent";

const THREAD_ID = 5;

export const testMemAgent = async () => {
  const inputs = {
    user_id: "test-1",
    messages: [
      new HumanMessage(
        "I am amx and i like apples now! use tools to remember this"
      ),
    ],
  };
  const result = await agent.invoke(inputs, {
    configurable: {
      thread_id: THREAD_ID,
    },
  });
  console.log(JSON.stringify(result));
};
