import { Button, Tooltip } from "antd";
import { Archive } from "lucide-react";

import { ListRowStatus } from "~components";

import { COURSE_ICON_SIZE, COURSES_COPY } from "../CoursesSection.constants";
import { getCourseStatus } from "../CoursesSection.utils";
import { MaterialsIcons } from "../MaterialsIcons";
import { useCourseRow } from "./CourseRow.hooks";
import type { CourseRowProps } from "./CourseRow.types";

// One course: name, grade range, its one exception, and whether every grade has books and a curriculum.
// The row opens the course's page.
export const CourseRow = (props: CourseRowProps) => {
  const { entry, isReadOnly, toolClassName } = props;
  const { course, gradeRangeLabel, books, curriculum } = entry;
  const { onOpenHandler, onArchiveHandler } = useCourseRow(props);
  const status = getCourseStatus(course);

  return (
    <div className="flex min-w-0 items-center gap-1">
      <button
        type="button"
        aria-label={COURSES_COPY.openCourse(course.name)}
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-1 py-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]"
        onClick={onOpenHandler}
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium text-[color:var(--color-ink)]">{course.name}</span>
            <span className="truncate text-[13px] text-[color:var(--color-muted)]">
              {gradeRangeLabel || COURSES_COPY.noGrades}
            </span>
          </span>
          {status !== null && <ListRowStatus kind={status} label={COURSES_COPY.needsDescription} />}
        </span>
      </button>
      <MaterialsIcons books={books} curriculum={curriculum} />
      {!isReadOnly && (
        <Tooltip title={COURSES_COPY.archive}>
          <Button
            type="text"
            aria-label={COURSES_COPY.archiveCourse(course.name)}
            icon={<Archive size={COURSE_ICON_SIZE} aria-hidden="true" />}
            className={toolClassName}
            onClick={onArchiveHandler}
          />
        </Tooltip>
      )}
    </div>
  );
};
