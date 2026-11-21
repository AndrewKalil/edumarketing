import { useMemo } from "react";
import { skipToken, useQuery } from "@tanstack/react-query";

import { MS_PER_DAY, STALE_DRAFT_DAYS } from "~constants";
import { useDocumentOverlay } from "~hooks";
import {
  DASHBOARD_QUERY_KEYS,
  LUNCH_QUERY_KEYS,
  getCurrentSchoolYear,
  getLunchWeeks,
  getStaleDraftCount,
  getStorageUsage,
  getSubmittedDraftCount,
} from "~services";

import { getNeedsAttention, getNextLunchMonday } from "./NeedsAttention.utils";
import type { NeedsAttentionItem, UseNeedsAttentionOptions } from "./NeedsAttention.types";

// Five small queries. A failed one leaves its input unknown, so its rule stays off instead of breaking the card.
// Messages and student consent have no source yet: their inputs are null.
export const useNeedsAttention = (options: UseNeedsAttentionOptions) => {
  const { schoolId, timeZone } = options;
  const { entries: documentEntries } = useDocumentOverlay();
  const incompleteDocumentCount = documentEntries.filter((entry) => entry.isIncomplete && entry.document.archivedAt === null).length;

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

  // The published weeks tell whether next week's menu exists. Not part of isLoading: the card works without it.
  const lunchWeeks = useQuery({
    queryKey: LUNCH_QUERY_KEYS.weeks(schoolId ?? ""),
    queryFn: schoolId ? () => getLunchWeeks(schoolId) : skipToken,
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
          isNextLunchWeekMissing:
            lunchWeeks.data === undefined
              ? null
              : !lunchWeeks.data.some((week) => week.weekStart === getNextLunchMonday({ now: new Date(), timeZone })),
          incompleteDocumentCount,
          studentsNeedingConsentCount: null,
        },
        { now: new Date(), timeZone },
      ),
    [submitted.data, stale.data, storage.data, currentYear.data, lunchWeeks.data, timeZone, incompleteDocumentCount],
  );

  return { items, isLoading };
};
