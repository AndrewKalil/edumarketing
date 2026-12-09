import { useCallback } from "react";

import type { CourseRowProps } from "./CourseRow.types";

export const useCourseRow = (props: CourseRowProps) => {
  const { entry, onOpen, onArchive } = props;
  const courseId = entry.id;

  const onOpenHandler = useCallback(() => onOpen(courseId), [onOpen, courseId]);
  const onArchiveHandler = useCallback(() => onArchive(courseId), [onArchive, courseId]);

  return { onOpenHandler, onArchiveHandler };
};
