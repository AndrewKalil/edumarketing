import {
  ACCEPT_INVITE_PATH,
  ErrorCode,
  HTTP_CONFLICT,
  HTTP_NOT_FOUND,
  HTTP_OK,
  INVITE_VALID_HOURS,
  MESSAGE_ALREADY_INVITED,
  MILLISECONDS_PER_HOUR,
  POSTGRES_UNIQUE_VIOLATION,
} from "../_shared/constants.ts";
import { assertSignedIn } from "../_shared/auth.ts";
import { escapeHtml } from "../_shared/email.utils.ts";
import { HttpError, jsonResponse, toResponse } from "../_shared/errors.ts";
import { assertCanPublish, assertPost, readJsonBody } from "../_shared/guard.ts";
import { validate } from "../_shared/schema.ts";
import type { InviteStatus, InviteUserDeps } from "./handler.types.ts";
import { inviteUserSchema } from "./schema.ts";
import type { InviteUserRequest } from "./schema.ts";

const loadSchoolName = async (
  deps: InviteUserDeps,
  schoolId: string,
): Promise<string> => {
  const { data, error } = await deps.service
    .from("schools")
    .select("name")
    .eq("id", schoolId)
    .single();
  if (error) throw error;
  return data.name;
};

const redirectTo = (deps: InviteUserDeps): string =>
  `${deps.appUrl}${ACCEPT_INVITE_PATH}`;

const expiryFrom = (deps: InviteUserDeps): string =>
  new Date(
    deps.now().getTime() + INVITE_VALID_HOURS * MILLISECONDS_PER_HOUR,
  ).toISOString();

const sendInviteLink = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
): Promise<string> => {
  const { data, error } = await deps.service.auth.admin.inviteUserByEmail(
    request.email,
    { data: { full_name: request.fullName }, redirectTo: redirectTo(deps) },
  );
  if (error) throw error;
  return data.user.id;
};

const resendInvite = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
): Promise<InviteStatus> => {
  const { data, error } = await deps.service
    .from("invitations")
    .select("id")
    .eq("school_id", request.schoolId)
    .eq("email", request.email)
    .is("accepted_at", null)
    .maybeSingle();
  if (error) throw error;
  if (!data) {
    throw new HttpError(
      HTTP_NOT_FOUND,
      ErrorCode.NoPendingInvite,
      "There is no pending invitation for this email",
    );
  }
  await sendInviteLink(deps, request);
  const { error: updateError } = await deps.service
    .from("invitations")
    .update({ expires_at: expiryFrom(deps) })
    .eq("id", data.id);
  if (updateError) throw updateError;
  return "resent";
};

const insertInvitation = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
  invitedBy: string,
  acceptedAt: string | null,
): Promise<string> => {
  const { data, error } = await deps.service
    .from("invitations")
    .insert({
      school_id: request.schoolId,
      email: request.email,
      role: request.role,
      sections: request.sections,
      invited_by: invitedBy,
      expires_at: expiryFrom(deps),
      accepted_at: acceptedAt,
    })
    .select("id")
    .single();
  if (error?.code === POSTGRES_UNIQUE_VIOLATION) {
    throw new HttpError(
      HTTP_CONFLICT,
      ErrorCode.AlreadyInvited,
      MESSAGE_ALREADY_INVITED,
    );
  }
  if (error) throw error;
  return data.id;
};

const addMember = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
  userId: string,
): Promise<void> => {
  const { error } = await deps.service.rpc("add_member", {
    p_school: request.schoolId,
    p_user: userId,
    p_role: request.role,
    p_sections: request.sections,
  });
  if (error) throw error;
};

const deleteInvitation = async (
  deps: InviteUserDeps,
  invitationId: string,
): Promise<void> => {
  await deps.service.from("invitations").delete().eq("id", invitationId);
};

const assertNoPendingInvite = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
): Promise<void> => {
  const { data, error } = await deps.service
    .from("invitations")
    .select("id")
    .eq("school_id", request.schoolId)
    .eq("email", request.email)
    .is("accepted_at", null)
    .maybeSingle();
  if (error) throw error;
  if (data) {
    throw new HttpError(
      HTTP_CONFLICT,
      ErrorCode.AlreadyInvited,
      MESSAGE_ALREADY_INVITED,
    );
  }
};

const assertNotMember = async (
  deps: InviteUserDeps,
  schoolId: string,
  userId: string,
): Promise<void> => {
  const { data, error } = await deps.service
    .from("school_members")
    .select("id")
    .eq("school_id", schoolId)
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  if (data) {
    throw new HttpError(
      HTTP_CONFLICT,
      ErrorCode.AlreadyMember,
      "This person already belongs to the school",
    );
  }
};

const notifyAdded = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
): Promise<void> => {
  const schoolName = await loadSchoolName(deps, request.schoolId);
  await deps.sendEmail({
    to: request.email,
    subject: `You've been added to ${schoolName}`,
    html: `<p>You've been added to <strong>${escapeHtml(schoolName)}</strong>.</p><p><a href="${escapeHtml(deps.appUrl)}">Open the admin</a></p>`,
  });
};

const addExistingUser = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
  invitedBy: string,
  userId: string,
): Promise<InviteStatus> => {
  await assertNoPendingInvite(deps, request);
  await assertNotMember(deps, request.schoolId, userId);
  const invitationId = await insertInvitation(
    deps,
    request,
    invitedBy,
    deps.now().toISOString(),
  );
  try {
    await addMember(deps, request, userId);
  } catch (error) {
    await deleteInvitation(deps, invitationId);
    throw error;
  }
  try {
    await notifyAdded(deps, request);
  } catch (error) {
    // The person is already added; a failed courtesy email must not undo that.
    console.error("added-email failed", error);
  }
  return "added";
};

const inviteNewUser = async (
  deps: InviteUserDeps,
  request: InviteUserRequest,
  invitedBy: string,
): Promise<InviteStatus> => {
  const invitationId = await insertInvitation(deps, request, invitedBy, null);
  let userId: string;
  try {
    userId = await sendInviteLink(deps, request);
  } catch (error) {
    await deleteInvitation(deps, invitationId);
    throw error;
  }
  try {
    await addMember(deps, request, userId);
  } catch (error) {
    await deleteInvitation(deps, invitationId);
    await deps.service.auth.admin.deleteUser(userId);
    throw error;
  }
  return "invited";
};

const findUserId = async (
  deps: InviteUserDeps,
  email: string,
): Promise<string | null> => {
  const { data, error } = await deps.service.rpc("find_user_by_email", {
    p_email: email,
  });
  if (error) throw error;
  return data ?? null;
};

export const handleInviteUser = async (
  request: Request,
  deps: InviteUserDeps,
): Promise<Response> => {
  try {
    assertPost(request);
    const user = await assertSignedIn(deps.caller);
    const body = await validate(inviteUserSchema, await readJsonBody(request));
    await assertCanPublish(deps.caller, body.schoolId);

    let status: InviteStatus;
    if (body.resend) {
      status = await resendInvite(deps, body);
    } else {
      const existingUserId = await findUserId(deps, body.email);
      status = existingUserId
        ? await addExistingUser(deps, body, user.id, existingUserId)
        : await inviteNewUser(deps, body, user.id);
    }
    return jsonResponse(HTTP_OK, { ok: true, status }, request);
  } catch (error) {
    return toResponse(error, request);
  }
};
