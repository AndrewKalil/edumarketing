import type { ThemeTokens } from "@edumarketing/domain";

import type { BrandColours, SchoolBrandColours } from "~services";

export interface BrandColoursCardProps {
  branding: SchoolBrandColours;
}

export interface ToBrandChangesOptions {
  schoolId: string;
  colours: BrandColours;
  tokens: ThemeTokens;
}
