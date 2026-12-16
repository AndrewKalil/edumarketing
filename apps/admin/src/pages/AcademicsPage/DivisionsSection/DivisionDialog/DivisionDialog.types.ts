import type { DivisionOption } from "~hooks";
import type { Division } from "~services";

import type { DivisionMoveDirection } from "../DivisionsSection.constants";
import type { DivisionView } from "../DivisionsSection.types";

export interface DivisionDialogProps {
  // The division to edit; null keeps the modal closed.
  view: DivisionView | null;
  divisions: Division[];
  divisionOptions: DivisionOption[];
  leaderOptions: DivisionOption[];
  isReadOnly: boolean;
  onClose: () => void;
  onMove: (divisionId: string, direction: DivisionMoveDirection) => void;
  onArchive: (divisionId: string) => void;
  onDelete: (divisionId: string) => void;
}
