import type { ImageAspectRatio, ImageInputVariant } from "../ImageField.types";

export interface ImageInputChangeEvent {
  target: { value: string | null };
}

// The photo flow (drop, process, alt text, preview) with no autosave: the owner decides when the media id is stored.
export interface ImageInputProps {
  label: string;
  name: string;
  // The media id now chosen, or null when there is no photo.
  value: string | null;
  aspectRatio: ImageAspectRatio;
  variant?: ImageInputVariant;
  allowDecorative?: boolean;
  isReadOnly?: boolean;
  onChange: (event: ImageInputChangeEvent) => void;
}
