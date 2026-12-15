export enum DocumentSort {
  Name = "name",
  Size = "size",
}

export enum UploadRefusal {
  TooManyFiles = "too-many-files",
  NotEnoughStorage = "not-enough-storage",
}

// What a document that was just dropped is doing in the background.
export enum DocumentUploadStatus {
  Uploading = "uploading",
  Failed = "failed",
}

export const DOCUMENT_UPLOAD_CONCURRENCY = 3;
export const DOCUMENT_UPLOAD_MAX_FILES = 5;
// A drop that holds photos may be a whole guide, merged into one PDF.
export const DOCUMENT_COMBINE_MAX_FILES = 20;

// URL params that open the document modal: ?setup=id,id (one task per id) or ?edit=id (one document).
export const DOCUMENT_SETUP_PARAM = "setup";
export const DOCUMENT_EDIT_PARAM = "edit";
export const DOCUMENT_ID_SEPARATOR = ",";
