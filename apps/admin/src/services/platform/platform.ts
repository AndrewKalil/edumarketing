import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";
import { SCHOOLS_TABLE } from "~services";

import {
  CREATE_SCHOOL_RPC,
  PLATFORM_SCHOOL_OVERVIEW_RPC,
  SCHOOL_DOMAINS_TABLE,
  SET_SCHOOL_ACTIVE_RPC,
  SLUG_OR_DOMAIN_TAKEN_CODE,
  SLUG_OR_DOMAIN_TAKEN_MESSAGE,
  UNIQUE_VIOLATION_CODE,
} from "./platform.constants";
import type {
  CreateSchoolInput,
  CreateSchoolRpcArgs,
  PlatformSchool,
  SchoolAvailability,
  SchoolAvailabilityInput,
  SetPrimaryHostnameInput,
  SetSchoolActiveInput,
  SetSchoolPlanInput,
} from "./platform.types";



export class SchoolTakenError extends Error {
  constructor() {
    super(SLUG_OR_DOMAIN_TAKEN_MESSAGE);
    this.name = "SchoolTakenError";
  }
}

export const getPlatformSchools = (): Promise<PlatformSchool[]> =>
  executeQuery<PlatformSchool[]>(supabase.rpc(PLATFORM_SCHOOL_OVERVIEW_RPC));

// Pre-check so the wizard can put the error on the right field; create_school still guards the race.
export const checkSchoolAvailability = async (input: SchoolAvailabilityInput): Promise<SchoolAvailability> => {
  const { slug, hostname } = input;
  const [slugResult, hostnameResult] = await Promise.all([
    supabase.from(SCHOOLS_TABLE).select("id", { count: "exact", head: true }).eq("slug", slug),
    hostname
      ? supabase.from(SCHOOL_DOMAINS_TABLE).select("hostname", { count: "exact", head: true }).eq("hostname", hostname)
      : Promise.resolve({ count: 0, error: null }),
  ]);
  if (slugResult.error) throw new Error(slugResult.error.message);
  if (hostnameResult.error) throw new Error(hostnameResult.error.message);
  return { isSlugTaken: (slugResult.count ?? 0) > 0, isHostnameTaken: (hostnameResult.count ?? 0) > 0 };
};

// Returns the new school's id. Platform writes are direct, not drafts.
export const createSchool = async (input: CreateSchoolInput): Promise<string> => {
  // The generated types list every argument as required; the three optional ones are sent as null.
  const args = {
    p_slug: input.slug,
    p_name: input.name,
    p_short_name: input.shortName,
    p_plan: input.plan,
    p_timezone: input.timezone,
    p_hostname: input.hostname,
    p_brand_primary: input.brandPrimary,
    p_brand_accent: input.brandAccent,
    p_theme_tokens: input.themeTokens,
    p_wordmark_line1: input.wordmarkLine1,
    p_wordmark_line2: input.wordmarkLine2,
    p_year_label: input.yearLabel,
    p_year_starts_on: input.yearStartsOn,
    p_year_ends_on: input.yearEndsOn,
  };
  const { data, error } = await supabase.rpc(CREATE_SCHOOL_RPC, args as unknown as CreateSchoolRpcArgs);
  if (error) {
    if (error.message === SLUG_OR_DOMAIN_TAKEN_CODE) throw new SchoolTakenError();
    throw new Error(error.message);
  }
  return data;
};

export const setSchoolActive = async (input: SetSchoolActiveInput): Promise<void> => {
  const { error } = await supabase.rpc(SET_SCHOOL_ACTIVE_RPC, { p_school: input.schoolId, p_active: input.isActive });
  if (error) throw new Error(error.message);
};

export const setSchoolPlan = async (input: SetSchoolPlanInput): Promise<void> => {
  const { error } = await supabase.from(SCHOOLS_TABLE).update({ plan: input.plan }).eq("id", input.schoolId);
  if (error) throw new Error(error.message);
};

// Replaces the primary hostname, or adds the first one.
export const setPrimaryHostname = async (input: SetPrimaryHostnameInput): Promise<void> => {
  const { schoolId, currentHostname, hostname } = input;
  const { error } = currentHostname
    ? await supabase.from(SCHOOL_DOMAINS_TABLE).update({ hostname }).eq("hostname", currentHostname)
    : await supabase.from(SCHOOL_DOMAINS_TABLE).insert({ hostname, school_id: schoolId, is_primary: true });
  if (!error) return;
  if (error.code === UNIQUE_VIOLATION_CODE) throw new SchoolTakenError();
  throw new Error(error.message);
};
