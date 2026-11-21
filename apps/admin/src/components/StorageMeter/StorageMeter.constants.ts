import { StorageLevel } from "~constants";

export const STORAGE_METER_COPY = {
  title: "Storage",
  photosLabel: "Photos and other files",
  meterLabel: "Storage used",
  levelMessages: {
    [StorageLevel.Normal]: "",
    [StorageLevel.Warning]: "Archive old documents and photos to free up space.",
    [StorageLevel.Danger]: "Uploads still work, but free up space soon.",
  },
};

export const FULL_PERCENT = 100;

// Opacity of the first segment and how much lighter each next one is, down to a floor.
export const SEGMENT_OPACITY_START = 100;
export const SEGMENT_OPACITY_STEP = 14;
export const SEGMENT_OPACITY_FLOOR = 28;

// Colour of the whole bar per level, as theme tokens.
export const STORAGE_LEVEL_COLORS: Record<StorageLevel, string> = {
  [StorageLevel.Normal]: "var(--color-primary)",
  [StorageLevel.Warning]: "var(--color-warning)",
  [StorageLevel.Danger]: "var(--color-danger)",
};
