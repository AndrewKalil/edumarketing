import {
  ACCENT_DARK,
  ACCENT_LIGHT,
  ACCENT_ON_DARK_MIN_LIGHTNESS,
  ACCENT_TEXT_BACKGROUND,
  CONTRAST_GRAPHIC,
  CONTRAST_STRONG_TEXT,
  CONTRAST_TEXT,
  DEFAULT_ACCENT,
  FOOTER_BASE,
  FOOTER_TEXT,
  GAMUT_CHROMA_FACTOR,
  GAMUT_STEP_LIMIT,
  GAMUT_TOLERANCE,
  GREY_ACCENT_LIGHTNESS,
  GREY_CHROMA_LIMIT,
  INK_2_LIGHTNESS,
  INK_LIGHTNESS,
  INPUT_BORDER_LIGHTNESS,
  LIGHTNESS_STEP,
  LIGHTNESS_STEP_LIMIT,
  LINE,
  MUTED_LIGHTNESS,
  NEUTRAL_CHROMA,
  ON_PRIMARY_SOFT,
  PLACEHOLDER_BG,
  PLACEHOLDER_BORDER,
  PLACEHOLDER_ICON_LIGHTNESS,
  PRIMARY_DEEP_CHROMA_FACTOR,
  PRIMARY_DEEP_LIGHTNESS_FACTOR,
  PRIMARY_DEEP_MIN_LIGHTNESS,
  PRIMARY_HOVER_CHROMA_FACTOR,
  PRIMARY_HOVER_LIGHTNESS_DELTA,
  PRIMARY_HOVER_MIN_LIGHTNESS,
  SKELETON,
  SURFACE_SUBTLE,
  TINT_1,
  TINT_1_BORDER,
  TINT_2,
  TINT_HOVER,
  TOGGLE_OFF,
  WHITE,
} from "./deriveTheme.constants";
import type {
  AccentSetInput,
  ContrastTarget,
  Oklch,
  PrimarySet,
  Rgb,
  SurfaceTints,
  ThemeTokens,
} from "./deriveTheme.types";

const clampUnit = (value: number): number => Math.min(1, Math.max(0, value));

export const hexToRgb = (hex: string): Rgb => {
  let digits = hex.trim().replace("#", "");
  if (digits.length === 3) digits = digits.split("").map((digit) => digit + digit).join("");
  if (!/^[0-9a-f]{6}$/i.test(digits)) throw new Error(`Invalid hex colour: ${hex}`);
  return [0, 2, 4].map((start) => parseInt(digits.slice(start, start + 2), 16) / 255) as Rgb;
};

const rgbToHex = (rgb: number[]): string =>
  `#${rgb.map((channel) => Math.round(clampUnit(channel) * 255).toString(16).padStart(2, "0")).join("")}`;

const toLinear = (channel: number): number =>
  channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);

const fromLinear = (channel: number): number =>
  channel <= 0.0031308 ? 12.92 * channel : 1.055 * Math.pow(channel, 1 / 2.4) - 0.055;

// sRGB <-> OKLab <-> OKLCH, matrices from the OKLab definition.
export const rgbToOklch = (rgb: Rgb): Oklch => {
  const [r, g, b] = rgb.map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const lightness = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const labB = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const hue = (Math.atan2(labB, a) * 180) / Math.PI;
  return { l: lightness, c: Math.hypot(a, labB), h: hue < 0 ? hue + 360 : hue };
};

const oklchToRgbUnbounded = (colour: Oklch): number[] => {
  const { l, c, h } = colour;
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const long = Math.pow(l + 0.3963377774 * a + 0.2158037573 * b, 3);
  const medium = Math.pow(l - 0.1055613458 * a - 0.0638541728 * b, 3);
  const short = Math.pow(l - 0.0894841775 * a - 1.291485548 * b, 3);
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ].map(fromLinear);
};

