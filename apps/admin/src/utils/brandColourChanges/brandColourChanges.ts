import type { DraftChange } from "@edumarketing/domain";

import { BRAND_COLOUR_FIELDS, SCHOOL_BRANDING_TABLE, SchoolBrandingField } from "~services";

export const isBrandColourChange = (change: DraftChange): boolean =>
  change.tableName === SCHOOL_BRANDING_TABLE && change.field !== null && BRAND_COLOUR_FIELDS.includes(change.field);

// The generated tokens are saved with the colours but never shown to people.
export const isHiddenChange = (change: DraftChange): boolean =>
  change.tableName === SCHOOL_BRANDING_TABLE && change.field === `${SchoolBrandingField.ThemeTokens}`;
