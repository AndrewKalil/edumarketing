import { createElement, useCallback, useMemo } from "react";
import { DocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import { message } from "antd";

import { UndoToast } from "~components";
import {
  useAutosaveRow,
  useCurrentSchool,
  useDocumentModalParams,
  useDocumentOverlay,
  useDocumentUploadFlow,
  useIsReadOnly,
  usePermissions,
} from "~hooks";
import { DOCUMENTS_TABLE, SCHOOL_YEARS_QUERY_KEYS, getSchoolYears } from "~services";
import { getCreatableDocumentTypes } from "~utils";

import {
  APPLICATION_FORM_COPY,
  APPLICATION_FORM_TOAST_KEY,
  APPLICATION_FORM_TOAST_SECONDS,
} from "../AdmissionsPage.constants";

// The school's one application form: the newest live document of that type. Upload and replace happen in the same
// dialogs as on the Documents page; removing archives it with a short Undo.
export const useApplicationFormCard = () => {
  const { entries } = useDocumentOverlay();
  const { membership } = usePermissions();
  const { school } = useCurrentSchool();
  const { openEdit } = useDocumentModalParams();
  const uploadFlow = useDocumentUploadFlow();
  const { archiveRow, restoreRow } = useAutosaveRow();
  const isReadOnly = useIsReadOnly();
  const schoolId = school?.id ?? "";

  const { data: schoolYears } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const form = useMemo(
    () =>
      entries
        .filter((entry) => entry.document.type === DocumentType.ApplicationForm && entry.document.archivedAt === null)
        .sort((first, second) => second.document.updatedAt.localeCompare(first.document.updatedAt))[0] ?? null,
    [entries],
  );
  const canUpload = useMemo(
    () => !isReadOnly && getCreatableDocumentTypes(membership).includes(DocumentType.ApplicationForm),
    [isReadOnly, membership],
  );
  const currentYearId = (schoolYears ?? []).find((year) => year.isCurrent)?.id ?? "";

  const formId = form?.document.id ?? null;
  const onReplaceHandler = useCallback(() => {
    if (formId !== null) openEdit(formId);
  }, [formId, openEdit]);

  const onRemoveHandler = useCallback(() => {
    if (formId === null) return;
    const target = { tableName: DOCUMENTS_TABLE, rowId: formId };
    archiveRow(target);
    const onUndo = () => {
      message.destroy(APPLICATION_FORM_TOAST_KEY);
      restoreRow(target);
    };
    message.open({
      key: APPLICATION_FORM_TOAST_KEY,
      duration: APPLICATION_FORM_TOAST_SECONDS,
      content: createElement(UndoToast, { message: APPLICATION_FORM_COPY.removed, onUndo }),
    });
  }, [formId, archiveRow, restoreRow]);

  return { form, canUpload, currentYearId, onReplaceHandler, onRemoveHandler, ...uploadFlow };
};
