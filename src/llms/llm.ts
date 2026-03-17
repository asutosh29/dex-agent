import { ChatGroq } from "@langchain/groq";

const MOONSHOT_LLM = "moonshotai/kimi-k2-instruct-0905";
const LLAMA_LLM = "llama-3.3-70b-versatile";

export const moonShotLLM = new ChatGroq({
  model: MOONSHOT_LLM,
});
export const llamaLLM = new ChatGroq({
  model: LLAMA_LLM,
});
