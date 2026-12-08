import type { DivisionInsertPosition } from "../../DivisionsSection.constants";
import type { DivisionListItem } from "../../DivisionsSection.types";

export interface DivisionListRowProps {
  item: DivisionListItem;
  isReadOnly: boolean;
  onEdit: (divisionId: string) => void;
  onInsert: (divisionId: string, position: DivisionInsertPosition) => void;
}
