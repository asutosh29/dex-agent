import { ChatGroq } from "@langchain/groq";
import { AIMessage, fakeModel } from "langchain";

export const MOONSHOT_LLM = "moonshotai/kimi-k2-instruct-0905";
export const LLAMA_LLM = "llama-3.3-70b-versatile";
export const GPT_OSS_LLM = "openai/gpt-oss-120b";

export const moonShotLLM = new ChatGroq({
  model: MOONSHOT_LLM,
});
export const llamaLLM = new ChatGroq({
  model: LLAMA_LLM,
});

export const memLlm = fakeModel().respond(
  new AIMessage({
    tool_calls: [
      {
        type: "tool_call",
        name: "create_memory",
        args: {},
      },
    ],
  })
);
