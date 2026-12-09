import type { ChangeEvent } from "react";

import type { CategoryDialogState } from "../CoursesSection.types";

export interface CategoryDialogProps {
  // Closed when null.
  state: CategoryDialogState | null;
  onConfirm: (name: string) => void;
  onCancel: () => void;
}

export type CategoryNameChangeEvent = ChangeEvent<HTMLInputElement>;
