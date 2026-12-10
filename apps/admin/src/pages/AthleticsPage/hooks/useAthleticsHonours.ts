import { useCallback, useMemo } from "react";
import { groupHonoursByYear } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import type { HonourYearGroup } from "@edumarketing/domain";

import { useAutosaveList, useAutosaveRow, useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import { HONOURS_QUERY_KEYS, HONOURS_TABLE, getHonours } from "~services";
import type { Honour } from "~services";

import { ATHLETICS_FALLBACK_YEAR, AthleticsStatus, NUMERIC_YEAR_PATTERN } from "../AthleticsPage.constants";
import { getAthleticsStatus, honourNeedsConfirming, normalizeHonour } from "../AthleticsPage.utils";
import type { HonourEntry } from "../AthleticsPage.types";

const NO_HONOURS: Honour[] = [];

// Live honours plus my draft. Everything the page changes is a draft change; nothing here talks to the site.
export const useAthleticsHonours = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { createRow, archiveRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();

  const { data: liveHonours = NO_HONOURS, isLoading } = useQuery({
    queryKey: HONOURS_QUERY_KEYS.list(schoolId),
    queryFn: () => getHonours(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const honourRows = useOverlayRows<Honour>({ liveRows: liveHonours, tableName: HONOURS_TABLE, keyField: "id" });

  const honourEntries = useMemo<HonourEntry[]>(
    () =>
      honourRows
        .map((overlayRow) => {
          const honour = normalizeHonour(overlayRow.row);
          return {
            ...honour,
            status: getAthleticsStatus({
              isNew: overlayRow.isNew,
              hasPendingChanges: overlayRow.hasPendingChanges,
              archivedAt: honour.archivedAt,
            }),
            needsConfirming: honourNeedsConfirming(honour),
          };
        })
        .filter((honour) => honour.status !== AthleticsStatus.Archived),
    [honourRows],
  );
  const newHonourIds = useMemo(
    () => new Set(honourRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [honourRows],
  );
  const honourGroups = useMemo<HonourYearGroup<HonourEntry>[]>(() => groupHonoursByYear(honourEntries), [honourEntries]);

  // A new honour starts in the newest numeric year, where the coach most often adds one.
  const onAddHonourHandler = useCallback(() => {
    const newestYear = honourGroups.find((group) => NUMERIC_YEAR_PATTERN.test(group.yearLabel))?.yearLabel;
    createRow({
      tableName: HONOURS_TABLE,
      initialValues: {
        yearLabel: newestYear ?? ATHLETICS_FALLBACK_YEAR,
        title: "",
        sortOrder: honourEntries.length,
      },
    });
  }, [createRow, honourGroups, honourEntries.length]);

  // Only the titles inside one year trade places, so only that year's rows are rewritten.
  const onReorderHonoursHandler = useCallback(
    (yearLabel: string, honours: HonourEntry[]) => {
      const group = honourGroups.find((candidate) => candidate.yearLabel === yearLabel);
      reorder({
        tableName: HONOURS_TABLE,
        orderedIds: honours.map((honour) => honour.id),
        currentRows: (group?.honours ?? []).map((honour) => ({ id: honour.id, sortOrder: honour.sortOrder })),
      });
    },
    [reorder, honourGroups],
  );

  const onArchiveHonourHandler = useCallback(
    (honourId: string) => {
      const target = { tableName: HONOURS_TABLE, rowId: honourId };
      if (newHonourIds.has(honourId)) deleteRow(target);
      else archiveRow(target);
    },
    [newHonourIds, deleteRow, archiveRow],
  );

  return {
    isLoading,
    honourGroups,
    honourCount: honourEntries.length,
    onAddHonourHandler,
    onReorderHonoursHandler,
    onArchiveHonourHandler,
  };
};
