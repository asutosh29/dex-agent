# Dex Agent

Dex Agent is a small Bun-based LangGraph starter project. It is designed to be easy to run, reuse, and customize by swapping in your own agents, prompts, and tools.

## What It Does

- Creates a LangGraph agent from `src/agents/react_agent.ts`.
- Uses `ChatGroq` as the default model provider.
- Registers one example tool, `weather_tool`, to demonstrate tool wiring.
- Loads environment variables from `.env` using `dotenv`.

## Project Layout

```text
.
|- langgraph.json
|- src/
|  |- agents/
|  |  |- react_agent.ts
|  |- prompts/
|  |  |- SYSTEM_PROMPT.ts
|  |- tools/
|     |- weatherTool.ts
```

## Requirements

- Bun
- Node.js 20 or compatible runtime support for the LangGraph tooling
- A Groq API key

## Setup

Install dependencies:

```bash
bun install
```

Create a `.env` file in the repository root:

```env
GROQ_API_KEY=your_groq_api_key
```

The agent calls `ChatGroq`, so `GROQ_API_KEY` must be available before you start the dev server.

## Run Locally

Start the LangGraph development server:

```bash
bun run dev
```

This runs:

```bash
bunx @langchain/langgraph-cli dev
```

The graph configuration lives in `langgraph.json` and currently exposes one graph:

- `agent` -> `./src/agents/react_agent.ts:agent`

In that mapping:

- the `agent` on the left is the graph name that shows up in the LangGraph server
- `./src/agents/react_agent.ts` is the file path
- the `agent` on the right side of the `:` is the exported graph variable from that file

When you customize this project, keep your code organized by responsibility:

- place agent definitions in `src/agents/`
- place prompt files in `src/prompts/`
- place tools in `src/tools/`

## How The Agent Is Wired

### Agent

The main graph is defined in `src/agents/react_agent.ts`. It:

- creates a `ChatGroq` model instance
- registers the available tools
- exports the LangChain agent as `agent`

### Prompt

Keep your prompt definitions in `src/prompts/`. The default system prompt lives in `src/prompts/SYSTEM_PROMPT.ts`.

### Tools

Keep your tools in `src/tools/`. The included `weatherTool.ts` file is only an example and can be replaced with your own tool implementations.

## Scripts

### Dev

Start the LangGraph development server:

```bash
bun run dev
```

### Tests

Tests live in the `tests/` directory. To add a new test:

1. Create a file under `tests/` with the `.test.ts` extension, e.g. `tests/myTool.test.ts`.
2. Write your tests using vitest:

```typescript
test("Testing create memory tool", async () => {
  expect(
    await testAgent.invoke(
      {
        messages: [
          new HumanMessage("How many r's in strawberry? Only reply in number."),
        ],
      },
      { context: { user_id: "1" } }
    )
  ).toBe("3");
});
```

3. Run all tests with:

```bash
bun run test
```

`NOTE:` Use `bun run test` since, `bun test` uses it's own test suite.

### Format

Format the repository with:

```bash
bun run format
```

### Format Check

Check formatting with:

```bash
bun run format:check
```

## Development Notes

- Add tests as needed in `tests/`.
- `scripts/` to store custom scrips.

## Extending The Project

To add new capabilities:

1. Add a new tool under `src/tools/` and re-export it from `src/tools/index.ts`.
2. Add new agents `src/agents`.
3. Update the system prompt so tool usage instructions stay aligned with the code.
4. If you add more graphs, register them in `langgraph.json`.
