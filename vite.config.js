import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relatif agar hasil build bisa dipakai di root Vercel maupun subpath GitHub Pages
  base: "./",
});