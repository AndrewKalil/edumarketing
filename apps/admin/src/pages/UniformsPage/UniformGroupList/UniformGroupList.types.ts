import type { UniformGroup, UniformOption } from "~services";

export interface UniformGroupListProps {
  groups: UniformGroup[];
  optionsByGroup: Map<string, UniformOption[]>;
  openGroupId: string | null;
  onToggleGroup: (groupId: string) => void;
  onReorderGroups: (items: UniformGroup[]) => void;
  onArchiveGroup: (groupId: string) => void;
  onAddOption: (groupId: string) => void;
  onReorderOptions: (groupId: string, items: UniformOption[]) => void;
  onSelectOption: (optionId: string) => void;
  onDeleteOption: (optionId: string) => void;
}
