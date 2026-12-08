import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
});
