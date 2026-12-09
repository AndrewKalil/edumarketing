import type { DivisionInsertPosition } from "../DivisionsSection.constants";
import type { DivisionView } from "../DivisionsSection.types";

export interface DivisionNodeProps {
  view: DivisionView;
  // Its dialog is open.
  isSelected: boolean;
  isReadOnly: boolean;
  onEdit: (divisionId: string) => void;
  onInsert: (divisionId: string, position: DivisionInsertPosition) => void;
}
