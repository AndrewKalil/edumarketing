import kalortech from "@kalortech/eslint-config";

export default [
  { ignores: ["dist", "dist-server"] },
  ...kalortech,
  {
    // The route table and the pre-render entry are not hot-reloaded components.
    files: ["src/entry-server.tsx", "src/routes.tsx"],
    rules: { "react-refresh/only-export-components": "off" },
  },
  {
    files: ["scripts/**/*.js"],
    languageOptions: { globals: { console: "readonly" } },
    rules: { "no-console": "off" },
  },
];
