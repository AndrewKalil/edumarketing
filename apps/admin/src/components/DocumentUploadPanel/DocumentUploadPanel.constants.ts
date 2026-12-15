import { DOCUMENT_COMBINE_MAX_FILES, DOCUMENT_UPLOAD_MAX_FILES } from "~constants";
import { DOCUMENT_MIME_TYPES } from "~services";
import { CombineRefusal, formatBytes } from "~utils";

export const DOCUMENT_EXTENSION_PATTERN = /\.(pdf|jpe?g|png|webp)$/i;
export const DOCUMENT_ACCEPT = DOCUMENT_MIME_TYPES.join(",");

export const DOCUMENT_UPLOAD_COPY = {
  dropTitle: "Drop PDFs or photos here, or choose files",
  dropHint: `Up to ${DOCUMENT_COMBINE_MAX_FILES} photos, or ${DOCUMENT_UPLOAD_MAX_FILES} PDFs, at a time, 10 MB each. Photos dropped together become one PDF.`,
  checking: "Checking your files...",
  tooManyFiles: (limit: number) => `You can upload up to ${limit} files at a time.`,
  combining: "Combining your files...",
  notEnoughStorage: (shortBytes: number) =>
    `These files need ${formatBytes(shortBytes)} more than your school has left. Archive old documents or upload fewer files.`,
  storageUnknown: "We could not check your storage space. Try again.",
  combineRefusals: {
    [CombineRefusal.TooManyPdfs]: "Add photos to one PDF at a time.",
    [CombineRefusal.PdfUnreadable]:
      "We can't add photos to this PDF. Upload the photos on their own, or use an unprotected PDF.",
    [CombineRefusal.PhotoUnreadable]: "We could not read one of the photos. Check the files and try again.",
  },
  combinedTooLarge: (sizeLabel: string, limitLabel: string) =>
    `The combined PDF is ${sizeLabel}, over the ${limitLabel} limit. Remove some photos and try again.`,
  rejectedTitle: "Nothing was uploaded. Fix these files and drop them again:",
};
