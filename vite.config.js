import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Must match the repository name when deploying to GitHub Pages.
  // Use "/" instead if the repo is named <username>.github.io or you use a custom domain.
  base: "/portfolio/",
  plugins: [react(), tailwindcss()],
});
