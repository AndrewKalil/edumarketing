import type { UniformGroup, UniformOption } from "~services";

export interface UniformGroupCardProps {
  group: UniformGroup;
  options: UniformOption[];
  isOpen: boolean;
  onToggle: (groupId: string) => void;
  onArchive: (groupId: string) => void;
  onAddOption: (groupId: string) => void;
  onReorderOptions: (groupId: string, items: UniformOption[]) => void;
  onSelectOption: (optionId: string) => void;
  onDeleteOption: (optionId: string) => void;
}
