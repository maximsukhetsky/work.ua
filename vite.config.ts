/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load all .env vars (empty prefix), not only VITE_*, to read the unprefixed API_BASE_URL
  const env = loadEnv(mode, import.meta.dirname, "");

  return {
    plugins: [react()],
    // Resolve the aliases from compilerOptions.paths in tsconfig.app.json
    resolve: { tsconfigPaths: true },
    // Expose only API_BASE_URL to the client, instead of widening envPrefix
    define: {
      "import.meta.env.API_BASE_URL": JSON.stringify(env.API_BASE_URL),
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
