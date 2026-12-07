import type { SchoolUser, UpdateMemberInput } from "~services";

import type { UserRowActions } from "../UsersPage.types";

export interface UserPanelProps {
  user: SchoolUser | null;
  actions: UserRowActions | null;
  isBusy: boolean;
  onClose: () => void;
  onUpdateAccess: (input: UpdateMemberInput) => void;
  onTurnOff: (user: SchoolUser) => void;
  onTurnOn: (user: SchoolUser) => void;
  onResend: (user: SchoolUser) => void;
}
