import { Memory, type MemoryConfig } from "mem0ai/oss";
import { MOONSHOT_LLM } from "../llms";
import { config } from "dotenv";
config();

const mem0config: MemoryConfig = {
  version: "v1.1",
  embedder: {
    provider: "gemini",
    config: {
      model: "gemini-embedding-001",
    },
  },
  llm: {
    provider: "groq",
    config: {
      model: MOONSHOT_LLM,
    },
  },
  vectorStore: {
    provider: "qdrant",
    config: {
      collectionName: "memories",
      embeddingModelDims: 1536,
      host: "localhost",
      port: 6333,
    },
  },
};
export const mem0client = new Memory(mem0config);
