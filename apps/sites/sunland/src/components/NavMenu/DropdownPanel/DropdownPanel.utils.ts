import { DropdownKey } from "./DropdownPanel.constants";

// Which link an arrow, Home or End key moves to; null when the key is not one of them.
export const getNextLinkIndex = (key: string, position: { current: number; count: number }): number | null => {
  const { current, count } = position;
  if (key === DropdownKey.ArrowDown) return (current + 1) % count;
  if (key === DropdownKey.ArrowUp) return current <= 0 ? count - 1 : current - 1;
  if (key === DropdownKey.Home) return 0;
  if (key === DropdownKey.End) return count - 1;
  return null;
};
