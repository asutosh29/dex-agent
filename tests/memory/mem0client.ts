import { mem0client } from "../../src/memory/client";

const TEST_USER_ID = "test-user-1";

export const addMemories = async () => {
  try {
    const results = await mem0client.add(
      [
        {
          role: "user",
          content: "I like apples.",
        },
        {
          role: "user",
          content: "I like bananas also.",
        },
        {
          role: "user",
          content: "I don't like apples any more!.",
        },
      ],
      {
        userId: TEST_USER_ID,
      }
    );
    console.log("=== ADD RESULTS ===");
    console.log(results);
    return results;
  } catch (error) {
    throw error;
  }
};

export const fetchAllMemories = async () => {
  const results = await mem0client.getAll({
    userId: TEST_USER_ID,
  });
  console.log("=== FETCH RESULTS ===");
  console.log(results);
  return results;
};
export const checkConnection = async () => {
  const result = await mem0client.search("Name", { userId: "test-1" });
  console.log(JSON.stringify(result, null, 2));
  return result;
};
