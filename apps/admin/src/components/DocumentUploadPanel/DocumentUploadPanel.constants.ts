import { formatBytes } from "~utils";

export const PDF_EXTENSION_PATTERN = /\.pdf$/i;
export const PDF_ACCEPT = "application/pdf";

export const DOCUMENT_UPLOAD_COPY = {
  dropTitle: "Drop PDFs here, or choose files",
  dropHint: "Up to 5 PDFs at a time, 10 MB each.",
  checking: "Checking your files...",
  tooManyFiles: "You can upload up to 5 files at a time.",
  notEnoughStorage: (shortBytes: number) =>
    `These files need ${formatBytes(shortBytes)} more than your school has left. Archive old documents or upload fewer files.`,
  storageUnknown: "We could not check your storage space. Try again.",
  rejectedTitle: "Nothing was uploaded. Fix these files and drop them again:",
};
