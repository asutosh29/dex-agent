import { TavilySearchAPIRetriever } from "@langchain/community/retrievers/tavily_search_api";
import * as z from "zod";

const retriever = new TavilySearchAPIRetriever({
  k: 3,
  searchDepth: "basic",
  verbose: true,
});

const TavilySearchToolDescription = `
A tool for retrieving real-time information from the internet. Use this tool when you need to answer questions about current events, technical documentation, or specific facts that may have changed since your last training update. This tool performs a semantic search across the web and returns a list of relevant sources, including titles, concise content snippets, and source URLs.
Best Used For:

- Verifying time-sensitive facts or statistics.
- Researching recent news or product releases.
- Finding official documentation for code libraries or APIs.
- Gathering multiple perspectives on a complex topic.
`;

export const tavilySearchTool = retriever.asTool({
  name: "web_search_tool",
  description: TavilySearchToolDescription,
  schema: z.string(),
});
