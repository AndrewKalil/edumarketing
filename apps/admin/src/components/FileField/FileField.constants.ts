export enum FileUploadErrorCode {
  NotPdf = "not-pdf",
  TooLarge = "too-large",
  StorageFull = "storage-full",
  UploadFailed = "upload-failed",
}

export const MAX_PDF_BYTES = 10 * 1024 * 1024;
export const PDF_MIME_TYPE = "application/pdf";
export const PDF_MAGIC_BYTES = "%PDF-";
export const PDF_ACCEPT_ATTRIBUTE = "application/pdf";

export const FILE_FIELD_COPY = {
  dropzoneTitle: "Add a PDF",
  dropzoneHint: "PDF only, up to 10 MB.",
  uploading: "Uploading...",
  open: "Open",
  replace: "Replace file",
  remove: "Remove",
  removeDisabled: "A document needs a file. Replace it, or archive the document.",
  replaceHelp: "Pages that link to this document will use the new file once you publish.",
  retry: "Try again",
  notPdf: "Only PDF files can be uploaded. In Word or Google Docs, use File, Download, PDF.",
  storageFull: "Your school's photo and file storage is full. Remove files you no longer need, then try again.",
  uploadFailed: "The file could not be uploaded.",
};
