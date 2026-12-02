export type ThemeTokenName = `--color-${string}`;

export type ThemeTokens = Record<ThemeTokenName, string>;

export interface DeriveThemeInput {
  primary: string;
  accent?: string | null;
  // Pinned values, platform admin only. Each is still contrast-checked.
  overrides?: Record<string, string>;
}

export interface ThemeAdjustment {
  input: "primary" | "accent";
  from: string;
  to: string;
  reason: string;
  isSevere: boolean;
}

export interface ThemeProblem {
  foreground: ThemeTokenName;
  background: ThemeTokenName;
  ratio: number;
  minimum: number;
}

export interface ThemeResult {
  tokens: ThemeTokens;
  adjustments: ThemeAdjustment[];
  problems: ThemeProblem[];
}

export interface Oklch {
  l: number;
  c: number;
  h: number;
}

export type Rgb = [number, number, number];

export interface ContrastPair {
  foreground: ThemeTokenName;
  background: ThemeTokenName;
  minimum: number;
}

export interface ContrastTarget {
  backgrounds: string[];
  minimum: number;
  // -1 darkens, 1 lightens.
  direction: -1 | 1;
}

export interface SurfaceTints {
  tint: string;
  tintBorder: string;
  tintHover: string;
  surfaceAlt: string;
  surfaceSubtle: string;
}

export interface PrimarySet {
  solved: Oklch;
  primary: string;
  hover: string;
  deep: string;
}

export interface AccentSetInput {
  accent: string | null;
  primaryLch: Oklch;
  primary: string;
  tint: string;
}

export interface AntdThemeConfig {
  token: Record<string, string>;
}
