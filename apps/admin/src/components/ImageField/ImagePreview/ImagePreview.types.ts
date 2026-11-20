import type { ImageAspectRatio, ImageInputVariant } from "../ImageField.types";

export interface ImagePreviewProps {
  mediaId: string;
  aspectRatio: ImageAspectRatio;
  variant: ImageInputVariant;
  isReadOnly: boolean;
  onFileSelected: (file: File) => void;
  onRemove: () => void;
}
