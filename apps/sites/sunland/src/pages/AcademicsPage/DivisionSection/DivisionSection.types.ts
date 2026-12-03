import type { Band } from "~utils";

import type { Division } from "../AcademicsPage.types";

export interface DivisionPhoto {
  src: string;
  alt: string;
  position: string;
  caption: string;
}

export interface DivisionSectionProps {
  id: string;
  division: Division;
  band?: Band;
  photo?: DivisionPhoto;
  isAfterHead?: boolean;
}
