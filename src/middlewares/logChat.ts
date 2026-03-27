import { createMiddleware } from "langchain";

export const logChatMiddleware = () => {
  return createMiddleware({
    name: "LogChatMiddleware",
    beforeModel: (state) => {
      console.log("=== HUMAN MESSAGE ===");
      console.log(`${state.messages.at(-1)?.content}`);
      return;
    },
    afterModel: (state) => {
      console.log("=== AI MESSAGE ===");
      console.log(`${state.messages.at(-1)?.content}`);
      return;
    },
  });
};
