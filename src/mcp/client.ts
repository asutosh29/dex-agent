import { MultiServerMCPClient } from "@langchain/mcp-adapters";
import { config } from "dotenv";
config();

export const mcpClient = new MultiServerMCPClient({
  dex: {
    transport: "stdio",
    args: [
      "-y",
      "mcp-remote",
      "https://apidex.sdslabs.co/mcp",
      "--header",
      `X-API-Key: ${process.env.DEX_API_KEY}`,
    ],
    command: "bunx",
  },
});
