import { TeacherCourseChip } from "./TeacherCourseChip";
import { TEACHER_COURSES_COPY } from "./TeacherCourses.constants";
import { useTeacherCourses } from "./TeacherCourses.hooks";
import type { TeacherCoursesProps } from "./TeacherCourses.types";

// "Courses taught": every course of the school as a chip, grouped by category. A ticked chip is a course this
// teacher teaches.
export const TeacherCourses = (props: TeacherCoursesProps) => {
  const { groups, linkIdByCourseId, isReadOnly, onToggleCourseHandler } = useTeacherCourses(props);

  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
      <legend className="mb-2 p-0 text-sm font-medium text-[color:var(--color-ink)]">{TEACHER_COURSES_COPY.label}</legend>
      {groups.length === 0 && <p className="m-0 text-sm text-[color:var(--color-muted)]">{TEACHER_COURSES_COPY.empty}</p>}
      {groups.map(({ category, courses }) => (
        <div key={category.id} className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
          <span className="shrink-0 pt-1.5 text-[13px] text-[color:var(--color-muted)] sm:w-36">{category.name}</span>
          <div className="flex min-w-0 flex-wrap gap-2">
            {courses.map((course) => (
              <TeacherCourseChip
                key={course.id}
                course={course}
                isTaught={linkIdByCourseId.has(course.id)}
                isReadOnly={isReadOnly}
                onToggle={onToggleCourseHandler}
              />
            ))}
          </div>
        </div>
      ))}
      <p className="m-0 text-xs text-[color:var(--color-muted)]">{TEACHER_COURSES_COPY.hint}</p>
    </fieldset>
  );
};
