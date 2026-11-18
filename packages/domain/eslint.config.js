import kalortech from "@kalortech/eslint-config";

export default [
  ...kalortech,
  {
    files: ["vitest.config.ts"],
    rules: { "import/no-default-export": "off" },
  },
];
