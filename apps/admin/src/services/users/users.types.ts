import type { Database } from "@edumarketing/backend/types";

import type { MemberRole, SectionKey } from "~services";

export type SchoolUserStatus = Database["public"]["Enums"]["school_user_status"];

// One row of list_school_users, camelized.
export interface SchoolUser {
  memberId: string | null;
  invitationId: string | null;
  userId: string | null;
  fullName: string | null;
  email: string;
  role: MemberRole;
  sections: SectionKey[];
  status: SchoolUserStatus;
  lastSignInAt: string | null;
  invitedAt: string | null;
  inviteExpiresAt: string | null;
  invitedByName: string | null;
}

export enum InviteStatus {
  Invited = "invited",
  Added = "added",
  Resent = "resent",
}

export interface InviteUserInput {
  schoolId: string;
  email: string;
  fullName?: string;
  role: MemberRole;
  sections: SectionKey[];
  resend?: boolean;
}

export interface UpdateMemberInput {
  memberId: string;
  role: MemberRole;
  sections: SectionKey[];
}

export interface EdgeFunctionResponse {
  ok: boolean;
  code?: string;
  message?: string;
  status?: string;
}

export interface CallEdgeFunctionParams {
  name: string;
  body: unknown;
}
