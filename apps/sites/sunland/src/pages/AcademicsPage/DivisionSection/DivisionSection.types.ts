import type { AcademicsSection } from "../AcademicsPage.types";

export interface DivisionPhoto {
  src: string;
  alt: string;
  position: string;
  caption: string;
}

export interface DivisionSectionProps {
  section: AcademicsSection;
  photo?: DivisionPhoto;
  isAfterHead?: boolean;
}
