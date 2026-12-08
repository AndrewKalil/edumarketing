import type { AcademicsSectionItem } from "../AcademicsPage.types";
import type { SectionLinkSize } from "./SectionLink.constants";

export interface SectionLinkProps {
  item: AcademicsSectionItem;
  isActive: boolean;
  size: SectionLinkSize;
  onClick?: () => void;
}
