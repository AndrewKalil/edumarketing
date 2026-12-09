import { useCallback, useMemo, useState } from "react";

import { useAutosaveList, useAutosaveRow, useCourseGrades, useDivisions, useGrades, useIsReadOnly } from "~hooks";
import { GRADES_TABLE } from "~services";

import { useDivisionLeaders } from "../hooks";
import { GRADES_COPY } from "./GradesSection.constants";
import { getCourseCounts, getGradeGroups, getNextGradeSortOrder } from "./GradesSection.utils";
import type { GradeEntry } from "./GradesSection.types";

// Grades grouped by division (live plus my draft), the open dialog, and every way to add, move or remove one.
export const useGradesSection = () => {
  const isReadOnly = useIsReadOnly();
  const { createRow, archiveRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { divisions, divisionOptions, isLoading: isLoadingDivisions } = useDivisions();
  const { grades, newRowIds, isLoading: isLoadingGrades } = useGrades();
  const { leaders, isLoading: isLoadingLeaders } = useDivisionLeaders();

  const { courseGrades, isLoading: isLoadingCourseGrades } = useCourseGrades();
  const courseCounts = useMemo(() => getCourseCounts(courseGrades), [courseGrades]);

  const groups = useMemo(
    () => getGradeGroups({ divisions, grades, courseCounts, leaders }),
    [divisions, grades, courseCounts, leaders],
  );

  const [editId, setEditId] = useState<string | null>(null);
  const editEntry = useMemo(
    () => groups.flatMap((group) => group.entries).find((entry) => entry.id === editId) ?? null,
    [groups, editId],
  );
  const firstDivisionId = groups[0]?.division.id ?? null;

  // A new grade opens in its dialog straight away so it can be named.
  const onAddGradeHandler = useCallback(
    (divisionId: string) => {
      if (isReadOnly) return;
      const gradeId = createRow({
        tableName: GRADES_TABLE,
        initialValues: {
          divisionId,
          title: GRADES_COPY.newGrade,
          showOnSite: true,
          sortOrder: getNextGradeSortOrder(grades, divisionId),
        },
      });
      setEditId(gradeId);
    },
    [isReadOnly, createRow, grades],
  );

  const onAddFirstHandler = useCallback(() => {
    if (firstDivisionId !== null) onAddGradeHandler(firstDivisionId);
  }, [firstDivisionId, onAddGradeHandler]);

  const onReorderHandler = useCallback(
    (entries: GradeEntry[]) =>
      reorder({
        tableName: GRADES_TABLE,
        orderedIds: entries.map((entry) => entry.id),
        currentRows: entries.map((entry) => ({ id: entry.id, sortOrder: entry.grade.sortOrder })),
      }),
    [reorder],
  );

  const onEditHandler = useCallback((gradeId: string) => setEditId(gradeId), []);

  const onCloseDialogHandler = useCallback(() => setEditId(null), []);

  // A grade made in this draft is deleted; a live one is archived.
  const onArchiveHandler = useCallback(
    (gradeId: string) => {
      const target = { tableName: GRADES_TABLE, rowId: gradeId };
      if (newRowIds.has(gradeId)) deleteRow(target);
      else archiveRow(target);
      setEditId(null);
    },
    [newRowIds, deleteRow, archiveRow],
  );

  const onDeleteHandler = useCallback(
    (gradeId: string) => {
      deleteRow({ tableName: GRADES_TABLE, rowId: gradeId });
      setEditId(null);
    },
    [deleteRow],
  );

  return {
    isLoading: isLoadingDivisions || isLoadingGrades || isLoadingLeaders || isLoadingCourseGrades,
    isReadOnly,
    grades,
    divisionOptions,
    groups,
    editEntry,
    canAdd: !isReadOnly && firstDivisionId !== null,
    onAddGradeHandler,
    onAddFirstHandler,
    onReorderHandler,
    onEditHandler,
    onCloseDialogHandler,
    onArchiveHandler,
    onDeleteHandler,
  };
};
