import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/warera-writer/",
  plugins: [react()],
  server: { port: 5181 },
});
