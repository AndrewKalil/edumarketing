export interface ImageSize {
  width: number;
  height: number;
}

export interface EncodedImage extends ImageSize {
  blob: Blob;
}

export interface ProcessedImage extends ImageSize {
  full: EncodedImage;
  medium: EncodedImage;
}

export class ImageDecodeError extends Error {
  readonly mimeType: string;

  constructor(mimeType: string) {
    super(`Could not decode image of type ${mimeType}`);
    this.name = "ImageDecodeError";
    this.mimeType = mimeType;
  }
}
