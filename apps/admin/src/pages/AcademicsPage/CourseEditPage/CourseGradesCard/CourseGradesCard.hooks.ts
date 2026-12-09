import { useCallback, useMemo, useState } from "react";
import { Modal } from "antd";

import { useAutosaveList, useAutosaveRow, useDivisions, useGrades, useIsReadOnly } from "~hooks";
import { COURSE_GRADES_TABLE, CourseGradeField } from "~services";

import { COURSE_PAGE_COPY } from "../CourseEditPage.constants";
import { getGradeGroups, getTaughtGrades, hasMaterials } from "../CourseEditPage.utils";
import type { CourseGradesCardProps } from "./CourseGradesCard.types";

// The grades the course is taught in, which one is open, ticking and unticking grades (asking first when the grade
// has books or a curriculum), and copying one grade's materials to others.
export const useCourseGradesCard = (props: CourseGradesCardProps) => {
  const { course, courseRows } = props;
  const courseId = course.id;
  const isReadOnly = useIsReadOnly();
  const { createRow, deleteRow } = useAutosaveRow();
  const { commitAll } = useAutosaveList();
  const { grades } = useGrades();
  const { divisions } = useDivisions();

  const gradeGroups = useMemo(
    () => getGradeGroups({ grades, divisions, otherLabel: COURSE_PAGE_COPY.otherGrades }),
    [grades, divisions],
  );
  const taughtGrades = useMemo(() => getTaughtGrades({ rows: courseRows, grades }), [courseRows, grades]);
  const taughtGradeIds = useMemo(() => new Set(taughtGrades.map((taught) => taught.grade.id)), [taughtGrades]);

  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const selected = taughtGrades.find((taught) => taught.row.id === selectedRowId) ?? taughtGrades[0] ?? null;
  const copyTargets = useMemo(
    () => taughtGrades.filter((taught) => taught.row.id !== selected?.row.id),
    [taughtGrades, selected],
  );
  const [isCopyOpen, setIsCopyOpen] = useState(false);

  const onToggleGradeHandler = useCallback(
    (gradeId: string) => {
      if (isReadOnly) return;
      const row = courseRows.find((candidate) => candidate.gradeId === gradeId);
      if (!row) {
        setSelectedRowId(createRow({ tableName: COURSE_GRADES_TABLE, initialValues: { courseId, gradeId } }));
        return;
      }
      const removeRow = () => deleteRow({ tableName: COURSE_GRADES_TABLE, rowId: row.id });
      if (!hasMaterials(row)) {
        removeRow();
        return;
      }
      const gradeTitle = grades.find((grade) => grade.id === gradeId)?.title ?? "";
      Modal.confirm({
        title: COURSE_PAGE_COPY.removeGradeTitle(gradeTitle),
        content: COURSE_PAGE_COPY.removeGradeContent,
        okText: COURSE_PAGE_COPY.removeGradeOk,
        cancelText: COURSE_PAGE_COPY.cancel,
        okButtonProps: { danger: true },
        onOk: removeRow,
      });
    },
    [isReadOnly, courseRows, createRow, deleteRow, courseId, grades],
  );

  const onOpenCopyHandler = useCallback(() => setIsCopyOpen(true), []);
  const onCloseCopyHandler = useCallback(() => setIsCopyOpen(false), []);

  // One batch: every ticked grade gets this grade's book list and curriculum.
  const onConfirmCopyHandler = useCallback(
    (targetRowIds: string[]) => {
      if (selected !== null && !isReadOnly) {
        const { bookList, curriculumDocumentId } = selected.row;
        commitAll(
          copyTargets
            .filter((target) => targetRowIds.includes(target.row.id))
            .flatMap((target) => [
              {
                tableName: COURSE_GRADES_TABLE,
                rowId: target.row.id,
                field: CourseGradeField.BookList,
                value: bookList,
                effectiveValue: target.row.bookList,
              },
              {
                tableName: COURSE_GRADES_TABLE,
                rowId: target.row.id,
                field: CourseGradeField.CurriculumDocumentId,
                value: curriculumDocumentId,
                effectiveValue: target.row.curriculumDocumentId,
              },
            ]),
        );
      }
      setIsCopyOpen(false);
    },
    [selected, isReadOnly, copyTargets, commitAll],
  );

  return {
    isReadOnly,
    gradeGroups,
    taughtGrades,
    taughtGradeIds,
    selected,
    copyTargets,
    isCopyOpen,
    onToggleGradeHandler,
    onSelectRowHandler: setSelectedRowId,
    onOpenCopyHandler,
    onCloseCopyHandler,
    onConfirmCopyHandler,
  };
};
