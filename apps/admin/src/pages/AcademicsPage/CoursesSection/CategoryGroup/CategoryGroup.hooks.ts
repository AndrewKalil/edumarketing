import { useCallback } from "react";

import { COURSES_COPY } from "../CoursesSection.constants";
import type { CourseEntry } from "../CoursesSection.types";
import type { CategoryGroupProps } from "./CategoryGroup.types";

export const useCategoryGroup = (props: CategoryGroupProps) => {
  const { entry, onAddCourse, onRename, onArchive } = props;
  const categoryId = entry.id;

  const onAddCourseHandler = useCallback(() => onAddCourse(categoryId), [onAddCourse, categoryId]);
  const onRenameHandler = useCallback(() => onRename(categoryId), [onRename, categoryId]);
  const onArchiveHandler = useCallback(() => onArchive(categoryId), [onArchive, categoryId]);
  const getHandleLabel = useCallback((course: CourseEntry) => COURSES_COPY.reorderCourse(course.course.name), []);

  return { onAddCourseHandler, onRenameHandler, onArchiveHandler, getHandleLabel };
};
