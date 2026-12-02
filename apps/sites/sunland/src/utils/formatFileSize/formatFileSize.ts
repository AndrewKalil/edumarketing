import { BYTES_PER_KILOBYTE, BYTES_PER_MEGABYTE } from "./formatFileSize.constants";

// "240 KB", "1.5 MB"
export const formatFileSize = (bytes: number): string =>
  bytes < BYTES_PER_MEGABYTE
    ? `${Math.max(1, Math.round(bytes / BYTES_PER_KILOBYTE))} KB`
    : `${(bytes / BYTES_PER_MEGABYTE).toFixed(1)} MB`;
