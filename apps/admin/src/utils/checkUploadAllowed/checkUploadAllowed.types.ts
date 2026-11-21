import type { UploadRefusal } from "~constants";

export interface CheckUploadAllowedOptions {
  files: File[];
  bytesUsed: number;
  bytesLimit: number;
  maxFiles: number;
}

export type UploadCheckResult =
  | { isAllowed: true }
  | { isAllowed: false; reason: UploadRefusal; shortBytes: number };
