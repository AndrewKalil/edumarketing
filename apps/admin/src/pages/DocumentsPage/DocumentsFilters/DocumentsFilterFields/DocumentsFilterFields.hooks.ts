import { useCallback, useMemo } from "react";
import type { CheckboxChangeEvent } from "antd";

import { DOCUMENT_TYPE_LABELS, DOCUMENT_TYPE_ORDER } from "~services";

import { ALL_TYPES, ALL_YEARS, DOCUMENTS_PAGE_COPY } from "../../DocumentsPage.constants";
import type { DocumentsFilterFieldsProps } from "./DocumentsFilterFields.types";

// The shared Select hands its handlers an event; the page works with plain values.
export const useDocumentsFilterFields = (options: DocumentsFilterFieldsProps) => {
  const { schoolYears, onTypeChange, onYearChange, onShowArchivedChange } = options;

  const typeOptions = useMemo(
    () => [
      { value: ALL_TYPES, label: DOCUMENTS_PAGE_COPY.allTypes },
      ...DOCUMENT_TYPE_ORDER.map((type) => ({ value: type, label: DOCUMENT_TYPE_LABELS[type] })),
    ],
    [],
  );
  const yearOptions = useMemo(
    () => [
      { value: ALL_YEARS, label: DOCUMENTS_PAGE_COPY.allYears },
      ...schoolYears.filter((year) => year.archivedAt === null).map((year) => ({ value: year.id, label: year.label })),
    ],
    [schoolYears],
  );

  const onTypeChangeHandler = useCallback(
    (event: { target: { value: string } }) => onTypeChange(event.target.value),
    [onTypeChange],
  );
  const onYearChangeHandler = useCallback(
    (event: { target: { value: string } }) => onYearChange(event.target.value),
    [onYearChange],
  );
  const onShowArchivedChangeHandler = useCallback(
    (event: CheckboxChangeEvent) => onShowArchivedChange(event.target.checked),
    [onShowArchivedChange],
  );

  return { typeOptions, yearOptions, onTypeChangeHandler, onYearChangeHandler, onShowArchivedChangeHandler };
};
