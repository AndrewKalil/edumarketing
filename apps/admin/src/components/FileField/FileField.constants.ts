import { STORAGE_FULL_COPY } from "~constants";
import { DOCUMENT_MIME_TYPES, JPEG_MIME_TYPE, PDF_MIME_TYPE, PNG_MIME_TYPE, WEBP_MIME_TYPE } from "~services";

export enum FileUploadErrorCode {
  UnsupportedType = "unsupported-type",
  TooLarge = "too-large",
  StorageFull = "storage-full",
  UploadFailed = "upload-failed",
}

export const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;
export const DOCUMENT_ACCEPT_ATTRIBUTE = DOCUMENT_MIME_TYPES.join(",");

// Each file type starts with fixed bytes (a renamed .exe fails here). `null` is a byte that can be anything.
export const FILE_SIGNATURES: Record<string, (number | null)[]> = {
  [PDF_MIME_TYPE]: [0x25, 0x50, 0x44, 0x46, 0x2d],
  [JPEG_MIME_TYPE]: [0xff, 0xd8, 0xff],
  [PNG_MIME_TYPE]: [0x89, 0x50, 0x4e, 0x47],
  [WEBP_MIME_TYPE]: [0x52, 0x49, 0x46, 0x46, null, null, null, null, 0x57, 0x45, 0x42, 0x50],
};

export const FILE_FIELD_COPY = {
  dropzoneTitle: "Add a PDF or photo",
  dropzoneHint: "PDF, JPG, PNG or WebP, up to 10 MB.",
  uploading: "Uploading...",
  open: "Open",
  replace: "Replace file",
  remove: "Remove",
  removeDisabled: "A document needs a file. Replace it, or archive the document.",
  replaceHelp: "Pages that link to this document will use the new file once you publish.",
  retry: "Try again",
  unsupportedType: "Only PDF, JPG, PNG or WebP files can be uploaded. In Word or Google Docs, use File, Download, PDF.",
  storageFull: STORAGE_FULL_COPY,
  uploadFailed: "The file could not be uploaded.",
};
