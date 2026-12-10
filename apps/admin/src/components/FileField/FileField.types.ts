import type { AutosaveFieldBaseProps } from "../fields/fields.types";
import type { FileUploadErrorCode } from "./FileField.constants";

export interface FileFieldProps extends AutosaveFieldBaseProps {
  // The media id the screen currently shows from the overlay.
  effectiveValue: string | null;
}

export interface UseFileFieldOptions {
  tableName: string;
  rowId: string;
  field: string;
  effectiveValue: string | null;
}

export interface FileUploadError {
  code: FileUploadErrorCode;
  sizeBytes: number;
  mimeType?: string;
}

export interface FileErrorAlertProps {
  error: FileUploadError;
  onRetry: () => void;
}
