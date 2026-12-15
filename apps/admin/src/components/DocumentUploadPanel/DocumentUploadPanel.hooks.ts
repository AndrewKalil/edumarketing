import { useCallback, useState } from "react";
import { ChangeOp } from "@edumarketing/domain";

import { DOCUMENT_COMBINE_MAX_FILES, DOCUMENT_UPLOAD_MAX_FILES, UploadRefusal } from "~constants";
import { useCurrentSchool } from "~hooks";
import { useDraftStatus } from "~providers";
import { DOCUMENTS_TABLE, PDF_MIME_TYPE, getStorageUsage, toSnakeCaseKeys } from "~services";
import { CombineRefusal, checkUploadAllowed, combineDocuments, formatBytes } from "~utils";
import type { DroppedDocument } from "~hooks";

import { MAX_DOCUMENT_BYTES, getFileErrorMessage, validateDocumentFile } from "../FileField";
import { DOCUMENT_UPLOAD_COPY, DOCUMENT_EXTENSION_PATTERN } from "./DocumentUploadPanel.constants";
import { getTypeValues } from "./DocumentUploadPanel.utils";
import type { DocumentUploadPanelProps, RejectedFile } from "./DocumentUploadPanel.types";

// Drop PDFs or photos: check the count, the room left and each file, merge photos into one PDF when there are several, then create one draft document per resulting file right away.
// The uploads themselves run in the background (useDocumentUploads); the setup modal opens straight after the drop.
export const useDocumentUpload = (options: DocumentUploadPanelProps) => {
  const { defaultYearId, presetType, onDropped } = options;
  const { school } = useCurrentSchool();
  const { enqueue } = useDraftStatus();
  const [notice, setNotice] = useState<string | null>(null);
  const [rejected, setRejected] = useState<RejectedFile[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isCombining, setIsCombining] = useState(false);
  const schoolId = school?.id ?? "";
  const startingYearId = defaultYearId === "all" || defaultYearId === "" ? null : defaultYearId;

  const addFiles = useCallback(
    async (files: File[]) => {
      setNotice(null);
      setRejected([]);
      setIsChecking(true);
      try {
        // A drop with photos may be a whole guide that becomes one PDF, so it may hold more files.
        const maxFiles = files.some((file) => file.type !== PDF_MIME_TYPE) ? DOCUMENT_COMBINE_MAX_FILES : DOCUMENT_UPLOAD_MAX_FILES;
        let usage;
        try {
          usage = await getStorageUsage(schoolId);
        } catch {
          setNotice(DOCUMENT_UPLOAD_COPY.storageUnknown);
          return;
        }
        const check = checkUploadAllowed({
          files,
          bytesUsed: usage.bytesUsed,
          bytesLimit: usage.bytesLimit,
          maxFiles,
        });
        if (!check.isAllowed) {
          setNotice(
            check.reason === UploadRefusal.TooManyFiles
              ? DOCUMENT_UPLOAD_COPY.tooManyFiles(maxFiles)
              : DOCUMENT_UPLOAD_COPY.notEnoughStorage(check.shortBytes),
          );
          return;
        }

        const validations = await Promise.all(files.map((file) => validateDocumentFile(file)));
        const problems = files.flatMap<RejectedFile>((file, index) => {
          const code = validations[index];
          return code === null
            ? []
            : [{ key: `${file.name}-${index}`, fileName: file.name, message: getFileErrorMessage({ code, sizeBytes: file.size, mimeType: file.type }) }];
        });
        if (problems.length > 0) {
          setRejected(problems);
          return;
        }

        setIsCombining(true);
        const combined = await combineDocuments({ files, maxBytes: MAX_DOCUMENT_BYTES });
        if ("refusal" in combined) {
          setNotice(
            combined.refusal === CombineRefusal.TooLarge
              ? DOCUMENT_UPLOAD_COPY.combinedTooLarge(formatBytes(combined.sizeBytes ?? 0), formatBytes(MAX_DOCUMENT_BYTES))
              : DOCUMENT_UPLOAD_COPY.combineRefusals[combined.refusal],
          );
          return;
        }
        const finalFiles = combined.isCombined ? [combined.file] : combined.files;

        const items = finalFiles.map<DroppedDocument>((file) => ({ documentId: crypto.randomUUID(), file }));
        // One batch, so every document reaches the draft together. The file is attached when its upload finishes.
        enqueue({
          isBatch: true,
          changes: items.map((item) => ({
              op: ChangeOp.Create,
              tableName: DOCUMENTS_TABLE,
              rowId: item.documentId,
              field: null,
              value: toSnakeCaseKeys({
                name: item.file.name.replace(DOCUMENT_EXTENSION_PATTERN, ""),
                schoolYearId: startingYearId,
                ...getTypeValues({ presetType }),
              }),
            })),
        });
        onDropped(items);
      } finally {
        setIsChecking(false);
        setIsCombining(false);
      }
    },
    [schoolId, startingYearId, presetType, enqueue, onDropped],
  );

  // antd calls beforeUpload once per file with the whole selection; act on the selection once, on its first file.
  const onFilesAddedHandler = useCallback(
    (file: File, files: File[]) => {
      if (file === files[0]) void addFiles(files);
      return false;
    },
    [addFiles],
  );

  return { notice, rejected, isChecking, isCombining, onFilesAddedHandler };
};
