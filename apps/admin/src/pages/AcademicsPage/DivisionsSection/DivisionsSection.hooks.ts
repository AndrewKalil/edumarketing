import { useCallback, useMemo, useState } from "react";
import { ChangeOp, buildDivisionTree } from "@edumarketing/domain";

import { useAutosaveRow, useDivisions, useGrades, useIsReadOnly } from "~hooks";
import { useDraftStatus } from "~providers";
import { DIVISIONS_TABLE, toSnakeCaseKeys } from "~services";

import { useDivisionLeaders } from "../hooks";
import { DIVISIONS_COPY, NO_VALUE } from "./DivisionsSection.constants";
import { getDivisionViews, getInsertPlan, getInsertTopLevel, getReorderUpdates } from "./DivisionsSection.utils";
import type { DivisionInsertPosition, DivisionMoveDirection } from "./DivisionsSection.constants";
import type { DivisionPlan } from "./DivisionsSection.types";

// The leadership chart: live divisions plus my draft, the open dialog (its card stays highlighted), and every way to add one.
export const useDivisionsSection = () => {
  const isReadOnly = useIsReadOnly();
  const { enqueue } = useDraftStatus();
  const { archiveRow, deleteRow } = useAutosaveRow();
  const { divisions, divisionOptions, isLoading: isLoadingDivisions } = useDivisions();
  const { grades, isLoading: isLoadingGrades } = useGrades();
  const { leaders, isLoading: isLoadingPeople } = useDivisionLeaders();

  const leaderOptions = useMemo(
    () => [
      { value: NO_VALUE, label: DIVISIONS_COPY.noLeader },
      ...leaders.map((leader) => ({ value: leader.id, label: leader.name })),
    ],
    [leaders],
  );
  const tree = useMemo(() => buildDivisionTree(divisions), [divisions]);
  const views = useMemo(() => getDivisionViews({ divisions, grades, leaders }), [divisions, grades, leaders]);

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

  const onMoveHandler = useCallback(
    (divisionId: string, direction: DivisionMoveDirection) => {
      const division = divisions.find((candidate) => candidate.id === divisionId);
      if (!division || isReadOnly) return;
      const updates = getReorderUpdates({ divisions, division, direction });
      if (updates.length === 0) return;
      enqueue({
        changes: updates.map((update) => ({
          op: ChangeOp.Update,
          tableName: DIVISIONS_TABLE,
          rowId: update.id,
          field: update.field,
          value: update.value,
        })),
      });
    },
    [divisions, isReadOnly, enqueue],
  );

  const onEditHandler = useCallback((divisionId: string) => setEditId(divisionId), []);

  const onCloseDialogHandler = useCallback(() => setEditId(null), []);

  const onArchiveHandler = useCallback(
    (divisionId: string) => {
      archiveRow({ tableName: DIVISIONS_TABLE, rowId: divisionId });
      setEditId(null);
    },
    [archiveRow],
  );

  const onDeleteHandler = useCallback(
    (divisionId: string) => {
      deleteRow({ tableName: DIVISIONS_TABLE, rowId: divisionId });
      setEditId(null);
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
    selectedId: editId,
    editView,
    onInsertHandler,
    onAddTopLevelHandler,
    onMoveHandler,
    onEditHandler,
    onCloseDialogHandler,
    onArchiveHandler,
    onDeleteHandler,
  };
};
