import type { SchoolUser } from "~services";

export interface GetUserRowActionsParams {
  user: SchoolUser;
  currentUserId: string | undefined;
  activeAdminCount: number;
}

export interface UserRowActions {
  canEditAccess: boolean;
  // Why the role cannot change (last admin), or null when it can.
  roleLockedReason: string | null;
  canResend: boolean;
  canTurnOff: boolean;
  turnOffDisabledReason: string | null;
  canTurnOn: boolean;
}
