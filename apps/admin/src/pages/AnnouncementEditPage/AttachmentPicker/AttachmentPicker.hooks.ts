import { useCallback, useMemo } from "react";
import { ChangeOp, DocumentType } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useAutosaveRow, useCurrentSchool } from "~hooks";
import { useDraftStatus, useOverlayRows } from "~providers";
import {
  ANNOUNCEMENTS_TABLE,
  AnnouncementField,
  DOCUMENTS_QUERY_KEYS,
  DOCUMENTS_TABLE,
  getDocuments,
} from "~services";
import type { SchoolDocument } from "~services";

import { ATTACHMENT_PICKER_COPY } from "./AttachmentPicker.constants";
import type { AttachmentOption, AttachmentPickerProps } from "./AttachmentPicker.types";

// Existing documents (live plus my draft) to pick from, or a new one created in the draft and linked in one go.
export const useAttachmentPicker = (options: AttachmentPickerProps) => {
  const { announcementId, documentId } = options;
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { createRow } = useAutosaveRow();
  const { enqueue } = useDraftStatus();

  const { data: liveDocuments = [] } = useQuery({
    queryKey: DOCUMENTS_QUERY_KEYS.list(schoolId),
    queryFn: () => getDocuments(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayDocuments = useOverlayRows<SchoolDocument>({
    liveRows: liveDocuments,
    tableName: DOCUMENTS_TABLE,
    keyField: "id",
  });

  const documentOptions = useMemo<AttachmentOption[]>(
    () =>
      overlayDocuments
        .filter((overlay) => !overlay.row.archivedAt)
        .map((overlay) => ({
          value: overlay.row.id,
          label: overlay.row.name || ATTACHMENT_PICKER_COPY.untitledDocument,
        })),
    [overlayDocuments],
  );

  const selected = overlayDocuments.find((overlay) => overlay.row.id === documentId) ?? null;
  const newDocument =
    selected !== null && selected.isNew
      ? { id: selected.row.id, name: selected.row.name ?? "", fileMediaId: selected.row.fileMediaId ?? null }
      : null;

  const recordDocumentLink = useCallback(
    (value: string | null) =>
      enqueue({
        changes: [
          {
            op: ChangeOp.Update,
            tableName: ANNOUNCEMENTS_TABLE,
            rowId: announcementId,
            field: AnnouncementField.DocumentId,
            value,
          },
        ],
      }),
    [enqueue, announcementId],
  );

  const onUploadNewHandler = useCallback(() => {
    const newDocumentId = createRow({
      tableName: DOCUMENTS_TABLE,
      initialValues: { name: "", type: DocumentType.AnnouncementAttachment },
    });
    recordDocumentLink(newDocumentId);
  }, [createRow, recordDocumentLink]);

  const onRemoveHandler = useCallback(() => recordDocumentLink(null), [recordDocumentLink]);

  return { documentOptions, newDocument, onUploadNewHandler, onRemoveHandler };
};
