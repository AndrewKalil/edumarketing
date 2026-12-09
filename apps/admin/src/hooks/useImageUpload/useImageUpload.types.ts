import type { ImageUploadErrorCode, ImageUploadStatus } from "./useImageUpload.constants";

export interface UseImageUploadOptions {
  schoolId: string;
  // Called with the new media id once alt text is confirmed and the media row exists.
  onConfirmed: (mediaId: string) => void;
}

export interface PendingImage {
  path: string;
  mimeType: string;
  sizeBytes: number;
  width: number;
  height: number;
  previewUrl: string;
  isSmall: boolean;
}

export interface ConfirmAltValues {
  altText: string;
  isDecorative: boolean;
}

export interface UseImageUploadResult {
  status: ImageUploadStatus;
  errorCode: ImageUploadErrorCode | null;
  pendingImage: PendingImage | null;
  isSaving: boolean;
  onFileSelectedHandler: (file: File) => Promise<void>;
  onConfirmAltHandler: (values: ConfirmAltValues) => Promise<void>;
  onRetryHandler: () => void;
  onCancelHandler: () => void;
}

export interface UploadResizedImageOptions {
  schoolId: string;
  file: File;
}
