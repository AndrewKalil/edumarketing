import { useMemo } from "react";
import { PersonCategory } from "@edumarketing/domain";
import { skipToken, useQuery } from "@tanstack/react-query";

import { MS_PER_DAY, STALE_DRAFT_DAYS } from "~constants";
import { useDocumentOverlay, useUnreadMessageCount } from "~hooks";
import { useOverlayRows } from "~providers";
import {
  DASHBOARD_QUERY_KEYS,
  LUNCH_QUERY_KEYS,
  PEOPLE_QUERY_KEYS,
  PEOPLE_TABLE,
  getCurrentSchoolYear,
  getLunchWeeks,
  getPeople,
  getStaleDraftCount,
  getStorageUsage,
  getSubmittedDraftCount,
} from "~services";
import type { Person } from "~services";

import { getNeedsAttention, getNextLunchMonday } from "./NeedsAttention.utils";
import type { NeedsAttentionItem, UseNeedsAttentionOptions } from "./NeedsAttention.types";

// Five small queries. A failed one leaves its input unknown, so its rule stays off instead of breaking the card.
export const useNeedsAttention = (options: UseNeedsAttentionOptions) => {
  const { schoolId, timeZone } = options;
  const unreadMessageCount = useUnreadMessageCount();
  const { entries: documentEntries } = useDocumentOverlay();
  const incompleteDocumentCount = documentEntries.filter((entry) => entry.isIncomplete && entry.document.archivedAt === null).length;

  // Students of the current year with no consent recorded, counting my draft as well as what is live.
  const livePeople = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId ?? ""),
    queryFn: schoolId ? () => getPeople(schoolId) : skipToken,
  });
  const peopleRows = useOverlayRows<Person>({ liveRows: livePeople.data ?? [], tableName: PEOPLE_TABLE, keyField: "id" });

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

  const studentsNeedingConsentCount = useMemo(() => {
    if (livePeople.data === undefined || !currentYear.data) return null;
    const currentYearId = currentYear.data.id;
    return peopleRows.filter(
      (peopleRow) =>
        peopleRow.row.category === PersonCategory.Student &&
        peopleRow.row.schoolYearId === currentYearId &&
        (peopleRow.row.consentRecordedAt ?? null) === null &&
        (peopleRow.row.archivedAt ?? null) === null,
    ).length;
  }, [livePeople.data, currentYear.data, peopleRows]);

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
          unreadMessageCount: unreadMessageCount ?? null,
          isNextLunchWeekMissing:
            lunchWeeks.data === undefined
              ? null
              : !lunchWeeks.data.some((week) => week.weekStart === getNextLunchMonday({ now: new Date(), timeZone })),
          incompleteDocumentCount,
          studentsNeedingConsentCount,
        },
        { now: new Date(), timeZone },
      ),
    [submitted.data, stale.data, storage.data, currentYear.data, lunchWeeks.data, timeZone, incompleteDocumentCount, studentsNeedingConsentCount, unreadMessageCount],
  );

  return { items, isLoading };
};
