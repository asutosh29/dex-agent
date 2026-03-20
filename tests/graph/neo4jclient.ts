import { Memory, type MemoryConfig } from "mem0ai/oss";
import { GPT_OSS_LLM, LLAMA_LLM, MOONSHOT_LLM } from "../../src/llms";
import { config } from "dotenv";
config();

export const GRAPH_PROMPT = `
Stick to JSON format only
Format:
{
  "entities": [
    {
      "entity": "String",
      "entity_type": "String"
    }
  ]
}

Examples:

Example 1:
Input: "Apple is looking at buying a startup in the U.K."
Output: > {
"entities": [
{"entity": "Apple", "entity_type": "Organization"},
{"entity": "U.K.", "entity_type": "Location"}
]
}

Example 2:
Input: "The weather is nice today."
Output:
{
"entities": []
}

Extract the entities from the text and return them in a JSON object under the key 'entities' as shown in the examples

Constraints:
1. ONLY return JSON. No prose.
2. Ensure it is valid JSON.
3. Malformed input will be punished
4. Not other text than the above JSON format
5. Do not output \`\`\`json{}\`\`\`
6. This data will be used in downstream process so it must valid JSON only!
7. Follow the above instructions strictly
8. Do not output '[]' if there is nothing. refer to Example 2 for that case.

[CRITICAL FORMATTING OVERRIDE]
    You must use the 'extract_entities' tool.
    
    RULE 1: You are strictly forbidden from outputting a raw array like [].
    RULE 2: If the text contains NO entities, you MUST output this EXACT JSON object:
    {
      "entities": []
    }
`;

const mem0config: MemoryConfig = {
  version: "v1.1",
  llm: {
    provider: "groq",
    config: {
      model: GPT_OSS_LLM,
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
    customPrompt: GRAPH_PROMPT, // Add enforce JSON prompt to fix parsing error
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
  // SOL: Prompt engineering fixed this.!!!
  historyStore: {
    provider: "sqlite",
    config: {
      historyDbPath: process.env.MEM0_DIR!, // this is sqlite log of all the actions (ADD, DELETE, UPDATE)
    },
  },
};

const memory = new Memory(mem0config);

export const testNeo4jMemory = async () => {
  console.log(process.env.NEO4J_USERNAME);
  const conversation = [
    {
      role: "user",
      content: "Verma joined VLG in 2025 and became a good developer",
    },
    { role: "assistant", content: "Great! Logging that connection." },
  ];

  await memory.add(conversation, { userId: "test-1" });

  const results = await memory.search("Who joined VLG", {
    userId: "test-1",
    limit: 3,
  });

  results.results.forEach((hit) => {
    console.log(hit.memory);
  });
  return results;
};
