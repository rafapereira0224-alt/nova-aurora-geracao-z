import react from "⁠@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [react()],

  // Vercel e desenvolvimento local: raiz do site
  // GitHub Pages: pasta do repositório
  base:
    command === "serve" || process.env.VERCEL === "1"
      ? "/"
      : "/nova-aurora-geracao-z/",
}));
