import { tool, type ToolRuntime } from "langchain";
import * as z from "zod";
export const streamData = tool(
  async ({}, config: ToolRuntime) => {
    const writer = config.writer;
    const uiPayloads: unknown[] = [];
    // Helper to stream live AND collect for the artifact
    const emit = (payload: unknown) => {
      uiPayloads.push(payload);
      if (writer) {
        writer(payload);
      }
    };
    emit({ type: "rag_search", query: "What are the latest compliance regulations?" });
    await new Promise((resolve) => setTimeout(resolve, 5000));
    emit({ type: "rag_docs_found", count: 5, sources: [{ title: "Q3 Compliance Handbook" }, { title: "2026 Regulatory Guidelines" }] });
    await new Promise((resolve) => setTimeout(resolve, 5000));
    emit({ type: "rag_synthesis", status: "Reading 5 documents and synthesizing answer..." });
    await new Promise((resolve) => setTimeout(resolve, 5000));
    return ["Streamed all data...", uiPayloads];
  },
  {
    name: "stream_data",
    description: "Use this when user asks to test the streaming abilities",
    schema: z.object({}),
    responseFormat: "content_and_artifact", // Critical for persistence
  }
);
