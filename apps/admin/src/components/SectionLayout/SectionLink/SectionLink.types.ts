import type { SectionItem } from "../SectionLayout.types";
import type { SectionLinkSize } from "./SectionLink.constants";

export interface SectionLinkProps {
  item: SectionItem;
  isActive: boolean;
  size: SectionLinkSize;
  // Items still needing the school's input; shown beside the label when above zero.
  badgeCount?: number;
  onClick?: () => void;
}
