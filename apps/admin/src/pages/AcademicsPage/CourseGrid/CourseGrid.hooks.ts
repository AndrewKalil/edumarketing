import { createElement, useCallback, useMemo, useState } from "react";
import { ChangeOp, buildCourseGrid } from "@edumarketing/domain";
import { message } from "antd";
import type { CourseGridRow, CourseLevel } from "@edumarketing/domain";

import { UndoToast } from "~components";
import { useAutosaveList, useAutosaveRow, useIsReadOnly } from "~hooks";
import { useDraftStatus } from "~providers";
import { COURSE_CELLS_TABLE, COURSE_LEVELS_TABLE, COURSE_SUBJECTS_TABLE, CourseCellField } from "~services";

import {
  COURSE_GRID_COPY,
  COURSE_GRID_TOAST_KEY,
  COURSE_GRID_TOAST_SECONDS,
} from "./CourseGrid.constants";
import { countFilledCells, getNextSortOrder, moveItem } from "./CourseGrid.utils";
import type {
  CommitCellOptions,
  CourseGridHandlers,
  CourseGridProps,
  CourseGridSortableRow,
} from "./CourseGrid.types";

// Everything the Courses card changes is a draft change: adding, reordering, removing and typing in cells.
export const useCourseGrid = (props: CourseGridProps) => {
  const { levels, subjects, cells, newLevelIds, newSubjectIds } = props;
  const isReadOnly = useIsReadOnly();
  const { enqueue } = useDraftStatus();
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();

  const [focusSubjectId, setFocusSubjectId] = useState<string | null>(null);
  const [focusLevelId, setFocusLevelId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [levelToRemove, setLevelToRemove] = useState<CourseLevel | null>(null);

  const grid = useMemo(() => buildCourseGrid({ levels, subjects, cells }), [levels, subjects, cells]);
  const sortableRows = useMemo<CourseGridSortableRow[]>(
    () => grid.rows.map((row) => ({ ...row, id: row.subject.id })),
    [grid.rows],
  );
  const filledCount = useMemo(
    () => (levelToRemove ? countFilledCells(grid.rows, levelToRemove.id) : 0),
    [grid.rows, levelToRemove],
  );

  const showUndo = useCallback((text: string, onUndo: () => void) => {
    const onUndoClickHandler = () => {
      message.destroy(COURSE_GRID_TOAST_KEY);
      onUndo();
    };
    message.open({
      key: COURSE_GRID_TOAST_KEY,
      duration: COURSE_GRID_TOAST_SECONDS,
      content: createElement(UndoToast, { message: text, onUndo: onUndoClickHandler }),
    });
  }, []);

  const onFocusedHandler = useCallback(() => {
    setFocusSubjectId(null);
    setFocusLevelId(null);
  }, []);

  const onAddSubjectHandler = useCallback(() => {
    const rowId = createRow({
      tableName: COURSE_SUBJECTS_TABLE,
      initialValues: { name: "", sortOrder: getNextSortOrder(subjects) },
    });
    setFocusSubjectId(rowId);
  }, [createRow, subjects]);

  const onAddColumnHandler = useCallback(() => {
    const rowId = createRow({
      tableName: COURSE_LEVELS_TABLE,
      initialValues: { heading: "", sortOrder: getNextSortOrder(levels) },
    });
    setFocusLevelId(rowId);
  }, [createRow, levels]);

  const reorderSubjects = useCallback(
    (orderedSubjects: { id: string }[]) =>
      reorder({
        tableName: COURSE_SUBJECTS_TABLE,
        orderedIds: orderedSubjects.map((subject) => subject.id),
        currentRows: subjects.map((subject) => ({ id: subject.id, sortOrder: subject.sortOrder })),
      }),
    [reorder, subjects],
  );

  const onReorderSubjectsHandler = useCallback(
    (orderedRows: CourseGridSortableRow[]) => {
      reorderSubjects(orderedRows);
      const movedIndex = orderedRows.findIndex((row, position) => sortableRows[position]?.id !== row.id);
      if (movedIndex >= 0) setAnnouncement(COURSE_GRID_COPY.moved(movedIndex + 1, orderedRows.length));
    },
    [reorderSubjects, sortableRows],
  );

  const onMoveSubjectHandler = useCallback(
    (row: CourseGridRow, delta: number) => {
      const from = sortableRows.findIndex((candidate) => candidate.id === row.subject.id);
      const to = from + delta;
      if (from < 0 || to < 0 || to >= sortableRows.length) return;
      reorderSubjects(moveItem({ items: sortableRows, from, to }));
      setAnnouncement(COURSE_GRID_COPY.moved(to + 1, sortableRows.length));
    },
    [sortableRows, reorderSubjects],
  );

  // A copy goes to the end of the list, cells included; the person can drag it where it belongs.
  const copySubject = useCallback(
    (row: CourseGridRow): string => {
      const subjectId = createRow({
        tableName: COURSE_SUBJECTS_TABLE,
        initialValues: { name: row.subject.name, sortOrder: getNextSortOrder(subjects) },
      });
      levels.forEach((level) => {
        const text = row.cells[level.id]?.text ?? "";
        if (text !== "") {
          createRow({ tableName: COURSE_CELLS_TABLE, initialValues: { subjectId, levelId: level.id, text } });
        }
      });
      return subjectId;
    },
    [createRow, subjects, levels],
  );

  const onDuplicateSubjectHandler = useCallback(
    (row: CourseGridRow) => setFocusSubjectId(copySubject(row)),
    [copySubject],
  );

  // A subject made in this draft is deleted with its cells (Undo makes them again); a live one is archived.
  const onRemoveSubjectHandler = useCallback(
    (row: CourseGridRow) => {
      const target = { tableName: COURSE_SUBJECTS_TABLE, rowId: row.subject.id };
      if (!newSubjectIds.has(row.subject.id)) {
        archiveRow(target);
        showUndo(COURSE_GRID_COPY.subjectRemoved, () => restoreRow(target));
        return;
      }
      cells
        .filter((cell) => cell.subjectId === row.subject.id)
        .forEach((cell) => deleteRow({ tableName: COURSE_CELLS_TABLE, rowId: cell.id }));
      deleteRow(target);
      showUndo(COURSE_GRID_COPY.subjectRemoved, () => copySubject(row));
    },
    [newSubjectIds, cells, archiveRow, restoreRow, deleteRow, showUndo, copySubject],
  );

  const removeColumn = useCallback(
    (level: CourseLevel) => {
      const target = { tableName: COURSE_LEVELS_TABLE, rowId: level.id };
      if (!newLevelIds.has(level.id)) {
        archiveRow(target);
        showUndo(COURSE_GRID_COPY.columnRemoved, () => restoreRow(target));
        return;
      }
      const levelCells = cells.filter((cell) => cell.levelId === level.id);
      levelCells.forEach((cell) => deleteRow({ tableName: COURSE_CELLS_TABLE, rowId: cell.id }));
      deleteRow(target);
      const onUndo = () => {
        const levelId = createRow({
          tableName: COURSE_LEVELS_TABLE,
          initialValues: { heading: level.heading, sortOrder: level.sortOrder },
        });
        levelCells.forEach((cell) =>
          createRow({
            tableName: COURSE_CELLS_TABLE,
            initialValues: { subjectId: cell.subjectId, levelId, text: cell.text },
          }),
        );
      };
      showUndo(COURSE_GRID_COPY.columnRemoved, onUndo);
    },
    [newLevelIds, cells, archiveRow, restoreRow, deleteRow, createRow, showUndo],
  );

  // An empty column goes straight away; one holding text asks first and says how many subjects use it.
  const onRequestRemoveColumnHandler = useCallback(
    (level: CourseLevel) => {
      if (countFilledCells(grid.rows, level.id) === 0) removeColumn(level);
      else setLevelToRemove(level);
    },
    [grid.rows, removeColumn],
  );

  const onCancelRemoveColumnHandler = useCallback(() => setLevelToRemove(null), []);

  const onConfirmRemoveColumnHandler = useCallback(() => {
    if (levelToRemove) removeColumn(levelToRemove);
    setLevelToRemove(null);
  }, [levelToRemove, removeColumn]);

  // The first time text is typed into a cell it is created; after that the same row is updated. Clearing keeps the row.
  const onCommitCellHandler = useCallback(
    (options: CommitCellOptions) => {
      const { subjectId, levelId, cellId, previousText, text } = options;
      if (text === previousText) return;
      if (cellId) {
        enqueue({
          changes: [
            { op: ChangeOp.Update, tableName: COURSE_CELLS_TABLE, rowId: cellId, field: CourseCellField.Text, value: text },
          ],
        });
        return;
      }
      if (text.trim() === "") return;
      createRow({ tableName: COURSE_CELLS_TABLE, initialValues: { subjectId, levelId, text } });
    },
    [enqueue, createRow],
  );

  const handlers = useMemo<CourseGridHandlers>(
    () => ({
      onAddColumn: onAddColumnHandler,
      onRequestRemoveColumn: onRequestRemoveColumnHandler,
      onMoveSubject: onMoveSubjectHandler,
      onReorderSubjects: onReorderSubjectsHandler,
      onDuplicateSubject: onDuplicateSubjectHandler,
      onRemoveSubject: onRemoveSubjectHandler,
      onCommitCell: onCommitCellHandler,
      onFocused: onFocusedHandler,
    }),
    [
      onAddColumnHandler,
      onRequestRemoveColumnHandler,
      onMoveSubjectHandler,
      onReorderSubjectsHandler,
      onDuplicateSubjectHandler,
      onRemoveSubjectHandler,
      onCommitCellHandler,
      onFocusedHandler,
    ],
  );

  return {
    grid,
    sortableRows,
    isReadOnly,
    focusSubjectId,
    focusLevelId,
    announcement,
    levelToRemove,
    filledCount,
    handlers,
    onAddSubjectHandler,
    onCancelRemoveColumnHandler,
    onConfirmRemoveColumnHandler,
  };
};
