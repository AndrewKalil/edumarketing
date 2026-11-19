import { ChangeState } from "@edumarketing/domain";
import { executeQuery } from "@kalortech/shared-logic";
import type { DraftChange } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import {
  CHANGE_OP_TO_DB,
  DRAFT_CHANGES_TABLE,
  DRAFTS_TABLE,
  DraftRpc,
  OWNER_DRAFT_STATUSES,
} from "./drafts.constants";
import { toDraftRpcError, toRecordChangesPayload } from "./drafts.utils";
import type {
  CurrentDraft,
  CurrentDraftRow,
  GetCurrentDraftOptions,
  LockStatus,
  RecordChangeInput,
  RecordChangesInput,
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
