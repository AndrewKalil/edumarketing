import { formatRelative } from "@edumarketing/domain";
import type { FormatRelativeOptions } from "@edumarketing/domain";

import { SCHOOL_ADMIN_ROLE } from "~services";
import type { SchoolUser } from "~services";

import { USERS_PAGE_COPY } from "./UsersPage.constants";
import type { GetUserRowActionsParams, UserRowActions } from "./UsersPage.types";

const PENDING_STATUSES: SchoolUser["status"][] = ["invited", "invite_expired"];
const INITIALS_MAX = 2;

export const isPendingUser = (user: SchoolUser): boolean => PENDING_STATUSES.includes(user.status);

// Mirrors the database's last-admin trigger so the button is disabled with a reason; the trigger is still the rule.
export const countActiveAdmins = (users: SchoolUser[]): number =>
  users.filter((user) => user.memberId !== null && user.role === SCHOOL_ADMIN_ROLE && user.status !== "turned_off")
    .length;

export const getUserRowActions = (params: GetUserRowActionsParams): UserRowActions => {
  const { user, currentUserId, activeAdminCount } = params;
  const isMember = user.memberId !== null;
  const isTurnedOff = user.status === "turned_off";
  const isLastAdmin = isMember && !isTurnedOff && user.role === SCHOOL_ADMIN_ROLE && activeAdminCount <= 1;
  const isSelf = user.userId !== null && user.userId === currentUserId;

  let turnOffDisabledReason: string | null = null;
  if (isLastAdmin) turnOffDisabledReason = USERS_PAGE_COPY.lastAdminReason;
  else if (isSelf) turnOffDisabledReason = USERS_PAGE_COPY.selfReason;

  return {
    canEditAccess: isMember && !isTurnedOff,
    roleLockedReason: isLastAdmin ? USERS_PAGE_COPY.lastAdminReason : null,
    canResend: isPendingUser(user),
    canTurnOff: isMember && !isTurnedOff,
    turnOffDisabledReason,
    canTurnOn: isMember && isTurnedOff,
  };
};

export const getUserDisplayName = (user: SchoolUser): string => user.fullName?.trim() || user.email;

export const getInitials = (name: string): string =>
  name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, INITIALS_MAX)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

export const formatLastSignIn = (value: string | null, options: FormatRelativeOptions): string =>
  value ? formatRelative(value, options) : USERS_PAGE_COPY.lastSignInNever;
