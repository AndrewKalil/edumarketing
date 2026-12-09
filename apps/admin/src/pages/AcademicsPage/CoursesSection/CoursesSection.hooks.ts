import { useCallback, useMemo, useState } from "react";
import { getUniqueSlug } from "@edumarketing/domain";
import { generatePath, useDebounce } from "@kalortech/shared-logic";
import { useNavigate } from "react-router-dom";
import type { ChangeEvent } from "react";

import {
  useAutosaveList,
  useAutosaveRow,
  useCourseCategories,
  useCourseGrades,
  useCourses,
  useGrades,
  useIsReadOnly,
} from "~hooks";
import { COURSE_CATEGORIES_TABLE, COURSE_GRADES_TABLE, COURSES_TABLE, CourseCategoryField } from "~services";

import { CategoryDialogMode, COURSE_PAGE_LINK, COURSES_COPY, SEARCH_DEBOUNCE_MS } from "./CoursesSection.constants";
import { getCategoryEntries, getNextSortOrder, isFilteringCourses } from "./CoursesSection.utils";
import type { CategoryDialogState, CategoryEntry, CourseEntry, FilterOption } from "./CoursesSection.types";

// Courses grouped by category (live plus my draft), the filters, the category dialog, and every way to add, move or
// remove a course or a category.
export const useCoursesSection = () => {
  const navigate = useNavigate();
  const isReadOnly = useIsReadOnly();
  const { createRow, archiveRow, deleteRow } = useAutosaveRow();
  const { commitAll, reorder } = useAutosaveList();
  const { categories, newRowIds: newCategoryIds, isLoading: isLoadingCategories } = useCourseCategories();
  const { courses, takenSlugs, newRowIds: newCourseIds, isLoading: isLoadingCourses } = useCourses();
  const { courseGrades, newRowIds: newCourseGradeIds, isLoading: isLoadingCourseGrades } = useCourseGrades();
  const { grades, isLoading: isLoadingGrades } = useGrades();

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [gradeId, setGradeId] = useState<string | null>(null);
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS);
  const filters = useMemo(() => ({ search: debouncedSearch, categoryId, gradeId }), [debouncedSearch, categoryId, gradeId]);
  const isFiltering = isFilteringCourses(filters);

  const categoryEntries = useMemo(
    () => getCategoryEntries({ categories, courses, courseGrades, grades, filters }),
    [categories, courses, courseGrades, grades, filters],
  );
  const categoryOptions = useMemo<FilterOption[]>(
    () => categories.map((category) => ({ value: category.id, label: category.name })),
    [categories],
  );
  const gradeOptions = useMemo<FilterOption[]>(
    () => grades.map((grade) => ({ value: grade.id, label: grade.title })),
    [grades],
  );

  const [dialog, setDialog] = useState<CategoryDialogState | null>(null);

  const onSearchChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value), []);

  // A new course is named on its own page, so it opens there straight away.
  const onAddCourseHandler = useCallback(
    (targetCategoryId: string) => {
      if (isReadOnly) return;
      const courseId = createRow({
        tableName: COURSES_TABLE,
        initialValues: {
          categoryId: targetCategoryId,
          name: COURSES_COPY.newCourse,
          slug: getUniqueSlug(COURSES_COPY.newCourse, takenSlugs),
          showOnSite: true,
          sortOrder: getNextSortOrder(courses.filter((course) => course.categoryId === targetCategoryId)),
        },
      });
      navigate(generatePath(COURSE_PAGE_LINK, { courseId }));
    },
    [isReadOnly, createRow, takenSlugs, courses, navigate],
  );

  const onAddCategoryHandler = useCallback(() => {
    setDialog({ mode: CategoryDialogMode.New, categoryId: null, name: "" });
  }, []);

  // The top-bar plus adds to the first category; with none yet, the category comes first.
  const firstCategoryId = categories[0]?.id ?? null;
  const onAddFromTopBarHandler = useCallback(() => {
    if (firstCategoryId === null) onAddCategoryHandler();
    else onAddCourseHandler(firstCategoryId);
  }, [firstCategoryId, onAddCategoryHandler, onAddCourseHandler]);

  const onOpenCourseHandler = useCallback(
    (courseId: string) => navigate(generatePath(COURSE_PAGE_LINK, { courseId })),
    [navigate],
  );

  // A course made in this draft is deleted with its grade rows; a live one is archived.
  const onArchiveCourseHandler = useCallback(
    (courseId: string) => {
      if (!newCourseIds.has(courseId)) {
        archiveRow({ tableName: COURSES_TABLE, rowId: courseId });
        return;
      }
      courseGrades
        .filter((row) => row.courseId === courseId && newCourseGradeIds.has(row.id))
        .forEach((row) => deleteRow({ tableName: COURSE_GRADES_TABLE, rowId: row.id }));
      deleteRow({ tableName: COURSES_TABLE, rowId: courseId });
    },
    [newCourseIds, newCourseGradeIds, courseGrades, archiveRow, deleteRow],
  );

  const onReorderCoursesHandler = useCallback(
    (entries: CourseEntry[]) =>
      reorder({
        tableName: COURSES_TABLE,
        orderedIds: entries.map((entry) => entry.id),
        currentRows: entries.map((entry) => ({ id: entry.id, sortOrder: entry.course.sortOrder })),
      }),
    [reorder],
  );

  const onReorderCategoriesHandler = useCallback(
    (entries: CategoryEntry[]) =>
      reorder({
        tableName: COURSE_CATEGORIES_TABLE,
        orderedIds: entries.map((entry) => entry.id),
        currentRows: entries.map((entry) => ({ id: entry.id, sortOrder: entry.category.sortOrder })),
      }),
    [reorder],
  );

  const onRenameCategoryHandler = useCallback(
    (targetCategoryId: string) => {
      const category = categories.find((item) => item.id === targetCategoryId);
      if (category) setDialog({ mode: CategoryDialogMode.Rename, categoryId: category.id, name: category.name });
    },
    [categories],
  );

  // Offered only for an empty category. One made in this draft is deleted; a live one is archived.
  const onArchiveCategoryHandler = useCallback(
    (targetCategoryId: string) => {
      const target = { tableName: COURSE_CATEGORIES_TABLE, rowId: targetCategoryId };
      if (newCategoryIds.has(targetCategoryId)) deleteRow(target);
      else archiveRow(target);
      if (categoryId === targetCategoryId) setCategoryId(null);
    },
    [newCategoryIds, categoryId, deleteRow, archiveRow],
  );

  const getCategoryHandleLabel = useCallback(
    (entry: CategoryEntry) => COURSES_COPY.reorderCategory(entry.category.name),
    [],
  );

  const onDialogCancelHandler = useCallback(() => setDialog(null), []);

  const onDialogConfirmHandler = useCallback(
    (name: string) => {
      if (dialog === null || isReadOnly) return;
      if (dialog.mode === CategoryDialogMode.New) {
        createRow({
          tableName: COURSE_CATEGORIES_TABLE,
          initialValues: { name, sortOrder: getNextSortOrder(categories) },
        });
      } else if (dialog.categoryId !== null) {
        commitAll([
          {
            tableName: COURSE_CATEGORIES_TABLE,
            rowId: dialog.categoryId,
            field: CourseCategoryField.Name,
            value: name,
            effectiveValue: dialog.name,
          },
        ]);
      }
      setDialog(null);
    },
    [dialog, isReadOnly, createRow, commitAll, categories],
  );

  return {
    isLoading: isLoadingCategories || isLoadingCourses || isLoadingCourseGrades || isLoadingGrades,
    isReadOnly,
    isFiltering,
    courseCount: courses.length,
    hasCategories: categories.length > 0,
    categoryEntries,
    categoryOptions,
    gradeOptions,
    search,
    categoryId,
    gradeId,
    dialog,
    onCategoryFilterChangeHandler: setCategoryId,
    onGradeFilterChangeHandler: setGradeId,
    onSearchChangeHandler,
    onAddCourseHandler,
    onAddCategoryHandler,
    onAddFromTopBarHandler,
    onOpenCourseHandler,
    onArchiveCourseHandler,
    onReorderCoursesHandler,
    onReorderCategoriesHandler,
    onRenameCategoryHandler,
    onArchiveCategoryHandler,
    getCategoryHandleLabel,
    onDialogCancelHandler,
    onDialogConfirmHandler,
  };
};
