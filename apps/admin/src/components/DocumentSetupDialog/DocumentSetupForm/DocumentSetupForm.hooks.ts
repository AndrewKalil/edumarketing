import { useCallback, useMemo } from "react";
import { DocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useCurrentSchool, usePermissions } from "~hooks";
import {
  DOCUMENT_GRADES,
  DOCUMENT_MISSING_FIELD_COPY,
  DOCUMENT_TYPE_LABELS,
  SCHOOL_YEARS_QUERY_KEYS,
  getSchoolYears,
} from "~services";
import { getCreatableDocumentTypes } from "~utils";

import type { DocumentSetupFormProps } from "./DocumentSetupForm.types";

// Type options are limited to what this person may create; the current type stays visible even if it is not one of them.
export const useDocumentSetupForm = (options: DocumentSetupFormProps) => {
  const { document, onRetryUpload } = options;
  const { school } = useCurrentSchool();
  const { membership } = usePermissions();
  const schoolId = school?.id ?? "";

  const { data: schoolYears } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const typeOptions = useMemo(() => {
    const creatable = getCreatableDocumentTypes(membership);
    const allowed = creatable.map((type) => ({ value: type, label: DOCUMENT_TYPE_LABELS[type] }));
    return document.type === null || creatable.includes(document.type)
      ? allowed
      : [...allowed, { value: document.type, label: DOCUMENT_TYPE_LABELS[document.type], disabled: true }];
  }, [membership, document.type]);

  const gradeOptions = useMemo(() => DOCUMENT_GRADES.map((grade) => ({ value: grade, label: grade })), []);
  const yearOptions = useMemo(
    () =>
      (schoolYears ?? [])
        .filter((year) => year.archivedAt === null)
        .map((year) => ({ value: year.id, label: year.label })),
    [schoolYears],
  );

  const isBookList = document.type === DocumentType.BookList;
  const typeMessage = document.type === null ? DOCUMENT_MISSING_FIELD_COPY.type : null;
  const gradeMessage = isBookList && document.grade === null ? DOCUMENT_MISSING_FIELD_COPY.grade : null;

  const onRetryUploadHandler = useCallback(() => onRetryUpload(document.id), [onRetryUpload, document.id]);

  return { onRetryUploadHandler, typeOptions, gradeOptions, yearOptions, isBookList, typeMessage, gradeMessage };
};
