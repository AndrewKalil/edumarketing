import { createElement, useCallback, useMemo } from "react";
import { Button, Spin, Tag, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { BoardPage, SortableList, StickyBar } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { CategoryDialog } from "./CategoryDialog";
import { CategoryGroup } from "./CategoryGroup";
import { CourseFilters } from "./CourseFilters";
import { COURSE_ICON_SIZE, COURSES_COPY } from "./CoursesSection.constants";
import { useCoursesSection } from "./CoursesSection.hooks";
import type { CategoryEntry } from "./CoursesSection.types";

// Every course, grouped by category, with filters. Everything autosaves into my draft.
export const CoursesSection = () => {
  useSetPageTitle(COURSES_COPY.title);
  const {
    isLoading,
    isReadOnly,
    isFiltering,
    courseCount,
    hasCategories,
    categoryEntries,
    categoryOptions,
    gradeOptions,
    search,
    categoryId,
    gradeId,
    dialog,
    onCategoryFilterChangeHandler,
    onGradeFilterChangeHandler,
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
  } = useCoursesSection();

  const countBadge = useMemo(() => createElement(Tag, null, courseCount), [courseCount]);
  useSetTitleBadge(countBadge);

  const renderCategoryHandler = useCallback(
    (entry: CategoryEntry) =>
      createElement(CategoryGroup, {
        entry,
        isReadOnly,
        isDragDisabled: isFiltering,
        onAddCourse: onAddCourseHandler,
        onRename: onRenameCategoryHandler,
        onArchive: onArchiveCategoryHandler,
        onOpenCourse: onOpenCourseHandler,
        onArchiveCourse: onArchiveCourseHandler,
        onReorderCourses: onReorderCoursesHandler,
      }),
    [
      isReadOnly,
      isFiltering,
      onAddCourseHandler,
      onRenameCategoryHandler,
      onArchiveCategoryHandler,
      onOpenCourseHandler,
      onArchiveCourseHandler,
      onReorderCoursesHandler,
    ],
  );

  if (isLoading) return <Spin aria-label={COURSES_COPY.loading} />;

  return (
    <BoardPage
      actions={
        <Tooltip title={COURSES_COPY.addCourse}>
          <Button
            type="primary"
            aria-label={COURSES_COPY.addCourse}
            disabled={isReadOnly}
            icon={<Plus size={COURSE_ICON_SIZE} aria-hidden="true" />}
            onClick={onAddFromTopBarHandler}
          />
        </Tooltip>
      }
    >
      <div className="flex min-w-0 flex-col gap-4">
        {hasCategories && (
          <StickyBar>
            <CourseFilters
            search={search}
            categoryId={categoryId}
            gradeId={gradeId}
            categoryOptions={categoryOptions}
            gradeOptions={gradeOptions}
            onSearchChange={onSearchChangeHandler}
            onCategoryChange={onCategoryFilterChangeHandler}
            onGradeChange={onGradeFilterChangeHandler}
            />
          </StickyBar>
        )}
        <section className="flex min-w-0 flex-col gap-4 rounded-2xl bg-[color:var(--color-white)] p-4 md:p-5">
          {isFiltering && categoryEntries.length === 0 ? (
            <p className="m-0 py-6 text-center text-sm text-[color:var(--color-muted)]">{COURSES_COPY.noMatches}</p>
          ) : (
            <SortableList<CategoryEntry>
              items={categoryEntries}
              variant="plain"
              itemClassName="pb-4"
              isDisabled={isReadOnly || isFiltering}
              getHandleLabel={getCategoryHandleLabel}
              renderItem={renderCategoryHandler}
              onReorder={onReorderCategoriesHandler}
            />
          )}
          {!isReadOnly && (
            <Button
              type="dashed"
              block
              icon={<Plus size={COURSE_ICON_SIZE} aria-hidden="true" />}
              className="!h-11 !rounded-xl"
              onClick={onAddCategoryHandler}
            >
              {COURSES_COPY.addCategory}
            </Button>
          )}
        </section>
      </div>
      <CategoryDialog state={dialog} onConfirm={onDialogConfirmHandler} onCancel={onDialogCancelHandler} />
    </BoardPage>
  );
};
