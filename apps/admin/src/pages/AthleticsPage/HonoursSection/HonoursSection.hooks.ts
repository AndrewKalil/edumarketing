import { useCallback, useMemo, useState } from "react";
import { groupByYearLabel } from "@edumarketing/domain";
import { useDebounce } from "@kalortech/shared-logic";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import type { ChangeEvent } from "react";
import type { YearLabelGroup } from "@edumarketing/domain";

import { useAutosaveList, useAutosaveRow, useCurrentSchool, useIsReadOnly } from "~hooks";
import { useOverlayRows } from "~providers";
import { HONOURS_QUERY_KEYS, HONOURS_TABLE, getHonours } from "~services";
import type { FilterChipOption } from "~components";
import type { Honour } from "~services";

import { AthleticsStatus } from "../AthleticsPage.constants";
import { getAthleticsStatus, normalizeHonour } from "../AthleticsPage.utils";
import {
  HONOUR_NEW_ID,
  HONOUR_PARAMS,
  HONOUR_SEARCH_DEBOUNCE_MS,
  HONOURS_COPY,
  HonourStatusFilter,
} from "./HonoursSection.constants";
import { getHonourEntries, getNextSortOrder } from "./HonoursSection.utils";
import type { NewHonourValues } from "./HonourDialog";
import type { HonourEntry } from "./HonoursSection.types";

const NO_HONOURS: Honour[] = [];

const STATUS_OPTIONS: FilterChipOption[] = [{ value: HonourStatusFilter.Archived, label: HONOURS_COPY.statusArchived }];

// Honours grouped by year (live plus my draft), the search and Archived filter, and every way to move, archive or
// restore one. The open honour is URL state, so the dialog (ticket 108) can be linked to.
export const useHonoursSection = () => {
  const isReadOnly = useIsReadOnly();
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data: liveHonours = NO_HONOURS, isLoading } = useQuery({
    queryKey: HONOURS_QUERY_KEYS.list(schoolId),
    queryFn: () => getHonours(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const honourRows = useOverlayRows<Honour>({ liveRows: liveHonours, tableName: HONOURS_TABLE, keyField: "id" });

  // Every honour I can see, the archived ones too; the Archived filter needs them.
  const allHonours = useMemo(() => honourRows.map((overlayRow) => normalizeHonour(overlayRow.row)), [honourRows]);
  const newRowIds = useMemo(
    () => new Set(honourRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [honourRows],
  );
  const liveCount = useMemo(
    () =>
      honourRows.filter(
        (overlayRow) =>
          getAthleticsStatus({
            isNew: overlayRow.isNew,
            hasPendingChanges: overlayRow.hasPendingChanges,
            archivedAt: normalizeHonour(overlayRow.row).archivedAt,
          }) !== AthleticsStatus.Archived,
      ).length,
    [honourRows],
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const debouncedSearch = useDebounce(search, HONOUR_SEARCH_DEBOUNCE_MS);
  const isArchivedOnly = statusFilter === HonourStatusFilter.Archived;
  const isFiltering = debouncedSearch.trim() !== "" || isArchivedOnly;

  const entries = useMemo(
    () => getHonourEntries({ honours: allHonours, search: debouncedSearch, isArchivedOnly }),
    [allHonours, debouncedSearch, isArchivedOnly],
  );
  const groups = useMemo<YearLabelGroup<HonourEntry>[]>(() => groupByYearLabel(entries), [entries]);

  // The open honour is the `edit` param; an id that matches nothing (deleted, other school) opens nothing.
  const editId = searchParams.get(HONOUR_PARAMS.edit);
  const isCreating = editId === HONOUR_NEW_ID && !isReadOnly;
  const editHonour = useMemo(() => allHonours.find((honour) => honour.id === editId) ?? null, [allHonours, editId]);

  const onSearchChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value), []);

  const onOpenHandler = useCallback(
    (honourId: string) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.set(HONOUR_PARAMS.edit, honourId);
        return next;
      }),
    [setSearchParams],
  );

  const onCloseHandler = useCallback(
    () =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.delete(HONOUR_PARAMS.edit);
        return next;
      }),
    [setSearchParams],
  );

  // Nothing is written to the draft until the dialog has a title and a year.
  const onAddHandler = useCallback(() => {
    if (isReadOnly) return;
    onOpenHandler(HONOUR_NEW_ID);
  }, [isReadOnly, onOpenHandler]);

  // The dialog hands over a complete title and year: make the row, then keep the dialog open on it.
  const onCreateHandler = useCallback(
    (values: NewHonourValues) => {
      const honourId = createRow({
        tableName: HONOURS_TABLE,
        initialValues: {
          yearLabel: values.yearLabel,
          title: values.title,
          isFeatured: false,
          sortOrder: getNextSortOrder(allHonours),
        },
      });
      onOpenHandler(honourId);
    },
    [createRow, allHonours, onOpenHandler],
  );

  // Only the rows inside one year trade places, so only that year's rows are rewritten.
  const onReorderHandler = useCallback(
    (yearLabel: string, reordered: HonourEntry[]) => {
      const group = groups.find((candidate) => candidate.yearLabel === yearLabel);
      reorder({
        tableName: HONOURS_TABLE,
        orderedIds: reordered.map((entry) => entry.id),
        currentRows: (group?.items ?? []).map((entry) => ({ id: entry.id, sortOrder: entry.sortOrder })),
      });
    },
    [reorder, groups],
  );

  // A row made in this draft is deleted; a live one is archived.
  const onArchiveHandler = useCallback(
    (honourId: string) => {
      const target = { tableName: HONOURS_TABLE, rowId: honourId };
      if (newRowIds.has(honourId)) deleteRow(target);
      else archiveRow(target);
    },
    [newRowIds, deleteRow, archiveRow],
  );
  const onRestoreHandler = useCallback(
    (honourId: string) => restoreRow({ tableName: HONOURS_TABLE, rowId: honourId }),
    [restoreRow],
  );

  const onDeleteHandler = useCallback(
    (honourId: string) => deleteRow({ tableName: HONOURS_TABLE, rowId: honourId }),
    [deleteRow],
  );

  return {
    isLoading,
    isReadOnly,
    isFiltering,
    isArchivedOnly,
    liveCount,
    hasAny: allHonours.length > 0,
    allHonours,
    isCreating,
    editHonour,
    isNewHonour: editHonour !== null && newRowIds.has(editHonour.id),
    groups,
    search,
    statusFilter,
    statusOptions: STATUS_OPTIONS,
    onSearchChangeHandler,
    onStatusChangeHandler: setStatusFilter,
    onAddHandler,
    onOpenHandler,
    onCloseHandler,
    onCreateHandler,
    onReorderHandler,
    onArchiveHandler,
    onRestoreHandler,
    onDeleteHandler,
  };
};
