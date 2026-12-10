import { useCallback, useMemo } from "react";

import { useAutosaveRow, useCourseCategories, useCourses, useIsReadOnly, usePersonCourses } from "~hooks";
import { PERSON_COURSES_TABLE } from "~services";

import { getCourseGroups } from "./TeacherCourses.utils";
import type { TeacherCoursesProps } from "./TeacherCourses.types";

// The courses of the school, grouped by category, with the ones this teacher teaches ticked. Ticking adds a link
// to the draft; unticking removes it.
export const useTeacherCourses = (props: TeacherCoursesProps) => {
  const { person } = props;
  const personId = person.id;
  const isReadOnly = useIsReadOnly();
  const { createRow, deleteRow } = useAutosaveRow();
  const { courses } = useCourses();
  const { categories } = useCourseCategories();
  const { personCourses } = usePersonCourses();

  const groups = useMemo(() => getCourseGroups(categories, courses), [categories, courses]);
  const linkIdByCourseId = useMemo(
    () => new Map(personCourses.filter((link) => link.personId === personId).map((link) => [link.courseId, link.id])),
    [personCourses, personId],
  );

  const onToggleCourseHandler = useCallback(
    (courseId: string) => {
      if (isReadOnly) return;
      const linkId = linkIdByCourseId.get(courseId);
      if (linkId === undefined) {
        createRow({ tableName: PERSON_COURSES_TABLE, initialValues: { personId, courseId } });
        return;
      }
      deleteRow({ tableName: PERSON_COURSES_TABLE, rowId: linkId });
    },
    [isReadOnly, linkIdByCourseId, createRow, deleteRow, personId],
  );

  return { groups, linkIdByCourseId, isReadOnly, onToggleCourseHandler };
};
