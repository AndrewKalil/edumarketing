import { MEDIUM_VARIANT_WIDTH } from "./processImage.constants";
import { ImageDecodeError } from "./processImage.types";
import { encodeImage, getTargetSize, scaleToWidth } from "./processImage.utils";
import type { ProcessedImage } from "./processImage.types";

// Browser pipeline: decode, resize, re-encode (strips metadata), plus a 1200 px variant.
export const processImage = async (file: File): Promise<ProcessedImage> => {
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new ImageDecodeError(file.type);
  });
  try {
    const fullSize = getTargetSize(bitmap);
    const full = await encodeImage(bitmap, fullSize);
    const medium = await encodeImage(bitmap, scaleToWidth(fullSize, MEDIUM_VARIANT_WIDTH));
    return { full, medium, width: full.width, height: full.height };
  } finally {
    bitmap.close();
  }
};
