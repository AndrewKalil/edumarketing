import { useCallback, useMemo } from "react";
import type { CheckboxChangeEvent } from "antd";

import { DOCUMENT_TYPE_LABELS, DOCUMENT_TYPE_ORDER } from "~services";

import { ALL_TYPES, ALL_YEARS } from "../../DocumentsPage.constants";
import type { DocumentsFilterFieldsProps } from "./DocumentsFilterFields.types";

// The chips work with null for "all"; the page works with the ALL_* values.
export const useDocumentsFilterFields = (options: DocumentsFilterFieldsProps) => {
  const { schoolYears, yearFilter, onTypeChange, onYearChange, onShowArchivedChange } = options;

  const typeOptions = useMemo(
    () => DOCUMENT_TYPE_ORDER.map((type) => ({ value: type, label: DOCUMENT_TYPE_LABELS[type] })),
    [],
  );
  const yearOptions = useMemo(
    () => schoolYears.filter((year) => year.archivedAt === null).map((year) => ({ value: year.id, label: year.label })),
    [schoolYears],
  );

  const onTypeChangeHandler = useCallback(
    (value: string | null) => onTypeChange(value ?? ALL_TYPES),
    [onTypeChange],
  );
  const onYearChangeHandler = useCallback(
    (value: string | null) => onYearChange(value ?? ALL_YEARS),
    [onYearChange],
  );
  const onShowArchivedChangeHandler = useCallback(
    (event: CheckboxChangeEvent) => onShowArchivedChange(event.target.checked),
    [onShowArchivedChange],
  );

  return {
    typeOptions,
    yearOptions,
    yearValue: yearFilter === ALL_YEARS ? null : yearFilter,
    onTypeChangeHandler,
    onYearChangeHandler,
    onShowArchivedChangeHandler,
  };
};
