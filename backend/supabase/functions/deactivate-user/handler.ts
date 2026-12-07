import { assertSignedIn } from "../_shared/auth.ts";
import {
  ErrorCode,
  HTTP_CONFLICT,
  HTTP_NOT_FOUND,
  HTTP_OK,
  MESSAGE_LAST_ADMIN,
  POSTGRES_CHECK_VIOLATION,
} from "../_shared/constants.ts";
import { HttpError, jsonResponse, toResponse } from "../_shared/errors.ts";
import { assertCanPublish, assertPost, readJsonBody } from "../_shared/guard.ts";
import { validate } from "../_shared/schema.ts";
import type { DeactivateUserDeps } from "./handler.types.ts";
import { deactivateUserSchema } from "./schema.ts";

interface MemberRow {
  school_id: string;
  user_id: string;
}

const loadMember = async (
  deps: DeactivateUserDeps,
  memberId: string,
): Promise<MemberRow> => {
  const { data, error } = await deps.service
    .from("school_members")
    .select("school_id, user_id")
    .eq("id", memberId)
    .maybeSingle();
  if (error) throw error;
  if (!data) {
    throw new HttpError(HTTP_NOT_FOUND, ErrorCode.NotFound, "Member not found");
  }
  return data;
};

// Runs as the caller so RLS and the last-admin trigger both apply.
const turnOff = async (
  deps: DeactivateUserDeps,
  memberId: string,
): Promise<void> => {
  const { error } = await deps.caller
    .from("school_members")
    .update({ is_active: false })
    .eq("id", memberId);
  if (error?.code === POSTGRES_CHECK_VIOLATION) {
    throw new HttpError(HTTP_CONFLICT, ErrorCode.LastAdmin, MESSAGE_LAST_ADMIN);
  }
  if (error) throw error;
};

const hasOtherActiveMembership = async (
  deps: DeactivateUserDeps,
  userId: string,
): Promise<boolean> => {
  const { count, error } = await deps.service
    .from("school_members")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("is_active", true);
  if (error) throw error;
  return (count ?? 0) > 0;
};

export const handleDeactivateUser = async (
  request: Request,
  deps: DeactivateUserDeps,
): Promise<Response> => {
  try {
    assertPost(request);
    await assertSignedIn(deps.caller);
    const { memberId } = await validate(
      deactivateUserSchema,
      await readJsonBody(request),
    );
    const member = await loadMember(deps, memberId);
    await assertCanPublish(deps.caller, member.school_id);
    await turnOff(deps, memberId);
    if (!(await hasOtherActiveMembership(deps, member.user_id))) {
      const { error } = await deps.service.rpc("end_user_sessions", {
        p_user: member.user_id,
      });
      if (error) throw error;
    }
    return jsonResponse(HTTP_OK, { ok: true }, request);
  } catch (error) {
    return toResponse(error, request);
  }
};
