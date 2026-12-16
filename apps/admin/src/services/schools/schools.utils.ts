import type { TenantProviderProps } from "@kalortech/shared-components";

import type { School, SchoolBranding, SchoolBrandingRow, SchoolRow } from "./schools.types";

export const toTenantConfig = (
  school: School,
): NonNullable<TenantProviderProps["tenant"]> => ({
  id: school.id,
  name: school.name,
  slug: school.slug,
  isActive: school.isActive,
});

const toSchoolBranding = (row: SchoolBrandingRow): SchoolBranding => ({
  brandPrimary: row.brand_primary,
  brandAccent: row.brand_accent,
  themeTokens: row.theme_tokens,
  themeOverrides: row.theme_overrides,
  wordmarkLine1: row.wordmark_line1,
  wordmarkLine2: row.wordmark_line2,
  crestPath: row.crest?.path ?? null,
});

export const toSchool = (row: SchoolRow): School => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  shortName: row.short_name,
  isActive: row.is_active,
  plan: row.plan,
  timezone: row.timezone,
  schoolBranding: row.school_branding ? toSchoolBranding(row.school_branding) : null,
  primaryHostname: row.school_domains.find((domain) => domain.is_primary)?.hostname ?? null,
});
