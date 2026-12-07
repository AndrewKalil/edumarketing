import { FULL_LANDSCAPE_MAX_SIDE, FULL_PORTRAIT_MAX_SIDE, IMAGE_ENCODE_QUALITY, JPEG_BACKGROUND, JPEG_MIME_TYPE, WEBP_MIME_TYPE } from "./processImage.constants";
import type { EncodedImage, ImageSize } from "./processImage.types";

// Longest side 2000 px (1200 px for portraits); never upscales.
export const getTargetSize = (size: ImageSize): ImageSize => {
  const { width, height } = size;
  const maxSide = height > width ? FULL_PORTRAIT_MAX_SIDE : FULL_LANDSCAPE_MAX_SIDE;
  const longestSide = Math.max(width, height);
  if (longestSide <= maxSide) return { width, height };
  const ratio = maxSide / longestSide;
  return { width: Math.round(width * ratio), height: Math.round(height * ratio) };
};

export const scaleToWidth = (size: ImageSize, targetWidth: number): ImageSize => {
  if (size.width <= targetWidth) return { width: size.width, height: size.height };
  return { width: targetWidth, height: Math.round((size.height * targetWidth) / size.width) };
};

const canvasToBlob = (canvas: HTMLCanvasElement, mimeType: string): Promise<Blob | null> =>
  new Promise((resolve) => {
    canvas.toBlob(resolve, mimeType, IMAGE_ENCODE_QUALITY);
  });

// Canvas re-encoding drops EXIF and GPS. WebP first; browsers without WebP encoding return PNG, so fall back to JPEG.
export const encodeImage = async (bitmap: ImageBitmap, size: ImageSize): Promise<EncodedImage> => {
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;
  const context = canvas.getContext("2d");
  if (context === null) throw new Error("Canvas is not available");
  context.drawImage(bitmap, 0, 0, size.width, size.height);

  const webp = await canvasToBlob(canvas, WEBP_MIME_TYPE);
  if (webp !== null && webp.type === WEBP_MIME_TYPE) return { blob: webp, ...size };
  // JPEG has no transparency: paint white behind the picture, or clear areas would come out black.
  context.globalCompositeOperation = "destination-over";
  context.fillStyle = JPEG_BACKGROUND;
  context.fillRect(0, 0, size.width, size.height);
  const jpeg = await canvasToBlob(canvas, JPEG_MIME_TYPE);
  if (jpeg === null) throw new Error("Could not encode image");
  return { blob: jpeg, ...size };
};
