import { expect, test } from "vitest";
import { testAgent } from "./toolModel";
import { HumanMessage } from "langchain";

test("Testing create memory tool", async () => {
  expect(
    await testAgent.invoke(
      {
        messages: [new HumanMessage(" hi there")],
      },
      { context: { user_id: "1" } }
    )
  );
});
