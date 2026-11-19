import type { ConfirmAltValues, PendingImage } from "~hooks";

import type { ImageAspectRatio } from "../ImageField.types";

export interface ImageAltFormProps {
  pendingImage: PendingImage;
  aspectRatio: ImageAspectRatio;
  isSaving: boolean;
  allowDecorative?: boolean;
  onConfirm: (values: ConfirmAltValues) => Promise<void>;
  onCancel: () => void;
}

export interface UseImageAltFormOptions {
  onConfirm: (values: ConfirmAltValues) => Promise<void>;
}
