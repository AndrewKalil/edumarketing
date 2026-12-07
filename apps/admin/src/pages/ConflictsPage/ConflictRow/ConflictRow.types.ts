import type { ConflictChoice } from "~services";

import type { ConflictChoiceEvent, ConflictItem } from "../ConflictsPage.types";

export interface ConflictRowProps {
  item: ConflictItem;
  // Undefined while nothing is chosen.
  choice: ConflictChoice | undefined;
  // The owner of the draft sees the clash but cannot settle it.
  isReadonly: boolean;
  isDisabled: boolean;
  onChange: (event: ConflictChoiceEvent) => void;
}
