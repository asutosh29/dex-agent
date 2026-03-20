import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import { config } from "dotenv";
config();

// const dexMcpUrl = "https://apidex.sdslabs.co/mcp";
const dexMcpUrl = "http://localhost:8787/mcp";
export const mcpClient = new MultiServerMCPClient({
  dex: {
    transport: "stdio",
    args: [
      "-y",
      "mcp-remote",
      dexMcpUrl,
      "--header",
      `X-API-Key: ${process.env.DEX_API_KEY}`,
    ],
    command: "bunx",
  },
});
