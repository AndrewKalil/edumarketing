import type { Division, DivisionNode } from "@edumarketing/domain";

import type { DivisionInsertPosition } from "../DivisionsSection.constants";
import type { DivisionView } from "../DivisionsSection.types";

export interface DivisionChartProps {
  nodes: DivisionNode<Division>[];
  views: Map<string, DivisionView>;
  selectedId: string | null;
  isReadOnly: boolean;
  // The top level draws no connector above its cards.
  isRoot?: boolean;
  onSelect: (divisionId: string) => void;
  onInsert: (divisionId: string, position: DivisionInsertPosition) => void;
}
