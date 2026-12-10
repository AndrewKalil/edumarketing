import type { SectionListProps } from "../SectionLayout.types";

export interface SectionSheetProps extends SectionListProps {
  isOpen: boolean;
  onClose: () => void;
}
