import type { CurrentSchoolYear, StorageUsage } from "~services";

import type { NeedsAttentionKey } from "./NeedsAttention.constants";

// Every input is nullable: `null` means the source is not available (no table yet, or the call failed), and its rule stays off.
export interface NeedsAttentionInputs {
  submittedDraftCount: number | null;
  staleDraftCount: number | null;
  storage: StorageUsage | null;
  // `undefined` = unknown, `null` = the school has no current year.
  currentYear: CurrentSchoolYear | null | undefined;
  unreadMessageCount: number | null;
  isNextLunchWeekMissing: boolean | null;
  incompleteDocumentCount: number | null;
  studentsNeedingConsentCount: number | null;
}

export interface NeedsAttentionContext {
  now: Date;
  timeZone: string;
}

export interface NeedsAttentionItem {
  key: NeedsAttentionKey;
  label: string;
  count: number | null;
  detail: string | null;
}

export interface UseNeedsAttentionOptions {
  schoolId: string | null;
  // Null until the school has loaded.
  timeZone: string | null;
}
