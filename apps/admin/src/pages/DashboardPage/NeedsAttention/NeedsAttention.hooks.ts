import { useMemo } from "react";
import { skipToken, useQuery } from "@tanstack/react-query";

import {
  DASHBOARD_QUERY_KEYS,
  getCurrentSchoolYear,
  getStaleDraftCount,
  getStorageUsage,
  getSubmittedDraftCount,
} from "~services";

import { MS_PER_DAY, STALE_DRAFT_DAYS } from "./NeedsAttention.constants";
import { getNeedsAttention } from "./NeedsAttention.utils";
import type { NeedsAttentionItem, UseNeedsAttentionOptions } from "./NeedsAttention.types";

// Four small queries. A failed one leaves its input unknown, so its rule stays off instead of breaking the card.
// Messages, next week's lunch and student consent have no source yet: their inputs are null.
export const useNeedsAttention = (options: UseNeedsAttentionOptions) => {
  const { schoolId, timeZone } = options;

  const submitted = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.submittedDrafts(schoolId ?? ""),
    queryFn: schoolId ? () => getSubmittedDraftCount(schoolId) : skipToken,
  });
  const stale = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.staleDrafts(schoolId ?? ""),
    queryFn: schoolId
      ? () =>
          getStaleDraftCount({
            schoolId,
            olderThan: new Date(Date.now() - STALE_DRAFT_DAYS * MS_PER_DAY).toISOString(),
          })
      : skipToken,
  });
  const currentYear = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.currentYear(schoolId ?? ""),
    queryFn: schoolId ? () => getCurrentSchoolYear(schoolId) : skipToken,
  });
  const storage = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.storage(schoolId ?? ""),
    queryFn: schoolId ? () => getStorageUsage(schoolId) : skipToken,
  });

  const isLoading = timeZone === null || submitted.isLoading || stale.isLoading || currentYear.isLoading || storage.isLoading;

  const items = useMemo<NeedsAttentionItem[]>(
    () =>
      timeZone === null
        ? []
        : getNeedsAttention(
        {
          submittedDraftCount: submitted.data ?? null,
          staleDraftCount: stale.data ?? null,
          storage: storage.data ?? null,
          currentYear: currentYear.data,
          unreadMessageCount: null,
          isNextLunchWeekMissing: null,
          studentsNeedingConsentCount: null,
        },
        { now: new Date(), timeZone },
      ),
    [submitted.data, stale.data, storage.data, currentYear.data, timeZone],
  );

  return { items, isLoading };
};
