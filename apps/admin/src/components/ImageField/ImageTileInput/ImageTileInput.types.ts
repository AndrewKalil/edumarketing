import type { ReactNode } from "react";

import type { ImageAspectRatio } from "../ImageField.types";
import type { ImageInputChangeEvent } from "../ImageInput/ImageInput.types";

// The photo itself is the control: hover (or, on a touch screen, a camera badge) shows it can be changed.
export interface ImageTileInputProps {
  // Id of the tile button, so a link can focus it.
  id: string;
  // The media id now chosen, or null when there is no photo.
  value: string | null;
  aspectRatio: ImageAspectRatio;
  allowDecorative?: boolean;
  isReadOnly?: boolean;
  // Shown inside the tile while there is no photo (an initials tile, say).
  fallback: ReactNode;
  onChange: (event: ImageInputChangeEvent) => void;
}
