import type { MouseEventHandler, Ref } from "react";

export interface IconTriggerProps {
  id?: string;
  iconName: string;
  iconLabel: string | null;
  isOpen: boolean;
  isReadOnly?: boolean;
  ref?: Ref<HTMLButtonElement>;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}
