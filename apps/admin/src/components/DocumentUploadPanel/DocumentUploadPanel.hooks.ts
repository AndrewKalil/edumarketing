import { useCallback, useState } from "react";
import { ChangeOp, DocumentType } from "@edumarketing/domain";

import { DOCUMENT_COMBINE_MAX_FILES, DOCUMENT_UPLOAD_MAX_FILES, UploadRefusal } from "~constants";
import { useCurrentSchool } from "~hooks";
import { useDraftStatus } from "~providers";
import { DOCUMENTS_TABLE, PDF_MIME_TYPE, getStorageUsage, toSnakeCaseKeys } from "~services";
import { CombineRefusal, checkUploadAllowed, combineDocuments, formatBytes, willCombineFiles } from "~utils";
import type { DroppedDocument } from "~hooks";

import { MAX_DOCUMENT_BYTES, getFileErrorMessage, validateDocumentFile } from "../FileField";
import { DOCUMENT_UPLOAD_COPY, DOCUMENT_EXTENSION_PATTERN } from "./DocumentUploadPanel.constants";
import { getTypeValues } from "./DocumentUploadPanel.utils";
import type { CreateDocumentsOptions, DocumentUploadPanelProps, PendingDrop, RejectedFile } from "./DocumentUploadPanel.types";

// Drop PDFs or photos: check the files, ask for the page order when photos will be merged, then create the draft documents right away.
// The uploads themselves run in the background (useDocumentUploads); the setup modal opens straight after the drop.
export const useDocumentUpload = (options: DocumentUploadPanelProps) => {
  const { defaultYearId, presetType, onDropped } = options;
  const { school } = useCurrentSchool();
  const { enqueue } = useDraftStatus();
  const [notice, setNotice] = useState<string | null>(null);
  const [rejected, setRejected] = useState<RejectedFile[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isCombining, setIsCombining] = useState(false);
  const [pending, setPending] = useState<PendingDrop | null>(null);
  const schoolId = school?.id ?? "";
  const startingYearId = defaultYearId === "all" || defaultYearId === "" ? null : defaultYearId;

  // Count, room left and each file. False when something was wrong (the reason is already on screen).
  const checkFiles = useCallback(
    async (files: File[]): Promise<boolean> => {
      // A drop with photos may be a whole guide that becomes one PDF, so it may hold more files.
      const maxFiles = files.some((file) => file.type !== PDF_MIME_TYPE) ? DOCUMENT_COMBINE_MAX_FILES : DOCUMENT_UPLOAD_MAX_FILES;
      let usage;
      try {
        usage = await getStorageUsage(schoolId);
      } catch {
        setNotice(DOCUMENT_UPLOAD_COPY.storageUnknown);
        return false;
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
        return false;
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
        return false;
      }
      return true;
    },
    [schoolId],
  );

  // Optionally merge the photos into one Uniform guide PDF, then create one draft document per resulting file right away.
  const createDocuments = useCallback(
    async (options: CreateDocumentsOptions) => {
      const { files, isMerge } = options;
      setIsCombining(true);
      try {
        const combined = isMerge ? await combineDocuments({ files, maxBytes: MAX_DOCUMENT_BYTES }) : { isCombined: false as const, files };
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
              ...(isMerge ? { type: DocumentType.UniformGuide } : getTypeValues({ presetType })),
            }),
          })),
        });
        onDropped(items);
      } finally {
        setIsCombining(false);
      }
    },
    [startingYearId, presetType, enqueue, onDropped],
  );

  const addFiles = useCallback(
    async (files: File[]) => {
      setNotice(null);
      setRejected([]);
      setIsChecking(true);
      try {
        if (!(await checkFiles(files))) return;
        const pdfs = files.filter((file) => file.type === PDF_MIME_TYPE);
        // Only a Uniform guide is merged, and only when the person says so; the screen's own preset type (lunch menus) never is.
        if (presetType === undefined && willCombineFiles(files) && pdfs.length <= 1) {
          setPending({ pdf: pdfs[0] ?? null, photos: files.filter((file) => file.type !== PDF_MIME_TYPE) });
          return;
        }
        await createDocuments({ files, isMerge: false });
      } finally {
        setIsChecking(false);
      }
    },
    [checkFiles, createDocuments, presetType],
  );

  const onCombineHandler = useCallback(
    async (photos: File[]) => {
      const pdf = pending?.pdf ?? null;
      setPending(null);
      await createDocuments({ files: pdf ? [pdf, ...photos] : photos, isMerge: true });
    },
    [pending, createDocuments],
  );

  const onKeepSeparateHandler = useCallback(
    async (photos: File[]) => {
      const pdf = pending?.pdf ?? null;
      setPending(null);
      await createDocuments({ files: pdf ? [pdf, ...photos] : photos, isMerge: false });
    },
    [pending, createDocuments],
  );

  const onCancelOrderHandler = useCallback(() => setPending(null), []);

  // antd calls beforeUpload once per file with the whole selection; act on the selection once, on its first file.
  const onFilesAddedHandler = useCallback(
    (file: File, files: File[]) => {
      if (file === files[0]) void addFiles(files);
      return false;
    },
    [addFiles],
  );

  return { notice, rejected, isChecking, isCombining, pending, onFilesAddedHandler, onCombineHandler, onKeepSeparateHandler, onCancelOrderHandler };
};
