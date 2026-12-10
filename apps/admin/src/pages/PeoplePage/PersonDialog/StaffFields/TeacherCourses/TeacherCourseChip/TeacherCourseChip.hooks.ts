import { useCallback } from "react";

import type { TeacherCourseChipProps } from "./TeacherCourseChip.types";

export const useTeacherCourseChip = (props: TeacherCourseChipProps) => {
  const { course, onToggle } = props;
  const onToggleHandler = useCallback(() => onToggle(course.id), [onToggle, course.id]);
  return { onToggleHandler };
};
