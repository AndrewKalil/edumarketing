import { DocumentType } from "@edumarketing/domain";

import { DocumentPicker } from "~components";
import { COURSE_GRADES_TABLE, CourseGradeField, DOCUMENT_TYPE_ORDER } from "~services";

import { COURSE_PAGE_COPY } from "../../CourseEditPage.constants";
import type { CurriculumFieldProps } from "./CurriculumField.types";

// A grade's curriculum: any document from Documents, or a new one uploaded here.
export const CurriculumField = (props: CurriculumFieldProps) => {
  const { courseGradeId, documentId } = props;

  return (
    <div className="flex flex-col gap-1">
      <DocumentPicker
        label={COURSE_PAGE_COPY.curriculumLabel}
        tableName={COURSE_GRADES_TABLE}
        rowId={courseGradeId}
        field={CourseGradeField.CurriculumDocumentId}
        effectiveValue={documentId}
        documentType={DocumentType.Other}
        listedTypes={DOCUMENT_TYPE_ORDER}
      />
      <p className="m-0 text-xs text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.curriculumHelp}</p>
    </div>
  );
};
