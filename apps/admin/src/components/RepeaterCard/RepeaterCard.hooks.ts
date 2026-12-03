import { createElement, useCallback, useState } from "react";
import { message } from "antd";

import { useAutosaveList, useAutosaveRow, useIsReadOnly, useSchoolDetails } from "~hooks";

import { UndoToast } from "../UndoToast";
import { REPEATER_COPY, REPEATER_TOAST_KEY, REPEATER_TOAST_SECONDS } from "./RepeaterCard.constants";
import { getNextSortOrder, moveItem, rowNeedsConfirming } from "./RepeaterCard.utils";
import { RepeaterRow } from "./RepeaterRow";
import type { RepeaterCardProps, RepeaterRowBase } from "./RepeaterCard.types";

// Add, reorder, duplicate and remove for one list. Every change is a draft change; removing offers a short Undo.
export const useRepeaterCard = <TRow extends RepeaterRowBase>(props: RepeaterCardProps<TRow>) => {
  const { tableName, rows, newRowIds, columns, copy, isNumbered = false, getInitialValues, getRowValues, getRowName } =
    props;
  const isReadOnly = useIsReadOnly();
  const { details } = useSchoolDetails();
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const [focusRowId, setFocusRowId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const onAddHandler = useCallback(() => {
    const rowId = createRow({ tableName, initialValues: getInitialValues(getNextSortOrder(rows)) });
    setFocusRowId(rowId);
  }, [createRow, tableName, getInitialValues, rows]);

  const onFocusedHandler = useCallback(() => setFocusRowId(null), []);

  const reorderRows = useCallback(
    (orderedRows: TRow[]) =>
      reorder({
        tableName,
        orderedIds: orderedRows.map((row) => row.id),
        currentRows: rows.map((row) => ({ id: row.id, sortOrder: row.sortOrder })),
      }),
    [reorder, tableName, rows],
  );

  const onReorderHandler = useCallback(
    (orderedRows: TRow[]) => {
      reorderRows(orderedRows);
      const movedIndex = orderedRows.findIndex((row, position) => rows[position]?.id !== row.id);
      if (movedIndex >= 0) setAnnouncement(REPEATER_COPY.moved(movedIndex + 1, orderedRows.length));
    },
    [reorderRows, rows],
  );

  const onMoveHandler = useCallback(
    (row: TRow, delta: number) => {
      const from = rows.findIndex((candidate) => candidate.id === row.id);
      const to = from + delta;
      if (from < 0 || to < 0 || to >= rows.length) return;
      reorderRows(moveItem({ items: rows, from, to }));
      setAnnouncement(REPEATER_COPY.moved(to + 1, rows.length));
    },
    [rows, reorderRows],
  );

  // A copy goes to the end of the list; the person can drag it where it belongs.
  const onDuplicateHandler = useCallback(
    (row: TRow) => {
      const rowId = createRow({ tableName, initialValues: getRowValues(row, getNextSortOrder(rows)) });
      setFocusRowId(rowId);
    },
    [createRow, tableName, getRowValues, rows],
  );

  // A row made in this draft is deleted (Undo makes it again); a live one is archived (Undo restores it).
  const onRemoveHandler = useCallback(
    (row: TRow) => {
      const target = { tableName, rowId: row.id };
      const isDraftRow = newRowIds.has(row.id);
      if (isDraftRow) deleteRow(target);
      else archiveRow(target);
      const onUndo = () => {
        message.destroy(REPEATER_TOAST_KEY);
        if (isDraftRow) createRow({ tableName, initialValues: getRowValues(row, row.sortOrder) });
        else restoreRow(target);
      };
      message.open({
        key: REPEATER_TOAST_KEY,
        duration: REPEATER_TOAST_SECONDS,
        content: createElement(UndoToast, { message: copy.removed, onUndo }),
      });
    },
    [tableName, newRowIds, deleteRow, archiveRow, createRow, restoreRow, getRowValues, copy.removed],
  );

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderItemHandler = useCallback(
    (row: TRow) =>
      createElement(RepeaterRow<TRow>, {
        row,
        index: rows.findIndex((candidate) => candidate.id === row.id),
        total: rows.length,
        tableName,
        columns,
        isNumbered,
        isReadOnly,
        needsConfirming: rowNeedsConfirming({ row, columns, details }),
        shouldFocus: focusRowId === row.id,
        name: getRowName(row),
        onFocused: onFocusedHandler,
        onMove: onMoveHandler,
        onDuplicate: onDuplicateHandler,
        onRemove: onRemoveHandler,
      }),
    [
      rows,
      tableName,
      columns,
      details,
      isNumbered,
      isReadOnly,
      focusRowId,
      getRowName,
      onFocusedHandler,
      onMoveHandler,
      onDuplicateHandler,
      onRemoveHandler,
    ],
  );
  const getHandleLabelHandler = useCallback((row: TRow) => REPEATER_COPY.reorder(getRowName(row)), [getRowName]);

  return {
    renderItemHandler,
    getHandleLabelHandler,
    isReadOnly,
    focusRowId,
    announcement,
    onAddHandler,
    onFocusedHandler,
    onReorderHandler,
    onMoveHandler,
    onDuplicateHandler,
    onRemoveHandler,
  };
};
