import {
  createMiddleware,
  type ToolCallHandler,
  type ToolCallRequest,
} from "langchain";

export const logToolCallMiddleware = () => {
  return createMiddleware({
    name: "MonitorToolCallMiddleware",
    wrapToolCall: (request: ToolCallRequest, handler: ToolCallHandler) => {
      console.log(`==== TOOL CALL ====`);
      console.log(`Executing tool: ${request.toolCall.name}`);
      console.log(`Arguments: ${JSON.stringify(request.toolCall.args)}`);
      try {
        const result = handler(request);
        console.log("Tool completed successfully");
        return result;
      } catch (e) {
        console.log(`Tool failed: ${e}`);
        throw e;
      }
    },
  });
};
