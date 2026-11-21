import { useCallback, useState } from "react";
import { ChangeOp } from "@edumarketing/domain";

import { DOCUMENT_UPLOAD_CONCURRENCY, DocumentUploadStatus, STORAGE_FULL_COPY } from "~constants";
import { useDraftStatus } from "~providers";
import { DOCUMENTS_TABLE, DocumentField, StorageFullError, uploadDocumentFile } from "~services";
import { runWithConcurrency } from "~utils";

import { useCurrentSchool } from "../useCurrentSchool";
import { DOCUMENT_UPLOAD_ERROR_COPY } from "./useDocumentUploads.constants";
import type { DocumentUpload, DroppedDocument, UseDocumentUploadsResult } from "./useDocumentUploads.types";

// Uploads for documents that were just dropped. The draft rows already exist; each finished upload points its row at the
// new media through the draft, so it works even if the person has moved on from the screen.
export const useDocumentUploads = (): UseDocumentUploadsResult => {
  const { school } = useCurrentSchool();
  const { enqueue } = useDraftStatus();
  const [uploads, setUploads] = useState<Record<string, DocumentUpload>>({});
  const schoolId = school?.id ?? "";

  const uploadOne = useCallback(
    async (item: DroppedDocument) => {
      const { documentId, file } = item;
      setUploads((previous) => ({
        ...previous,
        [documentId]: { status: DocumentUploadStatus.Uploading, file, errorMessage: null },
      }));
      try {
        const media = await uploadDocumentFile({ schoolId, file });
        enqueue({
          changes: [
            {
              op: ChangeOp.Update,
              tableName: DOCUMENTS_TABLE,
              rowId: documentId,
              field: DocumentField.FileMediaId,
              value: media.id,
            },
          ],
        });
        setUploads((previous) => Object.fromEntries(Object.entries(previous).filter(([key]) => key !== documentId)));
      } catch (error) {
        setUploads((previous) => ({
          ...previous,
          [documentId]: {
            status: DocumentUploadStatus.Failed,
            file,
            errorMessage: error instanceof StorageFullError ? STORAGE_FULL_COPY : DOCUMENT_UPLOAD_ERROR_COPY.uploadFailed,
          },
        }));
      }
    },
    [schoolId, enqueue],
  );

  const start = useCallback(
    (items: DroppedDocument[]) => {
      void runWithConcurrency({ items, limit: DOCUMENT_UPLOAD_CONCURRENCY, worker: uploadOne });
    },
    [uploadOne],
  );

  const retry = useCallback(
    (documentId: string) => {
      const upload = uploads[documentId];
      if (upload) void uploadOne({ documentId, file: upload.file });
    },
    [uploads, uploadOne],
  );

  return { uploads, start, retry };
};
