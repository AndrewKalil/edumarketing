import cn from "classnames";
import { BookOpen, FileText } from "lucide-react";

import { COURSE_PAGE_COPY, COURSE_PAGE_ICON_SIZE } from "../../../CourseEditPage.constants";
import { useGradeListItem } from "./GradeListItem.hooks";
import type { GradeListItemProps } from "./GradeListItem.types";

// One taught grade: its title, and a book and a document icon that turn green once set.
export const GradeListItem = (props: GradeListItemProps) => {
  const { taughtGrade, isSelected } = props;
  const { grade, hasBooks, hasCurriculum } = taughtGrade;
  const { onSelectHandler } = useGradeListItem(props);
  const booksLabel = hasBooks ? COURSE_PAGE_COPY.hasBooks : COURSE_PAGE_COPY.noBooks;
  const curriculumLabel = hasCurriculum ? COURSE_PAGE_COPY.hasCurriculum : COURSE_PAGE_COPY.noCurriculum;

  return (
    <button
      type="button"
      aria-current={isSelected}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg border-0 px-3 py-2 text-left text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]",
        isSelected
          ? "bg-[color:var(--color-tint-1)] font-medium text-[color:var(--color-primary)]"
          : "bg-transparent text-[color:var(--color-ink)] hover:bg-[color:var(--color-tint-2)]",
      )}
      onClick={onSelectHandler}
    >
      <span className="min-w-0 flex-1 truncate">{grade.title}</span>
      <span
        role="img"
        aria-label={booksLabel}
        title={booksLabel}
        className={hasBooks ? "inline-flex text-[color:var(--color-success)]" : "inline-flex text-[color:var(--color-muted)]"}
      >
        <BookOpen size={COURSE_PAGE_ICON_SIZE} aria-hidden="true" />
      </span>
      <span
        role="img"
        aria-label={curriculumLabel}
        title={curriculumLabel}
        className={hasCurriculum ? "inline-flex text-[color:var(--color-success)]" : "inline-flex text-[color:var(--color-muted)]"}
      >
        <FileText size={COURSE_PAGE_ICON_SIZE} aria-hidden="true" />
      </span>
    </button>
  );
};
