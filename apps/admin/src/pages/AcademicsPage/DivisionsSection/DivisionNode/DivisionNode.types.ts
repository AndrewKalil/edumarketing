import type { DivisionInsertPosition } from "../DivisionsSection.constants";
import type { DivisionView } from "../DivisionsSection.types";

export interface DivisionNodeProps {
  view: DivisionView;
  isSelected: boolean;
  isReadOnly: boolean;
  onSelect: (divisionId: string) => void;
  onInsert: (divisionId: string, position: DivisionInsertPosition) => void;
}
