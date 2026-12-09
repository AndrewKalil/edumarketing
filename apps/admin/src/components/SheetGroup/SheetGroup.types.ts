import type { ReactNode } from "react";

export interface SheetGroupProps {
  title: string;
  subtitle?: string;
  // Icon buttons shown before the text button, e.g. Rename and Archive.
  tools?: ReactNode;
  // The text button on the right of the header, e.g. "Add grade". Leave out for no button.
  actionLabel?: string;
  // Accessible name of the button when the visible label alone is not enough, e.g. "Add grade to Elementary".
  actionAriaLabel?: string;
  isActionDisabled?: boolean;
  onAction?: () => void;
  children: ReactNode;
}
