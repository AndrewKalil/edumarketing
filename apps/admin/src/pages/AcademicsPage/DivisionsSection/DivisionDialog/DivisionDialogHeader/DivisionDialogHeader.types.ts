import type { DivisionView } from "../../DivisionsSection.types";

export interface DivisionDialogHeaderProps {
  view: DivisionView;
  isReadOnly: boolean;
  onArchive: () => void;
  onDelete: () => void;
}
