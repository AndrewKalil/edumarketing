import type { UniformOption } from "~services";

export interface UniformOptionGridProps {
  groupLabel: string;
  options: UniformOption[];
  onAdd: () => void;
  // Called with the whole list in its new order after a drop.
  onReorder: (items: UniformOption[]) => void;
  onSelect: (optionId: string) => void;
  onDelete: (optionId: string) => void;
}
