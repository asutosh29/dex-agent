import { test } from "vitest";
import { config } from "dotenv";
import { fetchAllMemories, addMemories, checkConnection } from "./mem0client";
config();
const TEST_TIMEOUT_LONG = 20_000; // 20 seconds
const TEST_TIMEOUT_MEDIUM = 10_000; // 10 seconds
// test("Test Mock memory creation", addMemories, TEST_TIMEOUT_MEDIUM);
// test("Test Fetch all memories", fetchAllMemories, TEST_TIMEOUT_MEDIUM);
// test("Test mem0 all connections OK", checkConnection, TEST_TIMEOUT_LONG);
