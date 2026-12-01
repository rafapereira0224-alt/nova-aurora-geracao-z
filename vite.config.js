import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],

  // Caminho do jogo no GitHub Pages
  base: "/nova-aurora-geracao-z/",
});
