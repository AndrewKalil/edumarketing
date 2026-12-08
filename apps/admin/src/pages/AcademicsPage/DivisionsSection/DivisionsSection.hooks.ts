import { useCallback, useMemo, useState } from "react";
import { ChangeOp, buildDivisionTree } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveRow, useCurrentSchool, useDivisions, useGrades, useIsReadOnly } from "~hooks";
import { useDraftStatus, useOverlayRows } from "~providers";
import { DIVISIONS_TABLE, PEOPLE_QUERY_KEYS, PEOPLE_TABLE, getPeople, toSnakeCaseKeys } from "~services";

import { DIVISIONS_COPY, NO_VALUE } from "./DivisionsSection.constants";
import { getDivisionViews, getInsertPlan, getInsertTopLevel, getLeaderCandidates } from "./DivisionsSection.utils";
import type { DivisionInsertPosition } from "./DivisionsSection.constants";
import type { DivisionPlan, LeaderSource } from "./DivisionsSection.types";

// The leadership chart: live divisions plus my draft, the selected card, the open dialog, and every way to add one.
export const useDivisionsSection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isReadOnly = useIsReadOnly();
  const { enqueue } = useDraftStatus();
  const { archiveRow, deleteRow } = useAutosaveRow();
  const { divisions, divisionOptions, isLoading: isLoadingDivisions } = useDivisions();
  const { grades, isLoading: isLoadingGrades } = useGrades();

  const { data: livePeople = [], isLoading: isLoadingPeople } = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId),
    queryFn: () => getPeople(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayPeople = useOverlayRows<LeaderSource>({ liveRows: livePeople, tableName: PEOPLE_TABLE, keyField: "id" });

  const leaders = useMemo(() => getLeaderCandidates(overlayPeople.map((overlayRow) => overlayRow.row)), [overlayPeople]);
  const leaderOptions = useMemo(
    () => [
      { value: NO_VALUE, label: DIVISIONS_COPY.noLeader },
      ...leaders.map((leader) => ({ value: leader.id, label: leader.name })),
    ],
    [leaders],
  );
  const tree = useMemo(() => buildDivisionTree(divisions), [divisions]);
  const views = useMemo(() => getDivisionViews({ divisions, grades, leaders }), [divisions, grades, leaders]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const editView = editId === null ? null : (views.get(editId) ?? null);

  // The new division and its knock-on changes go in one batch, the new row first.
  const applyPlan = useCallback(
    (plan: DivisionPlan) => {
      const { create, updates } = plan;
      enqueue({
        changes: [
          { op: ChangeOp.Create, tableName: DIVISIONS_TABLE, rowId: create.id, field: null, value: toSnakeCaseKeys(create.values) },
          ...updates.map((update) => ({
            op: ChangeOp.Update,
            tableName: DIVISIONS_TABLE,
            rowId: update.id,
            field: update.field,
            value: update.value,
          })),
        ],
      });
      setSelectedId(create.id);
      setEditId(create.id);
    },
    [enqueue],
  );

  const onInsertHandler = useCallback(
    (targetId: string, position: DivisionInsertPosition) => {
      const target = divisions.find((division) => division.id === targetId);
      if (!target || isReadOnly) return;
      applyPlan(getInsertPlan({ divisions, target, newId: crypto.randomUUID(), position }));
    },
    [divisions, isReadOnly, applyPlan],
  );

  const onAddTopLevelHandler = useCallback(() => {
    if (isReadOnly) return;
    applyPlan(getInsertTopLevel({ divisions, newId: crypto.randomUUID() }));
  }, [divisions, isReadOnly, applyPlan]);

  // The first click selects a card; a click on the selected card opens it.
  const onSelectHandler = useCallback(
    (divisionId: string) => {
      if (selectedId === divisionId) {
        setEditId(divisionId);
        return;
      }
      setSelectedId(divisionId);
    },
    [selectedId],
  );

  const onEditHandler = useCallback((divisionId: string) => {
    setSelectedId(divisionId);
    setEditId(divisionId);
  }, []);

  const onCloseDialogHandler = useCallback(() => setEditId(null), []);

  const onArchiveHandler = useCallback(
    (divisionId: string) => {
      archiveRow({ tableName: DIVISIONS_TABLE, rowId: divisionId });
      setEditId(null);
      setSelectedId(null);
    },
    [archiveRow],
  );

  const onDeleteHandler = useCallback(
    (divisionId: string) => {
      deleteRow({ tableName: DIVISIONS_TABLE, rowId: divisionId });
      setEditId(null);
      setSelectedId(null);
    },
    [deleteRow],
  );

  return {
    isLoading: isLoadingDivisions || isLoadingGrades || isLoadingPeople,
    isReadOnly,
    divisions,
    divisionOptions,
    leaderOptions,
    tree,
    views,
    selectedId,
    editView,
    onInsertHandler,
    onAddTopLevelHandler,
    onSelectHandler,
    onEditHandler,
    onCloseDialogHandler,
    onArchiveHandler,
    onDeleteHandler,
  };
};
