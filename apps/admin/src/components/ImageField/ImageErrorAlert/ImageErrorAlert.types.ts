import type { ImageUploadErrorCode } from "~hooks";

export interface ImageErrorAlertProps {
  errorCode: ImageUploadErrorCode;
  onRetry: () => void;
}
