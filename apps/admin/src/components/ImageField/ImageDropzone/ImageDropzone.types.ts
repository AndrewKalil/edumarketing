import type { ImageAspectRatio, ImageInputVariant } from "../ImageField.types";

export interface ImageDropzoneProps {
  id: string;
  aspectRatio: ImageAspectRatio;
  variant: ImageInputVariant;
  isDisabled?: boolean;
  onFileSelected: (file: File) => void;
}

export interface UseImageDropzoneOptions {
  onFileSelected: (file: File) => void;
}
