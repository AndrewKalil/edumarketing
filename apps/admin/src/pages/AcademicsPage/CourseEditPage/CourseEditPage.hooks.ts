import { useEffect, useMemo } from "react";
import { ChangeOp } from "@edumarketing/domain";
import { useParams } from "react-router-dom";

import { AcademicsSection, SchoolRoutePath } from "~constants";
import {
  useCourseCategories,
  useCourseGrades,
  useCourses,
  useCurrentSchool,
  useDivisions,
  useGrades,
  useIsReadOnly,
} from "~hooks";
import { useDraftStatus } from "~providers";
import { COURSES_TABLE, CourseField } from "~services";
import { getUniqueSlug } from "~utils";

import { getNextCourseSortOrder } from "./CourseEditPage.utils";
import type { CategoryOption } from "./CourseEditPage.types";

// The course (live plus my draft), its grade rows, and what the top bar needs. A course never published follows its
// name with its slug; a published one keeps its address.
export const useCourseEditPage = () => {
  const { courseId = "" } = useParams();
  const isReadOnly = useIsReadOnly();
  const { enqueue } = useDraftStatus();
  const { getSchoolPath } = useCurrentSchool();
  const { courses, takenSlugs, newRowIds, isLoading: isLoadingCourses } = useCourses();
  const { courseGrades, newRowIds: newCourseGradeIds, isLoading: isLoadingCourseGrades } = useCourseGrades();
  const { categories, isLoading: isLoadingCategories } = useCourseCategories();
  const { isLoading: isLoadingGrades } = useGrades();
  const { isLoading: isLoadingDivisions } = useDivisions();

  const course = courses.find((candidate) => candidate.id === courseId) ?? null;
  const courseRows = useMemo(() => courseGrades.filter((row) => row.courseId === courseId), [courseGrades, courseId]);
  const categoryOptions = useMemo<CategoryOption[]>(
    () => categories.map((category) => ({ value: category.id, label: category.name })),
    [categories],
  );
  const coursesPath = `${getSchoolPath(SchoolRoutePath.Academics)}/${AcademicsSection.Courses}`;

  const name = course?.name ?? "";
  const slug = course?.slug ?? "";
  const isUnpublished = course !== null && course.publishedAt === null;
  useEffect(() => {
    if (!isUnpublished || isReadOnly) return;
    const otherSlugs = new Set([...takenSlugs].filter((taken) => taken !== slug));
    const nextSlug = getUniqueSlug(name, otherSlugs);
    if (nextSlug === "" || nextSlug === slug) return;
    enqueue({
      changes: [{ op: ChangeOp.Update, tableName: COURSES_TABLE, rowId: courseId, field: CourseField.Slug, value: nextSlug }],
    });
  }, [isUnpublished, isReadOnly, name, slug, takenSlugs, courseId, enqueue]);

  const actionsProps = useMemo(
    () =>
      course === null
        ? null
        : {
            course,
            courseRows,
            isNew: newRowIds.has(course.id),
            newCourseGradeIds,
            takenSlugs,
            nextSortOrder: getNextCourseSortOrder(courses, course.categoryId),
            coursesPath,
          },
    [course, courseRows, newRowIds, newCourseGradeIds, takenSlugs, courses, coursesPath],
  );

  return {
    isLoading:
      isLoadingCourses || isLoadingCourseGrades || isLoadingCategories || isLoadingGrades || isLoadingDivisions,
    course,
    courseRows,
    categoryOptions,
    coursesPath,
    actionsProps,
  };
};
