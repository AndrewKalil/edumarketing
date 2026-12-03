export const SCHOOL_BRANDING_TABLE = "school_branding";

export enum SchoolBrandingField {
  BrandPrimary = "brand_primary",
  BrandAccent = "brand_accent",
  ThemeTokens = "theme_tokens",
}

// The three columns that only ever change together.
export const BRAND_COLOUR_FIELDS: string[] = Object.values(SchoolBrandingField);

export const SCHOOL_BRANDING_QUERY_KEYS = {
  bySchool: (schoolId: string) => ["content", "schoolBranding", schoolId],
};
