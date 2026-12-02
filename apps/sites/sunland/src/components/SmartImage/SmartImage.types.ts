import type { ReactNode } from "react";

export interface SmartImageProps {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  // CSS object-position, from the photo's focal point.
  position?: string | null;
  className?: string;
  // Above the fold: load at once. Every other image waits until it is near the screen.
  isPriority?: boolean;
  // Shown when the image cannot be loaded.
  fallback?: ReactNode;
}

export enum ImageLoadState {
  Responsive = "responsive",
  Original = "original",
  Failed = "failed",
}
