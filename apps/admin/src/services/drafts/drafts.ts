import { ChangeState } from "@edumarketing/domain";
import { executeQuery } from "@kalortech/shared-logic";
import type { JsonValue , DraftChange } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import {
  CHANGE_OP_TO_DB,
  DRAFT_CHANGES_TABLE,
  DRAFTS_TABLE,
  DraftRpc,
  PROFILES_TABLE,
  OWNER_DRAFT_STATUSES,
} from "./drafts.constants";
import {
  toDraftRpcError,
  toPublishResult,
  toRecordChangesPayload,
  toValidateResult,
} from "./drafts.utils";
import type {
  CurrentDraft,
  CurrentDraftRow,
  GetCurrentDraftOptions,
  LockStatus,
  ProfileNameRow,
  PublishChangesInput,
  PublishResult,
  RecordChangeInput,
  RecordChangesInput,
  ReviewDraft,
  ReviewDraftRow,
  ValidatePublishResult,
} from "./drafts.types";

// Resolves to the change id, or null when the server saw a no-op (value equals the effective value).
export const recordChange = async (input: RecordChangeInput): Promise<string | null> => {
  const { schoolId, change } = input;
  const { data, error } = await supabase.rpc(DraftRpc.RecordChange, {
    p_school: schoolId,
    p_op: CHANGE_OP_TO_DB[change.op],
    p_table: change.tableName,
    p_row_id: change.rowId,
    p_field: change.field ?? undefined,
    p_value: change.value ?? undefined,
  });
  if (error) throw toDraftRpcError(error);
  return data;
};

// All-or-nothing: one transaction on the server.
export const recordChanges = async (input: RecordChangesInput): Promise<string[]> => {
  const { schoolId, changes } = input;
  const { data, error } = await supabase.rpc(DraftRpc.RecordChanges, {
    p_school: schoolId,
    p_changes: toRecordChangesPayload(changes),
  });
  if (error) throw toDraftRpcError(error);
  return data;
};

// RLS lets admins read other people's drafts, so the read is explicitly scoped to the caller's own draft.
// A submitted or conflicted draft is still "mine": the unique index allows only one per person.
export const getCurrentDraft = async (options: GetCurrentDraftOptions): Promise<CurrentDraft> => {
  const { schoolId, userId } = options;
  const draft = await executeQuery<CurrentDraftRow | null>(
    supabase
      .from(DRAFTS_TABLE)
      .select("id, status, review_note, submit_note, updated_at")
      .eq("school_id", schoolId)
      .eq("owner_id", userId)
      .in("status", OWNER_DRAFT_STATUSES)
      .maybeSingle(),
  );
  if (!draft) {
    return { draftId: null, status: null, reviewNote: null, submitNote: null, updatedAt: null, changes: [] };
  }

  const changes = await executeQuery<DraftChange[]>(
    supabase
      .from(DRAFT_CHANGES_TABLE)
      .select("*")
      .eq("draft_id", draft.id)
      .eq("state", `${ChangeState.Pending}`)
      .order("seq"),
  );
  return {
    draftId: draft.id,
    status: draft.status,
    reviewNote: draft.reviewNote,
    submitNote: draft.submitNote,
    updatedAt: draft.updatedAt,
    changes,
  };
};

export const getLockStatus = (schoolId: string): Promise<LockStatus | null> =>
  executeQuery<LockStatus | null>(supabase.rpc(DraftRpc.GetLockStatus, { p_school: schoolId }));

// Re-acquires the lock for my open draft without recording a change. Throws LOCKED when someone else is editing.
export const acquireLock = async (schoolId: string): Promise<string> => {
  const { data, error } = await supabase.rpc(DraftRpc.AcquireLock, { p_school: schoolId });
  if (error) throw toDraftRpcError(error);
  return data;
};

// Done editing: drops my lock, the draft stays open.
export const releaseLock = async (schoolId: string): Promise<void> => {
  const { error } = await supabase.rpc(DraftRpc.ReleaseLock, { p_school: schoolId });
  if (error) throw toDraftRpcError(error);
};

// Admin only. Returns the admin's own draft id (created empty when needed).
export const takeOverLock = async (schoolId: string): Promise<string> => {
  const { data, error } = await supabase.rpc(DraftRpc.TakeOverLock, { p_school: schoolId });
  if (error) throw toDraftRpcError(error);
  return data;
};

// Puts one pending change back. Throws HAS_DEPENDENTS (count in `details`) when later changes build on it.
export const undoChange = async (changeId: string): Promise<void> => {
  const { error } = await supabase.rpc(DraftRpc.UndoChange, { p_change: changeId });
  if (error) throw toDraftRpcError(error);
};

// Discards every pending change after this one; resolves to the ids that were undone.
export const restoreToChange = async (changeId: string): Promise<string[]> => {
  const { data, error } = await supabase.rpc(DraftRpc.RestoreToChange, { p_change: changeId });
  if (error) throw toDraftRpcError(error);
  return data;
};

// Dry run: every rule is checked, nothing is written.
export const validatePublish = async (input: PublishChangesInput): Promise<ValidatePublishResult> => {
  const { draftId, changeIds } = input;
  const { data, error } = await supabase.rpc(DraftRpc.ValidatePublish, {
    p_draft: draftId,
    p_change_ids: changeIds,
  });
  if (error) throw toDraftRpcError(error);
  return toValidateResult(data as unknown as JsonValue);
};

// The only call that writes live tables. A failed rule rolls everything back.
export const publishChanges = async (input: PublishChangesInput): Promise<PublishResult> => {
  const { draftId, changeIds } = input;
  const { data, error } = await supabase.rpc(DraftRpc.PublishChanges, {
    p_draft: draftId,
    p_change_ids: changeIds,
  });
  if (error) throw toDraftRpcError(error);
  return toPublishResult(data as unknown as JsonValue);
};

// Pending and undone changes of one draft (mine, or another person's when I can publish), with the author's name.
// `created_by` and `owner_id` point to auth.users, so the name comes from a second read of profiles.
export const getDraftForReview = async (draftId: string): Promise<ReviewDraft> => {
  const draft = await executeQuery<ReviewDraftRow>(
    supabase
      .from(DRAFTS_TABLE)
      .select("id, owner_id, status, submit_note, review_note, submitted_at")
      .eq("id", draftId)
      .single(),
  );
  const [changes, profiles] = await Promise.all([
    executeQuery<DraftChange[]>(
      supabase
        .from(DRAFT_CHANGES_TABLE)
        .select("*")
        .eq("draft_id", draftId)
        .in("state", [`${ChangeState.Pending}`, `${ChangeState.Undone}`])
        .order("seq"),
    ),
    executeQuery<ProfileNameRow[]>(
      supabase.from(PROFILES_TABLE).select("user_id, full_name").eq("user_id", draft.ownerId),
    ),
  ]);
  return {
    draftId: draft.id,
    ownerId: draft.ownerId,
    ownerName: profiles[0]?.fullName ?? null,
    status: draft.status,
    submitNote: draft.submitNote,
    reviewNote: draft.reviewNote,
    submittedAt: draft.submittedAt,
    changes,
  };
};
