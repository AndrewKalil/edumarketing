import type { DivisionView } from "../../DivisionsSection.types";

export interface DivisionDialogHeaderProps {
  view: DivisionView;
  isReadOnly: boolean;
  onMoveEarlier: () => void;
  onMoveLater: () => void;
  onArchive: () => void;
  onDelete: () => void;
}
