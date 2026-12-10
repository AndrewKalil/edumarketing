import type { AcademicsSection } from "../AcademicsPage.types";

export interface DivisionPhoto {
  src: string;
  alt: string;
  srcSet?: string;
  position: string | null;
}

export interface DivisionSectionProps {
  section: AcademicsSection;
  photo?: DivisionPhoto;
  isAfterHead?: boolean;
  // Photo on the right instead of the left, from the wide layout up.
  isReversed?: boolean;
}
