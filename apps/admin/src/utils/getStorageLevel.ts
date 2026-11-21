import { STORAGE_DANGER_PERCENT, STORAGE_WARNING_PERCENT, StorageLevel } from "~constants";

export const getStorageLevel = (percent: number): StorageLevel => {
  if (percent >= STORAGE_DANGER_PERCENT) return StorageLevel.Danger;
  if (percent >= STORAGE_WARNING_PERCENT) return StorageLevel.Warning;
  return StorageLevel.Normal;
};
