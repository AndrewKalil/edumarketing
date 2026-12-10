import { createElement, useCallback } from "react";
import { Button, Tooltip } from "antd";
import { Archive, Pencil } from "lucide-react";

import { CategoryBadge, SheetGroup, SortableList } from "~components";

import { CourseRow } from "../CourseRow";
import { COURSE_ICON_SIZE, COURSES_COPY } from "../CoursesSection.constants";
import { useCategoryGroup } from "./CategoryGroup.hooks";
import styles from "./CategoryGroup.module.scss";
import type { CourseEntry } from "../CoursesSection.types";
import type { CategoryGroupProps } from "./CategoryGroup.types";

// One category: name, course count, Rename (and Archive while empty), Add course, and its courses in order.
export const CategoryGroup = (props: CategoryGroupProps) => {
  const { entry, isReadOnly, isDragDisabled, onOpenCourse, onArchiveCourse, onReorderCourses } = props;
  const { category, courseCount, entries } = entry;
  const { onAddCourseHandler, onRenameHandler, onArchiveHandler, getHandleLabel } = useCategoryGroup(props);

  const renderItemHandler = useCallback(
    (course: CourseEntry) =>
      createElement(CourseRow, {
        entry: course,
        isReadOnly,
        toolClassName: styles.tool,
        onOpen: onOpenCourse,
        onArchive: onArchiveCourse,
      }),
    [isReadOnly, onOpenCourse, onArchiveCourse],
  );

  return (
    <SheetGroup
      title={category.name}
      titleIcon={<CategoryBadge icon={category.icon} colour={category.colour} />}
      subtitle={COURSES_COPY.courseCount(courseCount)}
      tools={
        !isReadOnly && (
          <span className="flex items-center">
            <Tooltip title={COURSES_COPY.renameCategory}>
              <Button
                type="text"
                aria-label={COURSES_COPY.renameCategoryNamed(category.name)}
                icon={<Pencil size={COURSE_ICON_SIZE} aria-hidden="true" />}
                onClick={onRenameHandler}
              />
            </Tooltip>
            {courseCount === 0 && (
              <Tooltip title={COURSES_COPY.archive}>
                <Button
                  type="text"
                  aria-label={COURSES_COPY.archiveCategory(category.name)}
                  icon={<Archive size={COURSE_ICON_SIZE} aria-hidden="true" />}
                  onClick={onArchiveHandler}
                />
              </Tooltip>
            )}
          </span>
        )
      }
      actionLabel={COURSES_COPY.addCourse}
      actionAriaLabel={COURSES_COPY.addCourseTo(category.name)}
      isActionDisabled={isReadOnly}
      onAction={onAddCourseHandler}
    >
      {entries.length === 0 ? (
        <p className="m-0 rounded-lg bg-[color:var(--color-tint-2)] px-4 py-3 text-sm text-[color:var(--color-muted)]">
          {COURSES_COPY.emptyCategory}
        </p>
      ) : (
        <SortableList<CourseEntry>
          items={entries}
          variant="row"
          itemClassName={styles.item}
          handleClassName={styles.tool}
          isDisabled={isReadOnly || isDragDisabled}
          getHandleLabel={getHandleLabel}
          renderItem={renderItemHandler}
          onReorder={onReorderCourses}
        />
      )}
    </SheetGroup>
  );
};
