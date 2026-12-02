import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

const SOURCE_FOLDERS = [
  "components",
  "constants",
  "hooks",
  "integrations",
  "pages",
  "providers",
  "services",
  "styles",
  "types",
  "utils",
];

// eslint-disable-next-line import/no-default-export
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "src"),
      ...Object.fromEntries(SOURCE_FOLDERS.map((folder) => [`~${folder}`, path.resolve(__dirname, "src", folder)])),
    },
  },
  // These ship ES modules meant for a bundler, so the pre-render build bundles them too.
  ssr: { noExternal: ["humps", "@kalortech/shared-logic", "@edumarketing/domain"] },
  css: {
    preprocessorOptions: {
      scss: { api: "modern-compiler" },
    },
  },
});
