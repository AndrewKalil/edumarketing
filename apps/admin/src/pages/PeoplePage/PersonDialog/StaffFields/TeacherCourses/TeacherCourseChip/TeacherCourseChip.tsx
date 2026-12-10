import cn from "classnames";
import { Check } from "lucide-react";

import { TEACHER_COURSE_ICON_SIZE } from "../TeacherCourses.constants";
import { useTeacherCourseChip } from "./TeacherCourseChip.hooks";
import type { TeacherCourseChipProps } from "./TeacherCourseChip.types";

// A toggle button: tinted with a tick when this teacher teaches the course. Space and Enter toggle it.
export const TeacherCourseChip = (props: TeacherCourseChipProps) => {
  const { course, isTaught, isReadOnly } = props;
  const { onToggleHandler } = useTeacherCourseChip(props);

  return (
    <button
      type="button"
      aria-pressed={isTaught}
      disabled={isReadOnly}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-lg border border-solid px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)] disabled:cursor-not-allowed",
        isTaught
          ? "border-transparent bg-[color:var(--color-tint-1)] font-medium text-[color:var(--color-primary)]"
          : "border-[color:var(--color-line)] bg-[color:var(--color-white)] text-[color:var(--color-ink)]",
        !isReadOnly && "cursor-pointer",
      )}
      onClick={onToggleHandler}
    >
      {isTaught && <Check size={TEACHER_COURSE_ICON_SIZE} aria-hidden="true" />}
      {course.name}
    </button>
  );
};
