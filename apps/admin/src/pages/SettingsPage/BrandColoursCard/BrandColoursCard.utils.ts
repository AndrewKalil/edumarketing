import { ChangeOp, resolveBrandTheme } from "@edumarketing/domain";
import type { ThemeResult } from "@edumarketing/domain";

import { SCHOOL_BRANDING_TABLE, SchoolBrandingField } from "~services";
import type { BrandColours, DraftChangeInput } from "~services";

import type { ToBrandChangesOptions } from "./BrandColoursCard.types";

export const resolveColours = (colours: BrandColours, overrides: Record<string, string>): ThemeResult =>
  resolveBrandTheme({ primary: colours.primary, accent: colours.accent, overrides });

// What gets saved: the chosen colours, darkened where the theme had to adjust them.
export const toSavedColours = (colours: BrandColours, theme: ThemeResult): BrandColours => {
  const adjusted = (input: "primary" | "accent"): string | undefined =>
    theme.adjustments.find((adjustment) => adjustment.input === input)?.to;
  return {
    primary: adjusted("primary") ?? colours.primary,
    accent: colours.accent === null ? null : (adjusted("accent") ?? colours.accent),
  };
};

export const toBrandChanges = (options: ToBrandChangesOptions): DraftChangeInput[] => {
  const { schoolId, colours, tokens } = options;
  const toChange = (field: SchoolBrandingField, value: DraftChangeInput["value"]): DraftChangeInput => ({
    op: ChangeOp.Update,
    tableName: SCHOOL_BRANDING_TABLE,
    rowId: schoolId,
    field,
    value,
  });
  return [
    toChange(SchoolBrandingField.BrandPrimary, colours.primary),
    toChange(SchoolBrandingField.BrandAccent, colours.accent),
    toChange(SchoolBrandingField.ThemeTokens, tokens),
  ];
};
