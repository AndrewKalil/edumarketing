// Every number here is copied from sunland-website-project/design-reference/assets/theme.js.
// Where the design doc and that code differ, the code wins.
import type { ContrastPair } from "./deriveTheme.types";

export const WHITE = "#ffffff";
// The warm "highlight" background accent text must also read on.
export const ACCENT_TEXT_BACKGROUND = "#FBF3DF";

export const CONTRAST_TEXT = 4.5;
export const CONTRAST_STRONG_TEXT = 7;
export const CONTRAST_GRAPHIC = 3;

export const LIGHTNESS_STEP = 0.01;
export const LIGHTNESS_STEP_LIMIT = 100;
export const GAMUT_CHROMA_FACTOR = 0.9;
export const GAMUT_STEP_LIMIT = 40;
export const GAMUT_TOLERANCE = 0.0005;

export const SEVERE_ADJUSTMENT_LIGHTNESS = 0.15;

export const TINT_1 = { lightness: 0.945, chromaFactor: 0.3, maxChroma: 0.035 };
export const TINT_1_BORDER = { lightness: 0.9, chromaFactor: 0.35, maxChroma: 0.045 };
export const TINT_HOVER = { lightness: 0.978, chromaFactor: 0.12, maxChroma: 0.012 };
export const TINT_2 = { lightness: 0.967, chromaFactor: 0.08, maxChroma: 0.006 };
export const SURFACE_SUBTLE = { lightness: 0.985, chromaFactor: 0.05, maxChroma: 0.004 };

export const PRIMARY_HOVER_LIGHTNESS_DELTA = 0.07;
export const PRIMARY_HOVER_MIN_LIGHTNESS = 0.12;
export const PRIMARY_HOVER_CHROMA_FACTOR = 0.9;
export const PRIMARY_DEEP_LIGHTNESS_FACTOR = 0.72;
export const PRIMARY_DEEP_MIN_LIGHTNESS = 0.1;
export const PRIMARY_DEEP_CHROMA_FACTOR = 0.85;

export const NEUTRAL_CHROMA = { factor: 0.15, max: 0.014 };
export const INK_LIGHTNESS = 0.235;
export const INK_2_LIGHTNESS = 0.38;
export const MUTED_LIGHTNESS = 0.5;
export const INPUT_BORDER_LIGHTNESS = 0.7;
export const PLACEHOLDER_ICON_LIGHTNESS = 0.55;
export const LINE = { lightness: 0.91, chromaFactor: 0.8 };
export const PLACEHOLDER_BG = { lightness: 0.952, chromaFactor: 0.4 };
export const PLACEHOLDER_BORDER = { lightness: 0.77, chromaFactor: 0.9 };
export const SKELETON = { lightness: 0.94, chromaFactor: 0.5 };
export const TOGGLE_OFF = { lightness: 0.85, chromaFactor: 0.8 };

export const ON_PRIMARY_SOFT = { lightness: 0.93, chromaFactor: 0.3, maxChroma: 0.04 };
export const FOOTER_TEXT = { lightness: 0.88, chromaFactor: 0.25, maxChroma: 0.035 };
export const FOOTER_BASE = { lightness: 0.8, chromaFactor: 0.3, maxChroma: 0.04 };

// A primary with less chroma than this is treated as grey and gets a grey accent.
export const GREY_CHROMA_LIMIT = 0.02;
export const GREY_ACCENT_LIGHTNESS = 0.62;
export const DEFAULT_ACCENT = { lightness: 0.68, minChroma: 0.08, chromaFactor: 1.2, maxChroma: 0.14 };
export const ACCENT_DARK = { maxLightness: 0.5, chromaFactor: 0.75 };
export const ACCENT_LIGHT = { minLightness: 0.8, chromaFactor: 0.7 };
export const ACCENT_ON_DARK_MIN_LIGHTNESS = 0.7;

export const PRIMARY_ADJUSTMENT_REASON = "Darkened so text stays readable on it and in it (4.5:1).";
export const ACCENT_ADJUSTMENT_REASON = "Darkened so focus outlines and underlines stand out on white (3:1).";

const pair = (names: [foreground: string, background: string], minimum: number): ContrastPair => ({
  foreground: `--color-${names[0]}`,
  background: `--color-${names[1]}`,
  minimum,
});

// Design system §16.4 as data. A derived theme passes all of them; pinned values may not.
export const CONTRAST_PAIRS: ContrastPair[] = [
  pair(["on-primary", "primary"], CONTRAST_TEXT),
  pair(["on-primary", "primary-hover"], CONTRAST_TEXT),
  pair(["on-primary-soft", "primary"], CONTRAST_TEXT),
  pair(["footer-text", "primary"], CONTRAST_TEXT),
  pair(["footer-base", "primary"], CONTRAST_TEXT),
  pair(["accent-light", "primary"], CONTRAST_TEXT),
  pair(["accent-on-dark", "primary"], CONTRAST_GRAPHIC),
  pair(["primary", "white"], CONTRAST_TEXT),
  pair(["primary", "tint-1"], CONTRAST_TEXT),
  pair(["primary", "tint-2"], CONTRAST_TEXT),
  pair(["ink", "white"], CONTRAST_STRONG_TEXT),
  pair(["ink-2", "white"], CONTRAST_TEXT),
  pair(["muted", "white"], CONTRAST_TEXT),
  pair(["muted", "tint-1"], CONTRAST_TEXT),
  pair(["muted", "tint-2"], CONTRAST_TEXT),
  pair(["accent", "white"], CONTRAST_GRAPHIC),
  pair(["accent-dark", "white"], CONTRAST_TEXT),
  pair(["accent-dark", "tint-1"], CONTRAST_TEXT),
  pair(["input-border", "white"], CONTRAST_GRAPHIC),
  pair(["placeholder-icon", "placeholder-bg"], CONTRAST_TEXT),
];

// Tokens that also get an "-rgb" triplet for translucent overlays.
export const RGB_TRIPLET_TOKENS = ["--color-primary", "--color-primary-deep"] as const;
