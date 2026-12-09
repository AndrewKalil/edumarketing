import { COURSE_PAGE_COPY } from "../../CourseEditPage.constants";
import { GradeChip } from "./GradeChip";
import type { GradeChipsProps } from "./GradeChips.types";

// "Taught in": every grade of the school as a chip, grouped by division. A ticked chip is a grade the course is
// taught in.
export const GradeChips = (props: GradeChipsProps) => {
  const { groups, taughtGradeIds, isReadOnly, onToggle } = props;

  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
      <legend className="mb-2 p-0 text-sm font-medium text-[color:var(--color-ink)]">{COURSE_PAGE_COPY.taughtIn}</legend>
      {groups.length === 0 && <p className="m-0 text-sm text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.noSchoolGrades}</p>}
      {groups.map((group) => (
        <div key={group.id} className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-start sm:gap-3">
          <span className="shrink-0 pt-1.5 text-[13px] text-[color:var(--color-muted)] sm:w-44">{group.name}</span>
          <div className="flex min-w-0 flex-wrap gap-2">
            {group.grades.map((grade) => (
              <GradeChip
                key={grade.id}
                grade={grade}
                isTaught={taughtGradeIds.has(grade.id)}
                isReadOnly={isReadOnly}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      ))}
    </fieldset>
  );
};
