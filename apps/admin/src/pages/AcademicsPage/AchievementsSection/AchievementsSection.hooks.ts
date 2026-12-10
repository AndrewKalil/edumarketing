import { useCallback, useMemo, useState } from "react";
import { groupByYearLabel } from "@edumarketing/domain";
import { useDebounce } from "@kalortech/shared-logic";
import { useSearchParams } from "react-router-dom";
import type { ChangeEvent } from "react";
import type { YearLabelGroup } from "@edumarketing/domain";

import { useAchievements, useAutosaveList, useAutosaveRow, useIsReadOnly } from "~hooks";
import { ACHIEVEMENTS_TABLE } from "~services";
import type { FilterChipOption } from "~components";

import {
  ACHIEVEMENT_NEW_ID,
  ACHIEVEMENT_PARAMS,
  ACHIEVEMENT_SEARCH_DEBOUNCE_MS,
  ACHIEVEMENTS_COPY,
  AchievementStatusFilter,
} from "./AchievementsSection.constants";
import { getAchievementEntries, getNextSortOrder } from "./AchievementsSection.utils";
import type { NewAchievementValues } from "./AchievementDialog";
import type { AchievementEntry } from "./AchievementsSection.types";

const STATUS_OPTIONS: FilterChipOption[] = [
  { value: AchievementStatusFilter.Archived, label: ACHIEVEMENTS_COPY.statusArchived },
];

// Achievements grouped by year (live plus my draft), the search and Archived filter, and every way to add, move,
// archive or restore one. The open achievement is URL state, so the dialog (ticket 102) can be linked to.
export const useAchievementsSection = () => {
  const isReadOnly = useIsReadOnly();
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { achievements, allAchievements, newRowIds, isLoading } = useAchievements();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const debouncedSearch = useDebounce(search, ACHIEVEMENT_SEARCH_DEBOUNCE_MS);
  const isArchivedOnly = statusFilter === AchievementStatusFilter.Archived;
  const isFiltering = debouncedSearch.trim() !== "" || isArchivedOnly;

  const entries = useMemo(
    () => getAchievementEntries({ achievements: allAchievements, search: debouncedSearch, isArchivedOnly }),
    [allAchievements, debouncedSearch, isArchivedOnly],
  );
  const groups = useMemo<YearLabelGroup<AchievementEntry>[]>(() => groupByYearLabel(entries), [entries]);

  // The open achievement is the `edit` param; an id that matches nothing (deleted, other school) opens nothing.
  const editId = searchParams.get(ACHIEVEMENT_PARAMS.edit);
  const isCreating = editId === ACHIEVEMENT_NEW_ID && !isReadOnly;
  const editAchievement = useMemo(
    () => allAchievements.find((achievement) => achievement.id === editId) ?? null,
    [allAchievements, editId],
  );

  const onSearchChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value), []);

  const onOpenHandler = useCallback(
    (achievementId: string) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.set(ACHIEVEMENT_PARAMS.edit, achievementId);
        return next;
      }),
    [setSearchParams],
  );

  const onCloseHandler = useCallback(
    () =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.delete(ACHIEVEMENT_PARAMS.edit);
        return next;
      }),
    [setSearchParams],
  );

  // Nothing is written to the draft until the dialog has a title and a year (see onCreateHandler).
  const onAddHandler = useCallback(() => {
    if (isReadOnly) return;
    onOpenHandler(ACHIEVEMENT_NEW_ID);
  }, [isReadOnly, onOpenHandler]);

  // The dialog hands over a complete title and year: make the row, then keep the dialog open on it.
  const onCreateHandler = useCallback(
    (values: NewAchievementValues) => {
      const achievementId = createRow({
        tableName: ACHIEVEMENTS_TABLE,
        initialValues: {
          yearLabel: values.yearLabel,
          title: values.title,
          isFeatured: false,
          sortOrder: getNextSortOrder(allAchievements),
        },
      });
      onOpenHandler(achievementId);
    },
    [createRow, allAchievements, onOpenHandler],
  );

  // Only the rows inside one year trade places, so only that year's rows are rewritten.
  const onReorderHandler = useCallback(
    (yearLabel: string, reordered: AchievementEntry[]) => {
      const group = groups.find((candidate) => candidate.yearLabel === yearLabel);
      reorder({
        tableName: ACHIEVEMENTS_TABLE,
        orderedIds: reordered.map((entry) => entry.id),
        currentRows: (group?.items ?? []).map((entry) => ({ id: entry.id, sortOrder: entry.sortOrder })),
      });
    },
    [reorder, groups],
  );

  // A row made in this draft is deleted; a live one is archived.
  const onArchiveHandler = useCallback(
    (achievementId: string) => {
      const target = { tableName: ACHIEVEMENTS_TABLE, rowId: achievementId };
      if (newRowIds.has(achievementId)) deleteRow(target);
      else archiveRow(target);
    },
    [newRowIds, deleteRow, archiveRow],
  );
  const onRestoreHandler = useCallback(
    (achievementId: string) => restoreRow({ tableName: ACHIEVEMENTS_TABLE, rowId: achievementId }),
    [restoreRow],
  );
  const onDeleteHandler = useCallback(
    (achievementId: string) => deleteRow({ tableName: ACHIEVEMENTS_TABLE, rowId: achievementId }),
    [deleteRow],
  );

  return {
    isLoading,
    isReadOnly,
    isFiltering,
    isArchivedOnly,
    liveCount: achievements.length,
    hasAny: allAchievements.length > 0,
    allAchievements,
    isCreating,
    editAchievement,
    isNewAchievement: editAchievement !== null && newRowIds.has(editAchievement.id),
    groups,
    search,
    statusFilter,
    statusOptions: STATUS_OPTIONS,
    onSearchChangeHandler,
    onStatusChangeHandler: setStatusFilter,
    onAddHandler,
    onCreateHandler,
    onOpenHandler,
    onCloseHandler,
    onReorderHandler,
    onArchiveHandler,
    onRestoreHandler,
    onDeleteHandler,
  };
};
