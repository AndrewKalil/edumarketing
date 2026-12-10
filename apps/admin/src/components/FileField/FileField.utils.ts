import { PDF_MIME_TYPE } from "~services";
import { formatBytes } from "~utils";

import { FILE_FIELD_COPY, FILE_SIGNATURES, FileUploadErrorCode, MAX_DOCUMENT_BYTES } from "./FileField.constants";
import type { FileUploadError } from "./FileField.types";

const hasSignature = async (file: File): Promise<boolean> => {
  const signature = FILE_SIGNATURES[file.type];
  if (signature === undefined) return false;
  const bytes = new Uint8Array(await file.slice(0, signature.length).arrayBuffer());
  return signature.every((expected, index) => expected === null || bytes[index] === expected);
};

// MIME type, the file's real header (a renamed .exe fails here) and the 10 MB limit.
export const validateDocumentFile = async (file: File): Promise<FileUploadErrorCode | null> => {
  if (!(await hasSignature(file))) return FileUploadErrorCode.UnsupportedType;
  if (file.size > MAX_DOCUMENT_BYTES) return FileUploadErrorCode.TooLarge;
  return null;
};

export const getFileErrorMessage = (error: FileUploadError): string => {
  switch (error.code) {
    case FileUploadErrorCode.UnsupportedType:
      return FILE_FIELD_COPY.unsupportedType;
    case FileUploadErrorCode.TooLarge:
      return error.mimeType === PDF_MIME_TYPE
        ? `This file is ${formatBytes(error.sizeBytes)}. The limit is ${formatBytes(MAX_DOCUMENT_BYTES)}. Try "Reduce file size" when saving the PDF.`
        : `This file is ${formatBytes(error.sizeBytes)}. The limit is ${formatBytes(MAX_DOCUMENT_BYTES)}. Try a smaller photo.`;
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
