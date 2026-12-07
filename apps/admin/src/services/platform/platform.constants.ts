import type { SchoolPlan } from "./platform.types";

export const PLATFORM_QUERY_KEYS = {
  all: ["platform"],
  schools: ["platform", "schools"],
};

export const PLATFORM_SCHOOL_OVERVIEW_RPC = "platform_school_overview";
export const CREATE_SCHOOL_RPC = "create_school";
export const SET_SCHOOL_ACTIVE_RPC = "set_school_active";
export const SCHOOL_DOMAINS_TABLE = "school_domains";

// What the RPCs raise (see backend ticket 31) and Postgres' unique-violation code for a plain insert or update.
export const SLUG_OR_DOMAIN_TAKEN_CODE = "SLUG_OR_DOMAIN_TAKEN";
export const UNIQUE_VIOLATION_CODE = "23505";

export const SLUG_OR_DOMAIN_TAKEN_MESSAGE = "That web address or domain is already in use.";

export const SCHOOL_PLAN_LABELS: Record<SchoolPlan, string> = {
  tier1: "Tier 1 · Managed",
  tier2: "Tier 2 · School-managed",
};

export const SCHOOL_PLANS_IN_ORDER: SchoolPlan[] = ["tier1", "tier2"];

export const DEFAULT_SCHOOL_PLAN: SchoolPlan = "tier2";
