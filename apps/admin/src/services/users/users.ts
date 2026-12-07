import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import {
  LIST_SCHOOL_USERS_RPC,
  SCHOOL_MEMBERS_TABLE,
  UPDATE_MEMBER_RPC,
  UserEdgeFunction,
} from "./users.constants";
import { InviteStatus } from "./users.types";
import { callEdgeFunction } from "./users.utils";
import type {
  InviteUserInput,
  SchoolUser,
  UpdateMemberInput,
} from "./users.types";

export const listSchoolUsers = (schoolId: string): Promise<SchoolUser[]> =>
  executeQuery<SchoolUser[]>(supabase.rpc(LIST_SCHOOL_USERS_RPC, { p_school: schoolId }));

// Creates the invitation (or adds an existing account, or resends). Users are not drafts: this applies at once.
export const inviteUser = async (input: InviteUserInput): Promise<InviteStatus> => {
  const response = await callEdgeFunction({ name: UserEdgeFunction.InviteUser, body: input });
  return (response.status as InviteStatus | undefined) ?? InviteStatus.Invited;
};

// Goes through the function so the person's sessions end as well.
export const deactivateUser = async (memberId: string): Promise<void> => {
  await callEdgeFunction({ name: UserEdgeFunction.DeactivateUser, body: { memberId } });
};

export const updateMember = async (input: UpdateMemberInput): Promise<void> => {
  const { memberId, role, sections } = input;
  const { error } = await supabase.rpc(UPDATE_MEMBER_RPC, {
    p_member: memberId,
    p_role: role,
    p_sections: sections,
  });
  if (error) throw new Error(error.message);
};

// Turning an account back on is a plain update (RLS: school admins only); turning off uses deactivateUser.
export const reactivateMember = async (memberId: string): Promise<void> => {
  const { error } = await supabase.from(SCHOOL_MEMBERS_TABLE).update({ is_active: true }).eq("id", memberId);
  if (error) throw new Error(error.message);
};
