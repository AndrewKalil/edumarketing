import type { SectionItem } from "../SectionLayout.types";
import type { SectionLinkSize } from "./SectionLink.constants";

export interface SectionLinkProps {
  item: SectionItem;
  isActive: boolean;
  size: SectionLinkSize;
  onClick?: () => void;
}