// Out-of-gamut colours are mapped by reducing chroma at fixed lightness and hue until they fit in sRGB.
const oklchToRgb = (colour: Oklch): number[] => {
  let chroma = colour.c;
  for (let step = 0; step < GAMUT_STEP_LIMIT; step += 1) {
    const rgb = oklchToRgbUnbounded({ ...colour, c: chroma });
    if (rgb.every((channel) => channel >= -GAMUT_TOLERANCE && channel <= 1 + GAMUT_TOLERANCE)) return rgb;
    chroma *= GAMUT_CHROMA_FACTOR;
  }
  return oklchToRgbUnbounded({ ...colour, c: 0 });
};

export const oklchToHex = (colour: Oklch): string => rgbToHex(oklchToRgb(colour));

const getLuminance = (hex: string): number => {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const getContrastRatio = (first: string, second: string): number => {
  const a = getLuminance(first);
  const b = getLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

// Moves lightness until the colour passes against every background. Hue and chroma are kept.
const ensureContrast = (colour: Oklch, target: ContrastTarget): Oklch => {
  const { backgrounds, minimum, direction } = target;
  const result = { ...colour };
  for (let step = 0; step < LIGHTNESS_STEP_LIMIT; step += 1) {
    const hex = oklchToHex(result);
    if (backgrounds.every((background) => getContrastRatio(hex, background) >= minimum)) return result;
    result.l = clampUnit(result.l + LIGHTNESS_STEP * direction);
  }
  return result;
};

export const toRgbTriplet = (hex: string): string =>
  hexToRgb(hex)
    .map((channel) => Math.round(channel * 255))
    .join(" ");

export const normaliseHex = (hex: string): string => rgbToHex(hexToRgb(hex));

// Brand-tinted surfaces depend only on the hue, so they come first.
export const deriveTints = (brand: Oklch): SurfaceTints => {
  const surface = (spec: { lightness: number; chromaFactor: number; maxChroma: number }): string =>
    oklchToHex({ l: spec.lightness, c: Math.min(brand.c * spec.chromaFactor, spec.maxChroma), h: brand.h });
  return {
    tint: surface(TINT_1),
    tintBorder: surface(TINT_1_BORDER),
    tintHover: surface(TINT_HOVER),
    surfaceAlt: surface(TINT_2),
    surfaceSubtle: surface(SURFACE_SUBTLE),
  };
};

export const derivePrimary = (brand: Oklch, tints: SurfaceTints): PrimarySet => {
  const solved = ensureContrast(brand, {
    backgrounds: [WHITE, tints.tint, tints.surfaceAlt],
    minimum: CONTRAST_TEXT,
    direction: -1,
  });
  const hover = oklchToHex({
    l: Math.max(PRIMARY_HOVER_MIN_LIGHTNESS, solved.l - PRIMARY_HOVER_LIGHTNESS_DELTA),
    c: solved.c * PRIMARY_HOVER_CHROMA_FACTOR,
    h: brand.h,
  });
  const deep = oklchToHex({
    l: Math.max(PRIMARY_DEEP_MIN_LIGHTNESS, solved.l * PRIMARY_DEEP_LIGHTNESS_FACTOR),
    c: solved.c * PRIMARY_DEEP_CHROMA_FACTOR,
    h: brand.h,
  });
  return { solved, primary: oklchToHex(solved), hover, deep };
};

// Greys lightly tinted with the brand hue so they feel related to the brand.
export const deriveNeutrals = (brand: Oklch, tints: SurfaceTints): ThemeTokens => {
  const chroma = Math.min(brand.c * NEUTRAL_CHROMA.factor, NEUTRAL_CHROMA.max);
  const onLight = [WHITE, tints.tint, tints.surfaceAlt];
  const text = (lightness: number, minimum: number): string =>
    oklchToHex(ensureContrast({ l: lightness, c: chroma, h: brand.h }, { backgrounds: onLight, minimum, direction: -1 }));
  const flat = (spec: { lightness: number; chromaFactor: number }): string =>
    oklchToHex({ l: spec.lightness, c: chroma * spec.chromaFactor, h: brand.h });
  const placeholderBg = flat(PLACEHOLDER_BG);
  const inputBorder = oklchToHex(
    ensureContrast(
      { l: INPUT_BORDER_LIGHTNESS, c: chroma, h: brand.h },
      { backgrounds: [WHITE], minimum: CONTRAST_GRAPHIC, direction: -1 },
    ),
  );
  const placeholderIcon = oklchToHex(
    ensureContrast(
      { l: PLACEHOLDER_ICON_LIGHTNESS, c: chroma, h: brand.h },
      { backgrounds: [placeholderBg], minimum: CONTRAST_TEXT, direction: -1 },
    ),
  );
  return {
    "--color-ink": text(INK_LIGHTNESS, CONTRAST_STRONG_TEXT),
    "--color-ink-2": text(INK_2_LIGHTNESS, CONTRAST_STRONG_TEXT),
    "--color-muted": text(MUTED_LIGHTNESS, CONTRAST_TEXT),
    "--color-line": flat(LINE),
    "--color-input-border": inputBorder,
    "--color-placeholder-bg": placeholderBg,
    "--color-placeholder-border": flat(PLACEHOLDER_BORDER),
    "--color-placeholder-icon": placeholderIcon,
    "--color-skeleton": flat(SKELETON),
    "--color-toggle-off": flat(TOGGLE_OFF),
  };
};

export const deriveOnPrimary = (brand: Oklch, set: PrimarySet): ThemeTokens => {
  const light = (
    spec: { lightness: number; chromaFactor: number; maxChroma: number },
    backgrounds: string[],
  ): string =>
    oklchToHex(
      ensureContrast(
        { l: spec.lightness, c: Math.min(brand.c * spec.chromaFactor, spec.maxChroma), h: brand.h },
        { backgrounds, minimum: CONTRAST_TEXT, direction: 1 },
      ),
    );
  return {
    "--color-on-primary": WHITE,
    "--color-on-primary-soft": light(ON_PRIMARY_SOFT, [set.primary, set.deep]),
    "--color-footer-text": light(FOOTER_TEXT, [set.primary]),
    "--color-footer-base": light(FOOTER_BASE, [set.primary]),
  };
};

// Without a school accent: a livelier tone of the primary hue; near-grey primaries get grey, never a random hue.
const getAccentSource = (accent: string | null, brand: Oklch): Oklch => {
  if (accent) return rgbToOklch(hexToRgb(accent));
  if (brand.c < GREY_CHROMA_LIMIT) return { l: GREY_ACCENT_LIGHTNESS, c: 0, h: 0 };
  const chroma = Math.min(Math.max(brand.c, DEFAULT_ACCENT.minChroma) * DEFAULT_ACCENT.chromaFactor, DEFAULT_ACCENT.maxChroma);
  return { l: DEFAULT_ACCENT.lightness, c: chroma, h: brand.h };
};

export const deriveAccent = (input: AccentSetInput): ThemeTokens => {
  const { accent, primaryLch, primary, tint } = input;
  const source = getAccentSource(accent, primaryLch);
  const solve = (colour: Oklch, target: ContrastTarget): string => oklchToHex(ensureContrast(colour, target));
  return {
    // Decorative: focus outline, underlines, large numbers.
    "--color-accent": solve(source, { backgrounds: [WHITE], minimum: CONTRAST_GRAPHIC, direction: -1 }),
    // Small text on light backgrounds.
    "--color-accent-dark": solve(
      { l: Math.min(source.l, ACCENT_DARK.maxLightness), c: source.c * ACCENT_DARK.chromaFactor, h: source.h },
      { backgrounds: [WHITE, tint, ACCENT_TEXT_BACKGROUND], minimum: CONTRAST_TEXT, direction: -1 },
    ),
    // Small text on primary.
    "--color-accent-light": solve(
      { l: Math.max(source.l, ACCENT_LIGHT.minLightness), c: source.c * ACCENT_LIGHT.chromaFactor, h: source.h },
      { backgrounds: [primary], minimum: CONTRAST_TEXT, direction: 1 },
    ),
    // Focus ring on dark surfaces.
    "--color-accent-on-dark": solve(
      { l: Math.max(source.l, ACCENT_ON_DARK_MIN_LIGHTNESS), c: source.c, h: source.h },
      { backgrounds: [primary], minimum: CONTRAST_GRAPHIC, direction: 1 },
    ),
  };
};
