import { messageToGroqRole } from "@langchain/groq";
import type { BaseMessage } from "langchain";
import type { Messages } from "mem0ai";
import { format } from "vitest/internal/browser";

export const convertLgMessageToMem0 = (messages: BaseMessage[]) => {
  const mem0Messages: Messages[] = [];
  messages.forEach((msg) => {
    if (msg.type === "human" && typeof msg.content === "string") {
      mem0Messages.push({
        role: "user",
        content: msg.content,
      });
    } else if (
      msg.type === "ai" &&
      typeof msg.content === "string" &&
      msg.content !== ""
    ) {
      mem0Messages.push({
        role: "assistant",
        content: msg.content,
      });
    }
  });

  return mem0Messages;
};

export const formatLgMessageToString = (messages: BaseMessage[]) => {
  let formattedMessage = "";
  messages.forEach((msg) => {
    formattedMessage += msg.content;
    formattedMessage += "\n\n";
  });

  return formattedMessage;
};
