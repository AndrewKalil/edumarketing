import {
  IMAGE_ACCEPTED_TYPES,
  IMAGE_HEIC_EXTENSIONS,
  IMAGE_HEIC_TYPES,
  ImageUploadErrorCode,
} from "./useImageUpload.constants";

export class StorageFullError extends Error {}

export const getFileTypeError = (file: File): ImageUploadErrorCode | null => {
  const lowerName = file.name.toLowerCase();
  if (IMAGE_HEIC_TYPES.includes(file.type) || IMAGE_HEIC_EXTENSIONS.some((extension) => lowerName.endsWith(extension))) {
    return ImageUploadErrorCode.HeicUnsupported;
  }
  return IMAGE_ACCEPTED_TYPES.includes(file.type) ? null : ImageUploadErrorCode.WrongType;
};

export const stripExtension = (fileName: string): string => {
  const dotIndex = fileName.lastIndexOf(".");
  return dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName;
};
