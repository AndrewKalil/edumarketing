import type { AcademicsSectionListProps } from "../AcademicsPage.types";

export interface SectionSheetProps extends AcademicsSectionListProps {
  isOpen: boolean;
  onClose: () => void;
}
