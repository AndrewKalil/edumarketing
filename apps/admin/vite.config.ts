import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

// eslint-disable-next-line import/no-default-export
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "src"),
      "~components": path.resolve(__dirname, "src/components"),
      "~hooks": path.resolve(__dirname, "src/hooks"),
      "~utils": path.resolve(__dirname, "src/utils"),
      "~constants": path.resolve(__dirname, "src/constants"),
      "~pages": path.resolve(__dirname, "src/pages"),
      "~providers": path.resolve(__dirname, "src/providers"),
      "~integrations": path.resolve(__dirname, "src/integrations"),
      "~services": path.resolve(__dirname, "src/services"),
      "~types": path.resolve(__dirname, "src/types"),
      "~routes": path.resolve(__dirname, "src/routes"),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
});
