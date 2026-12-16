import type { ReactNode } from "react";

export enum PhotoRatio {
  Hero = "hero",
  Wide = "wide",
  Portrait = "portrait",
  Square = "square",
  Uniform = "uniform",
  // Fills the height of its parent, for grid tiles that set their own size.
  Fill = "fill",
}

export interface PhotoProps {
  ratio: PhotoRatio;
  src: string | null;
  alt: string;
  srcSet?: string;
  sizes?: string;
  position?: string | null;
  caption?: ReactNode;
  // Replaces the default "Photo" placeholder.
  fallback?: ReactNode;
  className?: string;
}
