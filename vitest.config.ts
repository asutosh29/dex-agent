import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    setupFiles: ["dotenv/config"],
    onConsoleLog(log, type) {
      console.log(`[${type}]: ${log}`); // Custom handling, still logs
      // If you return false here, the log will be suppressed
    },
  },
});
