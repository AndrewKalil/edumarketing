import { Button } from "antd";
import { Copy } from "lucide-react";

import { TextAreaField } from "~components";
import { COURSE_GRADES_TABLE, CourseGradeField } from "~services";

import { BOOK_LIST_INPUT_PREFIX, BOOK_LIST_ROWS, COURSE_PAGE_COPY, COURSE_PAGE_ICON_SIZE } from "../../CourseEditPage.constants";
import { CurriculumField } from "../CurriculumField";
import type { GradeMaterialsPanelProps } from "./GradeMaterialsPanel.types";

// The open grade's book list and curriculum. Choosing another grade blurs the book list first, so it saves.
export const GradeMaterialsPanel = (props: GradeMaterialsPanelProps) => {
  const { taughtGrade, canCopy, onCopy } = props;
  const { row, grade } = taughtGrade;

  return (
    <div className="flex min-w-0 flex-col gap-5 rounded-2xl bg-[color:var(--color-tint-2)] p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="m-0 min-w-0 flex-1 truncate text-base font-semibold text-[color:var(--color-ink)]">{grade.title}</h3>
        {canCopy && (
          <Button
            type="text"
            shape="round"
            icon={<Copy size={COURSE_PAGE_ICON_SIZE} aria-hidden="true" />}
            className="!text-[color:var(--color-primary)]"
            onClick={onCopy}
          >
            {COURSE_PAGE_COPY.copyToOtherGrades}
          </Button>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <TextAreaField
          label={COURSE_PAGE_COPY.bookListLabel}
          tableName={COURSE_GRADES_TABLE}
          rowId={row.id}
          field={CourseGradeField.BookList}
          inputId={`${BOOK_LIST_INPUT_PREFIX}${row.id}`}
          effectiveValue={row.bookList}
          rows={BOOK_LIST_ROWS}
        />
        <p className="m-0 text-xs text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.bookListHelp}</p>
      </div>
      <CurriculumField courseGradeId={row.id} documentId={row.curriculumDocumentId} />
    </div>
  );
};
