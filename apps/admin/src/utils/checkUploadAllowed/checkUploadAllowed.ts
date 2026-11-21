import { UploadRefusal } from "~constants";

import type { CheckUploadAllowedOptions, UploadCheckResult } from "./checkUploadAllowed.types";

// Before anything uploads: at most maxFiles, and together they must fit in the storage that is left.
export const checkUploadAllowed = (options: CheckUploadAllowedOptions): UploadCheckResult => {
  const { files, bytesUsed, bytesLimit, maxFiles } = options;
  if (files.length > maxFiles) return { isAllowed: false, reason: UploadRefusal.TooManyFiles, shortBytes: 0 };
  const totalBytes = files.reduce((total, file) => total + file.size, 0);
  const shortBytes = totalBytes - Math.max(bytesLimit - bytesUsed, 0);
  if (shortBytes > 0) return { isAllowed: false, reason: UploadRefusal.NotEnoughStorage, shortBytes };
  return { isAllowed: true };
};
