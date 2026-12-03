import kalortech from "@kalortech/eslint-config";

export default [
  { ignores: ["dist", "dist-server", ".wrangler"] },
  ...kalortech,
  {
    // The route table and the pre-render entry are not hot-reloaded components.
    files: ["src/entry-server.tsx", "src/routes.tsx"],
    rules: { "react-refresh/only-export-components": "off" },
  },
  {
    files: ["scripts/**/*.{js,mjs}"],
    languageOptions: { globals: { console: "readonly", fetch: "readonly", process: "readonly", URL: "readonly" } },
    rules: { "no-console": "off" },
  },
];
