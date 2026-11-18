import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import {
  DASHBOARD_DRAFTS_TABLE,
  DASHBOARD_SCHOOL_YEARS_TABLE,
  DASHBOARD_SCHOOLS_TABLE,
  SCHOOL_STORAGE_USAGE_RPC,
  STALE_DRAFT_STATUSES,
} from "./dashboard.constants";
import type { CurrentSchoolYear, PlatformSchoolOverview, StorageUsage } from "./dashboard.types";

const COUNT_OPTIONS = { count: "exact", head: true } as const;

const throwOnError = (error: { message: string } | null): void => {
  if (error) throw new Error(error.message);
};

// Drafts of everyone in the school: RLS lets school admins read them all.
export const getSubmittedDraftCount = async (schoolId: string): Promise<number> => {
  const { count, error } = await supabase
    .from(DASHBOARD_DRAFTS_TABLE)
    .select("id", COUNT_OPTIONS)
    .eq("school_id", schoolId)
    .eq("status", "submitted");
  throwOnError(error);
  return count ?? 0;
};

export const getStaleDraftCount = async (options: { schoolId: string; olderThan: string }): Promise<number> => {
  const { schoolId, olderThan } = options;
  const { count, error } = await supabase
    .from(DASHBOARD_DRAFTS_TABLE)
    .select("id", COUNT_OPTIONS)
    .eq("school_id", schoolId)
    .in("status", STALE_DRAFT_STATUSES)
    .lt("created_at", olderThan);
  throwOnError(error);
  return count ?? 0;
};

export const getCurrentSchoolYear = (schoolId: string): Promise<CurrentSchoolYear | null> =>
  executeQuery<CurrentSchoolYear | null>(
    supabase
      .from(DASHBOARD_SCHOOL_YEARS_TABLE)
      .select("id, label, ends_on")
      .eq("school_id", schoolId)
      .eq("is_current", true)
      .maybeSingle(),
  );

export const getStorageUsage = async (schoolId: string): Promise<StorageUsage> => {
  const rows = await executeQuery<StorageUsage[]>(supabase.rpc(SCHOOL_STORAGE_USAGE_RPC, { p_school: schoolId }));
  const [usage] = rows;
  if (!usage) throw new Error("No storage usage returned");
  return usage;
};

// One storage call per school: a failure for one school only blanks that school.
export const getPlatformOverview = async (): Promise<PlatformSchoolOverview[]> => {
  const schools = await executeQuery<Omit<PlatformSchoolOverview, "storage">[]>(
    supabase.from(DASHBOARD_SCHOOLS_TABLE).select("id, name, plan, is_active").order("name"),
  );
  return Promise.all(
    schools.map(async (school) => {
      const storage = await getStorageUsage(school.id).catch(() => null);
      return { ...school, storage };
    }),
  );
};
