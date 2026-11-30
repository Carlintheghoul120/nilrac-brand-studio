import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative paths support both github.io/repository/ and custom domains.
export default defineConfig({ plugins: [react()], base: "./" });
