import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// For GitHub Pages set VITE_BASE=/repo-name/ (e.g. /VitalFlow/)
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? "/",
  resolve: {
    alias: {
      "@vitaflow/shared": path.resolve(__dirname, "../packages/shared/index.ts"),
    },
  },
});
