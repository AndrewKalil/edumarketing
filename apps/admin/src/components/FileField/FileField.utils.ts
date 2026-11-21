import { PDF_MIME_TYPE } from "~services";
import { formatBytes } from "~utils";

import { FILE_FIELD_COPY, FileUploadErrorCode, MAX_PDF_BYTES, PDF_MAGIC_BYTES } from "./FileField.constants";
import type { FileUploadError } from "./FileField.types";

const readFirstBytes = async (file: File): Promise<string> => {
  const buffer = await file.slice(0, PDF_MAGIC_BYTES.length).arrayBuffer();
  return String.fromCharCode(...new Uint8Array(buffer));
};

// MIME type, the %PDF- header (a renamed .exe fails here) and the 10 MB limit.
export const validatePdf = async (file: File): Promise<FileUploadErrorCode | null> => {
  if (file.type !== PDF_MIME_TYPE) return FileUploadErrorCode.NotPdf;
  if ((await readFirstBytes(file)) !== PDF_MAGIC_BYTES) return FileUploadErrorCode.NotPdf;
  if (file.size > MAX_PDF_BYTES) return FileUploadErrorCode.TooLarge;
  return null;
};

export const getFileErrorMessage = (error: FileUploadError): string => {
  switch (error.code) {
    case FileUploadErrorCode.NotPdf:
      return FILE_FIELD_COPY.notPdf;
    case FileUploadErrorCode.TooLarge:
      return `This file is ${formatBytes(error.sizeBytes)}. The limit is ${formatBytes(MAX_PDF_BYTES)}. Try "Reduce file size" when saving the PDF.`;
    case FileUploadErrorCode.StorageFull:
      return FILE_FIELD_COPY.storageFull;
    case FileUploadErrorCode.UploadFailed:
      return FILE_FIELD_COPY.uploadFailed;
    default: {
      const exhaustive: never = error.code;
      throw new Error(`Unhandled file error: ${String(exhaustive)}`);
    }
  }
};

// "uuid-book-list.pdf" -> "book-list.pdf"
export const getFileNameFromPath = (path: string): string => {
  const baseName = path.slice(path.lastIndexOf("/") + 1);
  return baseName.replace(/^[0-9a-f-]{36}-/, "");
};
