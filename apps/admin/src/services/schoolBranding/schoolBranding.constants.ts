export const SCHOOL_BRANDING_TABLE = "school_branding";

export enum SchoolBrandingField {
  BrandPrimary = "brand_primary",
  BrandAccent = "brand_accent",
  ThemeTokens = "theme_tokens",
}

// Changes on its own, so it is not one of the colour columns below.
export const SCHOOL_BRANDING_CREST_FIELD = "crest_media_id";

// The three columns that only ever change together.
export const BRAND_COLOUR_FIELDS: string[] = Object.values(SchoolBrandingField);

export const SCHOOL_BRANDING_QUERY_KEYS = {
  bySchool: (schoolId: string) => ["content", "schoolBranding", schoolId],
};
