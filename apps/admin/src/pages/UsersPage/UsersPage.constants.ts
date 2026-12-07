import { InviteStatus } from "~services";
import type { SchoolUserStatus } from "~services";

export const INVITE_VALID_HOURS = 24;

export const USERS_PAGE_COPY = {
  title: "Users",
  loading: "Loading users",
  loadFailed: "We couldn't load your users.",
  invite: "Invite someone",
  emptyTitle: "It's just you so far",
  emptyBody: "Invite the people who help look after the website.",
  lastSignInNever: "Not yet",
  columns: {
    name: "Name",
    role: "Role",
    sections: "Sections",
    status: "Status",
    lastSignIn: "Last sign-in",
  },
  allSections: "All sections",
  noName: "No name yet",
  pendingHint: `Invited, valid for ${INVITE_VALID_HOURS} hours`,
  expiredHint: "This invitation expired. Resend it.",
  lastAdminReason: "Every school needs at least one admin. Make someone else an admin first.",
  selfReason: "You can't turn off your own account.",
  sectionsRequired: "Choose at least one section, or make them an Editor.",
  inviteSent: (email: string) => `Invitation sent to ${email}. It's valid for ${INVITE_VALID_HOURS} hours.`,
  inviteAdded: (email: string) => `${email} already has an account, so they've been added to this school.`,
  inviteResent: (email: string) => `Invitation resent to ${email}.`,
  accessSaved: "Access updated",
  turnedOff: (name: string) => `${name} was turned off and signed out.`,
  turnedOn: (name: string) => `${name} was turned back on.`,
} as const;

export const INVITE_STATUS_MESSAGES: Record<InviteStatus, (email: string) => string> = {
  [InviteStatus.Invited]: USERS_PAGE_COPY.inviteSent,
  [InviteStatus.Added]: USERS_PAGE_COPY.inviteAdded,
  [InviteStatus.Resent]: USERS_PAGE_COPY.inviteResent,
};

export const USER_STATUS_TAG_COLORS: Record<SchoolUserStatus, string | undefined> = {
  active: "success",
  invited: "processing",
  invite_expired: "warning",
  turned_off: undefined,
};
