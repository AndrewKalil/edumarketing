import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveList, useAutosaveRow, useCurrentSchool, useDivisions, useGrades, useIsReadOnly } from "~hooks";
import { useOverlayRows } from "~providers";
import { COURSE_GRADES_QUERY_KEYS, COURSE_GRADES_TABLE, GRADES_TABLE, getCourseGrades } from "~services";

import { useDivisionLeaders } from "../hooks";
import { GRADES_COPY } from "./GradesSection.constants";
import { getCourseCounts, getGradeGroups, getNextGradeSortOrder } from "./GradesSection.utils";
import type { CourseGradeSource, GradeEntry } from "./GradesSection.types";

// Grades grouped by division (live plus my draft), the open dialog, and every way to add, move or remove one.
export const useGradesSection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isReadOnly = useIsReadOnly();
  const { createRow, archiveRow, deleteRow } = useAutosaveRow();
  const { reorder } = useAutosaveList();
  const { divisions, divisionOptions, isLoading: isLoadingDivisions } = useDivisions();
  const { grades, newRowIds, isLoading: isLoadingGrades } = useGrades();
  const { leaders, isLoading: isLoadingLeaders } = useDivisionLeaders();

  const { data: liveCourseGrades = [], isLoading: isLoadingCourseGrades } = useQuery({
    queryKey: COURSE_GRADES_QUERY_KEYS.list(schoolId),
    queryFn: () => getCourseGrades(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayCourseGrades = useOverlayRows<CourseGradeSource>({
    liveRows: liveCourseGrades,
    tableName: COURSE_GRADES_TABLE,
    keyField: "id",
  });
  const courseCounts = useMemo(
    () => getCourseCounts(overlayCourseGrades.map((overlayRow) => overlayRow.row)),
    [overlayCourseGrades],
  );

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
