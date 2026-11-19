import type { ImageAspectRatio } from "../ImageField.types";

export interface ImagePreviewProps {
  mediaId: string;
  aspectRatio: ImageAspectRatio;
  isReadOnly: boolean;
  onFileSelected: (file: File) => void;
  onRemove: () => void;
}
