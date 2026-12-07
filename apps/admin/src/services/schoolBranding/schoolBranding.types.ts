export interface BrandColours {
  primary: string;
  accent: string | null;
}

export interface SchoolBrandColours {
  schoolId: string;
  brandPrimary: string;
  brandAccent: string | null;
  // Pinned approved palette; keys are CSS variable names.
  themeOverrides: Record<string, string>;
  crestMediaId: string | null;
}

export interface SchoolBrandColoursRow {
  school_id: string;
  brand_primary: string;
  brand_accent: string | null;
  theme_overrides: Record<string, string>;
  crest_media_id: string | null;
}
