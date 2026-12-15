import type { CombineRefusal } from "./combineDocuments.constants";

export interface CombineDocumentsOptions {
  files: File[];
  maxBytes: number;
}

export type CombineDocumentsResult =
  // Nothing to merge: use the files as they are.
  | { isCombined: false; files: File[] }
  // One PDF made from the PDF (if any) and the photos.
  | { isCombined: true; file: File }
  | { isCombined: false; refusal: CombineRefusal; sizeBytes: number | null };

export interface PhotoPlacementInput {
  imageWidth: number;
  imageHeight: number;
}

export interface PhotoPlacement {
  pageWidth: number;
  pageHeight: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface EncodePhotoOptions {
  bitmap: ImageBitmap;
  maxSide: number;
  quality: number;
}

export interface EncodedPhoto {
  bytes: Uint8Array;
  width: number;
  height: number;
}

export interface BuildPdfOptions {
  pdfBytes: Uint8Array | null;
  photos: EncodedPhoto[];
}
