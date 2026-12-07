import type { SchoolPlan } from "~services";

export enum CreateSchoolStep {
  Details = 0,
  Brand = 1,
  FirstAdmin = 2,
  Confirm = 3,
}

export interface CreateSchoolFormValues {
  name: string;
  shortName: string;
  slug: string;
  plan: SchoolPlan;
  timezone: string;
  hostname: string;
  brandPrimary: string;
  // Empty means no accent colour.
  brandAccent: string;
  wordmarkLine1: string;
  wordmarkLine2: string;
  adminEmail: string;
  adminName: string;
  yearLabel: string;
  yearStartsOn: string;
  yearEndsOn: string;
}

export type CreateSchoolErrors = Partial<Record<keyof CreateSchoolFormValues, string>>;

// What the success screen needs once the school exists.
export interface CreateSchoolResult {
  schoolSlug: string;
  schoolName: string;
  hostname: string | null;
  isInviteSent: boolean;
}

export interface ValidateCreateSchoolStepOptions {
  step: CreateSchoolStep;
  values: CreateSchoolFormValues;
}

export interface SuggestedSchoolYear {
  label: string;
  startsOn: string;
  endsOn: string;
}
