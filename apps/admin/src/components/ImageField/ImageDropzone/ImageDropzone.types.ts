import type { ImageAspectRatio } from "../ImageField.types";

export interface ImageDropzoneProps {
  id: string;
  aspectRatio: ImageAspectRatio;
  isDisabled?: boolean;
  onFileSelected: (file: File) => void;
}

export interface UseImageDropzoneOptions {
  onFileSelected: (file: File) => void;
}
