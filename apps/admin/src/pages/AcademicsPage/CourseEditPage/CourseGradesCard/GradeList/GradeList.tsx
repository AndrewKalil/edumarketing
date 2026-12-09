import { COURSE_PAGE_COPY } from "../../CourseEditPage.constants";
import { GradeListItem } from "./GradeListItem";
import type { GradeListProps } from "./GradeList.types";

// The taught grades: a column beside the panel, a scrolling chip row above it on phones.
export const GradeList = (props: GradeListProps) => {
  const { taughtGrades, selectedRowId, onSelect } = props;

  return (
    <ul
      aria-label={COURSE_PAGE_COPY.gradeListLabel}
      className="m-0 flex min-w-0 list-none gap-2 overflow-x-auto p-0 pb-1 md:flex-col md:gap-1 md:overflow-visible md:pb-0"
    >
      {taughtGrades.map((taughtGrade) => (
        <li key={taughtGrade.row.id} className="shrink-0">
          <GradeListItem
            taughtGrade={taughtGrade}
            isSelected={taughtGrade.row.id === selectedRowId}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ul>
  );
};
