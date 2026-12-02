import {
  ACCENT_ADJUSTMENT_REASON,
  CONTRAST_PAIRS,
  PRIMARY_ADJUSTMENT_REASON,
  RGB_TRIPLET_TOKENS,
  SEVERE_ADJUSTMENT_LIGHTNESS,
  WHITE,
} from "./deriveTheme.constants";
import {
  deriveAccent,
  deriveNeutrals,
  deriveOnPrimary,
  derivePrimary,
  deriveTints,
  getContrastRatio,
  hexToRgb,
  normaliseHex,
  rgbToOklch,
  toRgbTriplet,
} from "./deriveTheme.utils";
import type { DeriveThemeInput, ThemeAdjustment, ThemeProblem, ThemeResult, ThemeTokens } from "./deriveTheme.types";

// The contrast pairs that fail (design system §16.4). Empty when all pass.
export const validateTheme = (tokens: ThemeTokens): ThemeProblem[] =>
  CONTRAST_PAIRS.map((pair) => ({
    ...pair,
    ratio: Number(getContrastRatio(tokens[pair.foreground], tokens[pair.background]).toFixed(2)),
  })).filter((pair) => pair.ratio < pair.minimum);

const applyOverrides = (tokens: ThemeTokens, overrides: Record<string, string> | undefined): ThemeTokens => {
  if (!overrides) return tokens;
  const result: ThemeTokens = { ...tokens, ...overrides };
  RGB_TRIPLET_TOKENS.forEach((name) => {
    if (overrides[name]) result[`${name}-rgb`] = toRgbTriplet(overrides[name]);
  });
  return result;
};

// Port of design-reference/assets/theme.js: same order, same numbers, same output.
export const deriveTheme = (input: DeriveThemeInput): ThemeResult => {
  const brand = rgbToOklch(hexToRgb(input.primary));
  const accentInput = input.accent ?? null;
  const tints = deriveTints(brand);
  const primarySet = derivePrimary(brand, tints);
  const accent = deriveAccent({ accent: accentInput, primaryLch: brand, primary: primarySet.primary, tint: tints.tint });
  const adjustments: ThemeAdjustment[] = [];

  if (primarySet.primary !== normaliseHex(input.primary)) {
    adjustments.push({
      input: "primary",
      from: input.primary,
      to: primarySet.primary,
      reason: PRIMARY_ADJUSTMENT_REASON,
      isSevere: brand.l - primarySet.solved.l > SEVERE_ADJUSTMENT_LIGHTNESS,
    });
  }
  if (accentInput && accent["--color-accent"] !== normaliseHex(accentInput)) {
    adjustments.push({
      input: "accent",
      from: accentInput,
      to: accent["--color-accent"],
      reason: ACCENT_ADJUSTMENT_REASON,
      isSevere: false,
    });
  }

  const tokens = applyOverrides(
    {
      "--color-primary": primarySet.primary,
      "--color-primary-hover": primarySet.hover,
      "--color-primary-deep": primarySet.deep,
      "--color-primary-rgb": toRgbTriplet(primarySet.primary),
      "--color-primary-deep-rgb": toRgbTriplet(primarySet.deep),
      ...deriveOnPrimary(brand, primarySet),
      ...accent,
      "--color-tint-1": tints.tint,
      "--color-tint-1-border": tints.tintBorder,
      "--color-tint-hover": tints.tintHover,
      "--color-tint-2": tints.surfaceAlt,
      "--color-surface-subtle": tints.surfaceSubtle,
      ...deriveNeutrals(brand, tints),
      "--color-white": WHITE,
    },
    input.overrides,
  );

  return { tokens, adjustments, problems: validateTheme(tokens) };
};
