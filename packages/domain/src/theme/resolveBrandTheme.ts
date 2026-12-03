import { deriveTheme } from "./deriveTheme";
import { hasApprovedPalette, isApprovedBrand } from "./resolveBrandTheme.utils";
import type { DeriveThemeInput, ThemeResult } from "./deriveTheme.types";

// Admin and website both go through here, so they agree on when the approved palette applies.
export const resolveBrandTheme = (input: DeriveThemeInput): ThemeResult => {
  const isApproved = isApprovedBrand(input);
  const result = deriveTheme({ ...input, overrides: isApproved ? input.overrides : undefined });
  // Approved colours are used exactly as pinned, so nothing was adjusted.
  return isApproved && hasApprovedPalette(input.overrides) ? { ...result, adjustments: [] } : result;
};
