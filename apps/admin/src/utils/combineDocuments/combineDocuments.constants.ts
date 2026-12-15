// A4, in PDF points.
export const PAGE_WIDTH_POINTS = 595.28;
export const PAGE_HEIGHT_POINTS = 841.89;
export const PAGE_MARGIN_POINTS = 24;

export const COMBINED_MIME_TYPE = "application/pdf";
export const PDF_EXTENSION = ".pdf";
export const ENCODED_PHOTO_MIME_TYPE = "image/jpeg";
export const PHOTO_BACKGROUND_COLOUR = "#ffffff";
export const FILE_EXTENSION_PATTERN = /\.[^./\\]+$/;

// Tried in order until the finished PDF fits; the last one is the smallest.
export const PHOTO_ATTEMPTS = [
  { maxSide: 1600, quality: 0.82 },
  { maxSide: 1600, quality: 0.7 },
  { maxSide: 1600, quality: 0.6 },
  { maxSide: 1200, quality: 0.6 },
];

export enum CombineRefusal {
  TooManyPdfs = "too-many-pdfs",
  PdfUnreadable = "pdf-unreadable",
  PhotoUnreadable = "photo-unreadable",
  TooLarge = "too-large",
}
