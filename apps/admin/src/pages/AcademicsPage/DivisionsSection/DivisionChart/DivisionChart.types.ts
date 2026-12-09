import type { Division, DivisionNode } from "@edumarketing/domain";

import type { DivisionInsertPosition } from "../DivisionsSection.constants";
import type { DivisionView } from "../DivisionsSection.types";

export interface DivisionChartProps {
  nodes: DivisionNode<Division>[];
  views: Map<string, DivisionView>;
  // The division whose dialog is open.
  selectedId: string | null;
  isReadOnly: boolean;
  // The top level draws no connector above its cards.
  isRoot?: boolean;
  onEdit: (divisionId: string) => void;
  onInsert: (divisionId: string, position: DivisionInsertPosition) => void;
}
