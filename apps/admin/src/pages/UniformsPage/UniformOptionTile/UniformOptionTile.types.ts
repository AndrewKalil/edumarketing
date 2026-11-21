import type { UniformOption } from "~services";

export interface UniformOptionTileProps {
  option: UniformOption;
  onSelect: (optionId: string) => void;
  onDelete: (optionId: string) => void;
}
