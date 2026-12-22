import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";
import { githubRepos } from "./vite.github-repos";
import { siteMeta } from "./vite.site-meta";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta(), githubRepos()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    // Loopback only. Docker passes --host 0.0.0.0 inside the container and publishes to 127.0.0.1.
    host: "127.0.0.1",
    port: 5173,
    watch: { usePolling: true },
  },
});
