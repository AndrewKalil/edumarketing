import { PDFDocument } from "pdf-lib";

import {
  COMBINED_MIME_TYPE,
  FILE_EXTENSION_PATTERN,
  ENCODED_PHOTO_MIME_TYPE,
  PAGE_HEIGHT_POINTS,
  PAGE_MARGIN_POINTS,
  PAGE_WIDTH_POINTS,
  PDF_EXTENSION,
  PHOTO_BACKGROUND_COLOUR,
} from "./combineDocuments.constants";
import type { BuildPdfOptions, EncodePhotoOptions, EncodedPhoto, PhotoPlacement, PhotoPlacementInput } from "./combineDocuments.types";

export const isPdfFile = (file: File): boolean => file.type === COMBINED_MIME_TYPE;

// A lone photo stays a photo (lunch menus); a PDF alone stays as it is.
export const willCombineFiles = (files: File[]): boolean => {
  const photoCount = files.filter((file) => !isPdfFile(file)).length;
  return photoCount > 1 || (photoCount === 1 && files.length > 1);
};

// A landscape page for a wide photo; the photo is scaled to fit inside the margin and centred.
export const getPhotoPlacement = (input: PhotoPlacementInput): PhotoPlacement => {
  const { imageWidth, imageHeight } = input;
  const isLandscape = imageWidth > imageHeight;
  const pageWidth = isLandscape ? PAGE_HEIGHT_POINTS : PAGE_WIDTH_POINTS;
  const pageHeight = isLandscape ? PAGE_WIDTH_POINTS : PAGE_HEIGHT_POINTS;
  const scale = Math.min((pageWidth - PAGE_MARGIN_POINTS * 2) / imageWidth, (pageHeight - PAGE_MARGIN_POINTS * 2) / imageHeight);
  const width = imageWidth * scale;
  const height = imageHeight * scale;
  return { pageWidth, pageHeight, x: (pageWidth - width) / 2, y: (pageHeight - height) / 2, width, height };
};

// White first, so a transparent PNG does not turn black as a JPEG.
export const encodePhoto = async (options: EncodePhotoOptions): Promise<EncodedPhoto> => {
  const { bitmap, maxSide, quality } = options;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  context.fillStyle = PHOTO_BACKGROUND_COLOUR;
  context.fillRect(0, 0, width, height);
  context.drawImage(bitmap, 0, 0, width, height);
  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, ENCODED_PHOTO_MIME_TYPE, quality);
  });
  if (!blob) throw new Error("Could not encode the photo");
  return { bytes: new Uint8Array(await blob.arrayBuffer()), width, height };
};

// The PDF's own pages first, then one page per photo.
export const buildPdf = async (options: BuildPdfOptions): Promise<Uint8Array> => {
  const { pdfBytes, photos } = options;
  const pdf = pdfBytes ? await PDFDocument.load(pdfBytes) : await PDFDocument.create();
  for (const photo of photos) {
    const image = await pdf.embedJpg(photo.bytes);
    const { pageWidth, pageHeight, x, y, width, height } = getPhotoPlacement({ imageWidth: photo.width, imageHeight: photo.height });
    pdf.addPage([pageWidth, pageHeight]).drawImage(image, { x, y, width, height });
  }
  return pdf.save();
};

export const toPdfFileName = (fileName: string): string => fileName.replace(FILE_EXTENSION_PATTERN, "") + PDF_EXTENSION;
