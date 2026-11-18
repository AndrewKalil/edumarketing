import { ChangeState, DraftStatus } from "@edumarketing/domain";
import { executeQuery } from "@kalortech/shared-logic";
import type { DraftChange } from "@edumarketing/domain";

import { supabase } from "~integrations/supabase";

import {
  CHANGE_OP_TO_DB,
  DRAFT_CHANGES_TABLE,
  DRAFTS_TABLE,
  DraftRpc,
} from "./drafts.constants";
import { toDraftRpcError, toRecordChangesPayload } from "./drafts.utils";
import type {
  CurrentDraft,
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

// RLS lets admins read other people's drafts, so the read is explicitly scoped to the caller's own open draft.
export const getCurrentDraft = async (options: GetCurrentDraftOptions): Promise<CurrentDraft> => {
  const { schoolId, userId } = options;
  const draft = await executeQuery<{ id: string } | null>(
    supabase
      .from(DRAFTS_TABLE)
      .select("id")
      .eq("school_id", schoolId)
      .eq("owner_id", userId)
      .eq("status", `${DraftStatus.Open}`)
      .maybeSingle(),
  );
  if (!draft) return { draftId: null, changes: [] };

  const changes = await executeQuery<DraftChange[]>(
    supabase
      .from(DRAFT_CHANGES_TABLE)
      .select("*")
      .eq("draft_id", draft.id)
      .eq("state", `${ChangeState.Pending}`)
      .order("seq"),
  );
  return { draftId: draft.id, changes };
};

export const getLockStatus = (schoolId: string): Promise<LockStatus | null> =>
  executeQuery<LockStatus | null>(supabase.rpc(DraftRpc.GetLockStatus, { p_school: schoolId }));
