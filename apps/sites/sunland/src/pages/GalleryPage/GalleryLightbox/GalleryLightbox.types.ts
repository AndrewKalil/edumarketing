import type { PublicGalleryPhoto } from "~services";

export interface GalleryLightboxProps {
  photo: PublicGalleryPhoto;
  // Zero-based place of the photo among the ones shown.
  index: number;
  count: number;
  onClose: () => void;
  onStep: (step: number) => void;
}
