import { PINNED_ACCENT_TOKEN, PINNED_PRIMARY_TOKEN } from "./resolveBrandTheme.constants";
import type { DeriveThemeInput } from "./deriveTheme.types";

const isSameColour = (pinned: string | undefined, chosen: string | null | undefined): boolean =>
  !pinned || pinned.toLowerCase() === chosen?.toLowerCase();

export const hasApprovedPalette = (overrides: Record<string, string> | undefined): boolean =>
  Boolean(overrides?.[PINNED_PRIMARY_TOKEN]);

// The pinned palette belongs to the pinned brand colours: choosing another colour leaves it behind.
export const isApprovedBrand = (input: DeriveThemeInput): boolean =>
  isSameColour(input.overrides?.[PINNED_PRIMARY_TOKEN], input.primary) &&
  isSameColour(input.overrides?.[PINNED_ACCENT_TOKEN], input.accent);

export const getApprovedColours = (
  overrides: Record<string, string> | undefined,
): { primary: string; accent: string | null } | null => {
  const primary = overrides?.[PINNED_PRIMARY_TOKEN];
  return primary ? { primary, accent: overrides?.[PINNED_ACCENT_TOKEN] ?? null } : null;
};
