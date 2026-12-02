const themed = (name) => `var(--color-${name})`;

const COLOR_NAMES = [
  "primary",
  "primary-hover",
  "primary-deep",
  "on-primary",
  "on-primary-soft",
  "footer-text",
  "footer-base",
  "accent",
  "accent-dark",
  "accent-light",
  "accent-on-dark",
  "tint-1",
  "tint-1-border",
  "tint-hover",
  "tint-2",
  "ink",
  "ink-2",
  "muted",
  "line",
  "input-border",
  "placeholder-bg",
  "placeholder-border",
  "placeholder-icon",
  "white",
];

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: Object.fromEntries(COLOR_NAMES.map((name) => [name, themed(name)])),
      // The design is drawn desktop first. 960px is where the menu collapses.
      screens: {
        compact: { max: "1120px" },
        narrow: { max: "960px" },
      },
    },
  },
  plugins: [],
};
