import type { ChangeEvent } from "react";

export interface RoleRadioCardsProps {
  name: string;
  value: string;
  isDisabled?: boolean;
  // Why the role cannot change, shown under the cards.
  disabledReason?: string | null;
  onChange: (event: ChangeEvent<unknown>) => void;
}
