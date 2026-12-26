import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// From Node 25 on, Node has a `localStorage` of its own, which is undefined
// without a file to keep it in, and it hides the one jsdom gives a test.
const [nodeMajor] = process.versions.node.split(".").map(Number);
const execArgv = nodeMajor >= 25 ? ["--no-experimental-webstorage"] : [];

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    // Quicker to start than a process per file, and as separate.
    pool: "threads",
    execArgv,
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    server: {
      deps: {
        // Imports "next/server" without an extension, which Node's ESM loader rejects.
        inline: ["langgraph-nextjs-api-passthrough"],
      },
    },
  },
});
