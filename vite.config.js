import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { createServer } from "./server/index.js";

export default defineConfig({
  server: {
    host: true,
    port: 8080,
    fs: {
      allow: ["."],
    },
  },
  build: {
    outDir: "dist/spa",
  },
  plugins: [react(), expressPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
});

function expressPlugin() {
  return {
    name: "express-plugin",
    configureServer(server) {
      const app = createServer();
      server.middlewares.use(app);
    },
  };
}