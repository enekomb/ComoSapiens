import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    // The 3D engine is large by itself. It goes in its own file, which is downloaded with the first burger.
    chunkSizeWarningLimit: 600,
  },
  server: {
    host: "127.0.0.1",
    port: 3000,
    // In development the API runs on its own.
    proxy: {
      "/api": "http://127.0.0.1:9000",
    },
  },
});
