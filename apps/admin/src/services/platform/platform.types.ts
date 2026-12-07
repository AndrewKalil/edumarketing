import type { Database } from "@edumarketing/backend/types";

export type CreateSchoolRpcArgs = Database["public"]["Functions"]["create_school"]["Args"];

export type SchoolPlan = Database["public"]["Enums"]["school_plan"];

// One row of platform_school_overview(), camelized.
export interface PlatformSchool {
  schoolId: string;
  slug: string;
  name: string;
  plan: SchoolPlan;
  isActive: boolean;
  primaryHostname: string | null;
  bytesUsed: number;
  memberCount: number;
  lastPublishAt: string | null;
}

export interface CreateSchoolInput {
  slug: string;
  name: string;
  shortName: string;
  plan: SchoolPlan;
  timezone: string;
  hostname: string | null;
  brandPrimary: string;
  brandAccent: string | null;
  themeTokens: Record<string, string>;
  wordmarkLine1: string;
  wordmarkLine2: string | null;
  yearLabel: string;
  yearStartsOn: string;
  yearEndsOn: string;
}

export interface SchoolAvailabilityInput {
  slug: string;
  hostname: string | null;
}

export interface SchoolAvailability {
  isSlugTaken: boolean;
  isHostnameTaken: boolean;
}

export interface SetSchoolActiveInput {
  schoolId: string;
  isActive: boolean;
}

export interface SetSchoolPlanInput {
  schoolId: string;
  plan: SchoolPlan;
}

export interface SetPrimaryHostnameInput {
  schoolId: string;
  currentHostname: string | null;
  hostname: string;
}
