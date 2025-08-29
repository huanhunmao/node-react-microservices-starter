import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      remotes: {
        product: "http://localhost:4301/assets/remoteEntry.js"
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.3.1" },
        "react-dom": { singleton: true, requiredVersion: "^18.3.1" }
      }
    })
  ],
  server: {
    port: 4300,
    proxy: {
      "/api": {
        target: "http://localhost:7000",
        changeOrigin: true
      }
    }
  },
  build: {
    target: "esnext"
  }
});
