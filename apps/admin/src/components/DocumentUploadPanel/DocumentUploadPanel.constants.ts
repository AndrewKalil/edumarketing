import { DOCUMENT_MIME_TYPES } from "~services";
import { formatBytes } from "~utils";

export const DOCUMENT_EXTENSION_PATTERN = /\.(pdf|jpe?g|png|webp)$/i;
export const DOCUMENT_ACCEPT = DOCUMENT_MIME_TYPES.join(",");

export const DOCUMENT_UPLOAD_COPY = {
  dropTitle: "Drop PDFs or photos here, or choose files",
  dropHint: "Up to 5 files at a time, 10 MB each. PDF, JPG, PNG or WebP.",
  checking: "Checking your files...",
  tooManyFiles: "You can upload up to 5 files at a time.",
  notEnoughStorage: (shortBytes: number) =>
    `These files need ${formatBytes(shortBytes)} more than your school has left. Archive old documents or upload fewer files.`,
  storageUnknown: "We could not check your storage space. Try again.",
  rejectedTitle: "Nothing was uploaded. Fix these files and drop them again:",
};
