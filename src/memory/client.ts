import { Memory, type MemoryConfig } from "mem0ai/oss";
import { GPT_OSS_LLM, MOONSHOT_LLM } from "../llms";
import { config } from "dotenv";
config();

const mem0config: MemoryConfig = {
  version: "v1.1",
  llm: {
    provider: "groq",
    config: {
      model: MOONSHOT_LLM,
    },
  },
  enableGraph: true,
  graphStore: {
    provider: "neo4j",
    config: {
      url: process.env.NEO4J_URL!,
      username: process.env.NEO4J_USERNAME!,
      password: process.env.NEO4J_PASSWORD!,
    },
    llm: {
      provider: "groq",
      config: {
        model: GPT_OSS_LLM,
      },
    },
    customPrompt:
      "Extract the terms related entries. Be precise and donot output anything else. Stick the strict json format and donot output anything including json``` since the data will be used in downstream process", // Add enforce JSON prompt to fix parsing error
  },
  embedder: {
    provider: "gemini",
    config: {
      model: "gemini-embedding-001",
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
  disableHistory: true, // Below config becomes unnecessary if true
  // TODO: Explore historyStore llm call JSON output calls fail!
  // SOL: Prompt engineering fixed this!!! Skipping for now!
  historyStore: {
    provider: "sqlite",
    config: {
      historyDbPath: process.env.MEM0_DIR!, // this is sqlite log of all the actions (ADD, DELETE, UPDATE)
    },
  },
};
export const mem0client = new Memory(mem0config);
