import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist/client",
    emptyOutDir: true,
  },
  test: {
    exclude: ["node_modules/**", "dist/**"],
  },
  server: {
    proxy: {
      "/api": "http://127.0.0.1:3000",
    },
  },
});
