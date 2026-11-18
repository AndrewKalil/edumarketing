import { DraftStatus } from "@edumarketing/domain";

export const DASHBOARD_DRAFTS_TABLE = "drafts";
export const DASHBOARD_SCHOOL_YEARS_TABLE = "school_years";
export const DASHBOARD_SCHOOLS_TABLE = "schools";
export const SCHOOL_STORAGE_USAGE_RPC = "school_storage_usage";

export const STALE_DRAFT_STATUSES: `${DraftStatus}`[] = [DraftStatus.Open, DraftStatus.Conflicted];

export const DASHBOARD_QUERY_KEYS = {
  all: ["dashboard"],
  submittedDrafts: (schoolId: string) => ["dashboard", "submittedDrafts", schoolId],
  staleDrafts: (schoolId: string) => ["dashboard", "staleDrafts", schoolId],
  currentYear: (schoolId: string) => ["dashboard", "currentYear", schoolId],
  storage: (schoolId: string) => ["dashboard", "storage", schoolId],
  platform: ["dashboard", "platform"],
};
