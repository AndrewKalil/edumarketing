export const FOCUS_POINT_COPY = {
  title: "Set focus point",
  help: "Click the most important part of the photo. It stays in view when the photo is cropped.",
  confirm: "Done",
  cancel: "Cancel",
  previewLabel: "How it looks cropped",
};

export const FOCUS_POINT_DEFAULT = { x: 50, y: 50 };
export const FOCUS_POINT_PERCENT_PATTERN = /^(\d{1,3})% (\d{1,3})%$/;
export const PERCENT_MAX = 100;

// Crops used across the site (hero 16:9, mosaic 1:1, portrait 4:5).
export const FOCUS_POINT_CROPS = [
  { label: "Wide", aspectRatio: "16 / 9" },
  { label: "Square", aspectRatio: "1 / 1" },
  { label: "Portrait", aspectRatio: "4 / 5" },
];
