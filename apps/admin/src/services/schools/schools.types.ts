export interface SchoolSummary {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  isActive: boolean;
}

export interface SchoolBranding {
  brandPrimary: string;
  brandAccent: string | null;
  themeTokens: Record<string, string>;
  themeOverrides: Record<string, string>;
  wordmarkLine1: string;
  wordmarkLine2: string | null;
  crestPath: string | null;
}

export interface School extends SchoolSummary {
  plan: string;
  timezone: string;
  schoolBranding: SchoolBranding | null;
  primaryHostname: string | null;
}

export interface SchoolBrandingRow {
  brand_primary: string;
  brand_accent: string | null;
  theme_tokens: Record<string, string>;
  theme_overrides: Record<string, string>;
  wordmark_line1: string;
  wordmark_line2: string | null;
  crest: { path: string } | null;
}

export interface SchoolRow {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  is_active: boolean;
  plan: string;
  timezone: string;
  school_branding: SchoolBrandingRow | null;
  school_domains: { hostname: string; is_primary: boolean }[];
}
