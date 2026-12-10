/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";

// Must match API_BASE_URL in src/test/server.ts
const TEST_API_BASE_URL = "https://api.test/";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load all .env vars (empty prefix), not only VITE_*, to read the unprefixed API_BASE_URL
  const env = loadEnv(mode, import.meta.dirname, "");

  return {
    plugins: [react()],
    // Resolve the aliases from compilerOptions.paths in tsconfig.app.json
    resolve: { tsconfigPaths: true },
    // Expose only API_BASE_URL to the client, instead of widening envPrefix.
    // Tests get a fixed fake URL that MSW intercepts, so they need no .env (e.g. in CI)
    define: {
      "import.meta.env.API_BASE_URL": JSON.stringify(
        mode === "test" ? TEST_API_BASE_URL : env.API_BASE_URL,
      ),
    },
    server: {
      port: 3000,
      // Fail instead of silently moving to 3001 when 3000 is busy
      strictPort: true,
    },
    css: {
      preprocessorOptions: {
        scss: {
          // Lets SCSS partials be loaded from src: @use "styles/tokens/variables" as v;
          loadPaths: [resolve(import.meta.dirname, "src")],
        },
      },
    },
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
    },
  };
});
