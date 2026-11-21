import { useCallback, useMemo } from "react";
import { ChangeOp, canEditDocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveRow, useCurrentSchool, useDocumentOverlay, usePermissions } from "~hooks";
import { useDraftStatus } from "~providers";
import { DOCUMENTS_TABLE, SCHOOL_YEARS_QUERY_KEYS, getSchoolYears } from "~services";

import { DOCUMENT_PICKER_COPY } from "./DocumentPicker.constants";
import type { DocumentPickerOption, DocumentPickerProps } from "./DocumentPicker.types";

// Existing documents (live plus my draft) to pick from, or a new one created in the draft and linked in one go.
export const useDocumentPicker = (options: DocumentPickerProps) => {
  const { tableName, rowId, field, effectiveValue, documentType, listedTypes } = options;
  const { school } = useCurrentSchool();
  const { membership } = usePermissions();
  const { createRow } = useAutosaveRow();
  const { enqueue } = useDraftStatus();
  const { entries } = useDocumentOverlay();
  const schoolId = school?.id ?? "";
  const listedTypesKey = (listedTypes ?? [documentType]).join(",");

  const { data: schoolYears = [] } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  // Callers pass a fresh array each render, so the list depends on its contents (listedTypesKey), not its identity.
  const documentOptions = useMemo<DocumentPickerOption[]>(() => {
    const yearLabels = new Map(schoolYears.map((year) => [year.id, year.label]));
    return entries
      .filter((entry) => entry.document.archivedAt === null && entry.document.type !== null && listedTypesKey.split(",").includes(entry.document.type))
      .map((entry) => {
        const { document } = entry;
        const yearLabel = document.schoolYearId === null ? null : (yearLabels.get(document.schoolYearId) ?? null);
        const details = [document.grade, yearLabel].filter(Boolean).join(DOCUMENT_PICKER_COPY.optionSeparator);
        const name = document.name || DOCUMENT_PICKER_COPY.untitledDocument;
        return {
          value: document.id,
          label: details === "" ? name : `${name}${DOCUMENT_PICKER_COPY.optionSeparator}${details}`,
        };
      });
  }, [entries, schoolYears, listedTypesKey]);

  const selected = entries.find((entry) => entry.document.id === effectiveValue) ?? null;
  const newDocument =
    selected !== null && selected.isNew
      ? { id: selected.document.id, name: selected.document.name, fileMediaId: selected.document.fileMediaId || null }
      : null;
  const canUpload = canEditDocumentType(membership, documentType);

  const recordDocumentLink = useCallback(
    (value: string | null) => enqueue({ changes: [{ op: ChangeOp.Update, tableName, rowId, field, value }] }),
    [enqueue, tableName, rowId, field],
  );

  const onUploadNewHandler = useCallback(() => {
    const newDocumentId = createRow({ tableName: DOCUMENTS_TABLE, initialValues: { name: "", type: documentType } });
    recordDocumentLink(newDocumentId);
  }, [createRow, recordDocumentLink, documentType]);

  const onRemoveHandler = useCallback(() => recordDocumentLink(null), [recordDocumentLink]);

  return { documentOptions, newDocument, canUpload, onUploadNewHandler, onRemoveHandler };
};
