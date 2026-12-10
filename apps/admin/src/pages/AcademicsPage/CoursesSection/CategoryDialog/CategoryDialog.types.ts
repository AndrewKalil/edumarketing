import type { ChangeEvent, SyntheticEvent } from "react";

import type { CategoryDialogState } from "../CoursesSection.types";

export interface CategoryDialogValues {
  name: string;
  icon: string | null;
  colour: string | null;
}

export interface CategoryDialogProps {
  // Closed when null.
  state: CategoryDialogState | null;
  // Colours of the other categories, for the new-category suggestion.
  usedColours: (string | null)[];
  onConfirm: (values: CategoryDialogValues) => void;
  onCancel: () => void;
}

export type CategoryNameChangeEvent = ChangeEvent<HTMLInputElement>;
export type CategoryFieldChangeEvent = SyntheticEvent;
