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
    provider: "supabase",
    config: {
      collectionName: "memories",
      embeddingModelDims: 1536,
      supabaseUrl: process.env.SUPABASE_URL || "",
      supabaseKey: process.env.SUPABASE_KEY || "",
      tableName: "memories",
    },
  },
};

export const mem0client = new Memory(mem0config);
