import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    coverage: {
      provider: "v8",
      include: ["src/**"],
      exclude: ["**/*.test.ts", "**/*.types.ts", "**/index.ts"],
      thresholds: {
        lines: 80,
        functions: 80,
        branches: 80,
        "src/visibility/**": { lines: 100, functions: 100, branches: 100 },
        "src/permissions/**": { lines: 100, functions: 100, branches: 100 },
        "src/theme/**": { lines: 100, functions: 100, branches: 100 },
        "src/draft/**": { lines: 100, functions: 100, branches: 100 },
      },
    },
  },
});
