import type { MemberRole } from "~services";

import type { SchoolUserStatus } from "./users.types";

export const USERS_QUERY_KEYS = {
  all: ["users"],
  list: (schoolId: string | undefined) => ["users", "list", schoolId],
};

export const LIST_SCHOOL_USERS_RPC = "list_school_users";
export const UPDATE_MEMBER_RPC = "update_member";
export const SCHOOL_MEMBERS_TABLE = "school_members";

export enum UserEdgeFunction {
  InviteUser = "invite-user",
  DeactivateUser = "deactivate-user",
}

export const EDGE_FUNCTION_FALLBACK_MESSAGE = "Something went wrong. Try again.";
export const EDGE_FUNCTION_NETWORK_MESSAGE = "We couldn't reach the server. Check your connection and try again.";

// Design system §9.1: plain-language roles.
export const ROLE_LABELS: Record<MemberRole, string> = {
  school_admin: "School admin",
  editor: "Editor",
  section_editor: "Section editor",
};

export const ROLE_DESCRIPTIONS: Record<MemberRole, string> = {
  school_admin: "Edits everything, publishes changes, and manages users and settings.",
  editor: "Edits every section and sends changes for approval.",
  section_editor: "Edits only the sections you choose and sends changes for approval.",
};

export const SCHOOL_ADMIN_ROLE: MemberRole = "school_admin";
export const EDITOR_ROLE: MemberRole = "editor";
export const SECTION_EDITOR_ROLE: MemberRole = "section_editor";

export const ROLES_IN_ORDER: MemberRole[] = ["school_admin", "editor", "section_editor"];

export const USER_STATUS_LABELS: Record<SchoolUserStatus, string> = {
  active: "Active",
  invited: "Invited",
  invite_expired: "Invite expired",
  turned_off: "Turned off",
};
