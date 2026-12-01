import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  plugins: [react()],

  // Vercel: usa a raiz do domínio.
  // GitHub Pages: usa a pasta do repositório.
  base:
    command === "serve" || process.env.VERCEL === "1"
      ? "/"
      : "/nova-aurora-geracao-z/",
}));
