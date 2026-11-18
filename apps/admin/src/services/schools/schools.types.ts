import type { ThemeConfig } from "antd";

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
  themeTokens: NonNullable<ThemeConfig["token"]>;
  wordmarkLine1: string;
  wordmarkLine2: string | null;
}

export interface School extends SchoolSummary {
  plan: string;
  timezone: string;
  schoolBranding: SchoolBranding | null;
}
