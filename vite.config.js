import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Tailwind runs as a Vite plugin, no extra config file needed
  plugins: [react(), tailwindcss()],
});
