# Dex Agent

Dex Agent is a Bun-based LangGraph project for experimenting with multiple agent patterns:

- a basic ReAct agent with a sample weather tool
- a memory-enabled agent backed by mem0 + Qdrant + Neo4j
- a Dex MCP-powered agent that loads remote tools dynamically

The default graph exposed in `langgraph.json` is the memory agent.

## Features

- `memory_agent`: persistent user memory with `create_memory` and `search_memories`
- `react_agent`: simple weather demo tool setup
- `dex_agent`: MCP client integration for Dex tools, with summarization middleware
- Bun + TypeScript + Vitest project structure
- Docker compose helpers for local Qdrant and Neo4j services

## Requirements

- Bun
- Node.js 20 (for LangGraph tooling compatibility)
- Docker (for local memory backends)
- API keys for the providers you use

## Project Layout

```text
.
|- langgraph.json
|- src/
|  |- agents/
|  |  |- memory_agent.ts
|  |  |- react_agent.ts
|  |  |- dex_agent.ts
|  |- llms/
|  |- mcp/
|  |- memory/
|  |- prompts/
|  |- tools/
|- docker/
|  |- docker-compose.qdrant.yaml
|  |- docker-compose.neo4j.yaml
|- tests/
```

## Setup

Install dependencies:

```bash
bun install
```

Create `.env` in the repository root.

Minimum for all agents:

```env
GROQ_API_KEY=your_groq_api_key
```

Additional variables for the memory stack (`memory_agent`):

```env
# mem0 graph store
NEO4J_URL=bolt://localhost:7687
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=your_neo4j_password

# mem0 local history sqlite path
MEM0_DIR=./mem0/memory.db

# embedder used by mem0
GEMINI_API_KEY=your_gemini_api_key
```

Additional variable for Dex MCP tools (`dex_agent`):

```env
DEX_API_KEY=your_dex_api_key
```

## Start Local Services

Start Qdrant:

```bash
bun run mem:up
```

Start Neo4j:

```bash
bun run graph:up
```

Stop services:

```bash
bun run mem:down
bun run graph:down
```

## Run Locally

Start the LangGraph development server:

```bash
bun run dev
```

This runs:

```bash
bunx @langchain/langgraph-cli dev
```

## Graph Configuration

The active graph is configured in `langgraph.json`:

- `agent` -> `./src/agents/memory_agent.ts:agent`

In this mapping:

- left side (`agent`) is the graph name shown by the LangGraph server
- file path points to the module that exports the graph
- right side (`:agent`) is the exported variable name

To switch agents, update this mapping to another file in `src/agents/`.

## Agent Notes

### `memory_agent`

- Uses `moonShotLLM` from `src/llms/llm.ts`
- Uses `MEMORY_PROMPT`
- Registers tools from `src/tools/memory.ts`
- Defines a state schema requiring:

```ts
{
  messages: BaseMessage[];
  user_id: string;
}
```

When invoking this graph directly, include `user_id` in state input.

### `react_agent`

- Uses `llamaLLM`
- Uses `SYSTEM_PROMPT`
- Registers `weather_tool` from `src/tools/weatherTool.ts`

### `dex_agent`

- Uses MCP tools from `src/mcp/client.ts`
- Uses `DEX_PROMPT`
- Includes summarization middleware for longer conversations

## Scripts

- `bun run dev`: start LangGraph dev server
- `bun run mem:up`: start Qdrant
- `bun run mem:down`: stop Qdrant
- `bun run graph:up`: start Neo4j
- `bun run graph:down`: stop Neo4j
- `bun run test`: run Vitest tests
- `bun run format`: format repo with Prettier
- `bun run format:check`: verify formatting

`NOTE:` Prefer `bun run test` in this repo because `bun test` uses Bun's native test runner, while this project uses Vitest.

## Testing

Tests live under `tests/`.

Run all tests:

```bash
bun test
```

## Extending The Project

1. Add a tool under `src/tools/` and re-export it in `src/tools/index.ts`.
2. Add or modify prompts under `src/prompts/`.
3. Add or modify agents under `src/agents/`.
4. Point `langgraph.json` to the graph you want to expose.
5. Add tests in `tests/` for new agent/tool behavior.
