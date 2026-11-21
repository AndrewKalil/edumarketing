import { useCallback, useState } from "react";
import { ChangeOp } from "@edumarketing/domain";

import { DOCUMENT_UPLOAD_MAX_FILES, UploadRefusal } from "~constants";
import { useCurrentSchool } from "~hooks";
import { useDraftStatus } from "~providers";
import { DOCUMENTS_TABLE, getStorageUsage, toSnakeCaseKeys } from "~services";
import { checkUploadAllowed, guessGradeFromFileName } from "~utils";
import type { DroppedDocument } from "~hooks";

import { getFileErrorMessage, validatePdf } from "../FileField";
import { DOCUMENT_UPLOAD_COPY, PDF_EXTENSION_PATTERN } from "./DocumentUploadPanel.constants";
import { getTypeValues } from "./DocumentUploadPanel.utils";
import type { DocumentUploadPanelProps, RejectedFile } from "./DocumentUploadPanel.types";

// Drop PDFs: check the count, the room left and each file, then create one draft document per file right away.
// The uploads themselves run in the background (useDocumentUploads); the setup modal opens straight after the drop.
export const useDocumentUpload = (options: DocumentUploadPanelProps) => {
  const { defaultYearId, presetType, onDropped } = options;
  const { school } = useCurrentSchool();
  const { enqueue } = useDraftStatus();
  const [notice, setNotice] = useState<string | null>(null);
  const [rejected, setRejected] = useState<RejectedFile[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const schoolId = school?.id ?? "";
  const startingYearId = defaultYearId === "all" || defaultYearId === "" ? null : defaultYearId;

  const addFiles = useCallback(
    async (files: File[]) => {
      setNotice(null);
      setRejected([]);
      setIsChecking(true);
      try {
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
          maxFiles: DOCUMENT_UPLOAD_MAX_FILES,
        });
        if (!check.isAllowed) {
          setNotice(
            check.reason === UploadRefusal.TooManyFiles
              ? DOCUMENT_UPLOAD_COPY.tooManyFiles
              : DOCUMENT_UPLOAD_COPY.notEnoughStorage(check.shortBytes),
          );
          return;
        }

        const validations = await Promise.all(files.map((file) => validatePdf(file)));
        const problems = files.flatMap<RejectedFile>((file, index) => {
          const code = validations[index];
          return code === null
            ? []
            : [{ key: `${file.name}-${index}`, fileName: file.name, message: getFileErrorMessage({ code, sizeBytes: file.size }) }];
        });
        if (problems.length > 0) {
          setRejected(problems);
          return;
        }

        const items = files.map<DroppedDocument>((file) => ({ documentId: crypto.randomUUID(), file }));
        // One batch, so every document reaches the draft together. The file is attached when its upload finishes.
        enqueue({
          isBatch: true,
          changes: items.map((item) => {
            const grade = guessGradeFromFileName(item.file.name);
            return {
              op: ChangeOp.Create,
              tableName: DOCUMENTS_TABLE,
              rowId: item.documentId,
              field: null,
              value: toSnakeCaseKeys({
                name: item.file.name.replace(PDF_EXTENSION_PATTERN, ""),
                schoolYearId: startingYearId,
                ...getTypeValues({ presetType, grade }),
              }),
            };
          }),
        });
        onDropped(items);
      } finally {
        setIsChecking(false);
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

  return { notice, rejected, isChecking, onFilesAddedHandler };
};
