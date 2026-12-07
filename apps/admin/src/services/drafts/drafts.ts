import { ChangeState } from "@edumarketing/domain";
import { executeQuery } from "@kalortech/shared-logic";
import type { JsonValue , DraftChange } from "@edumarketing/domain";

import { MS_PER_DAY, STALE_DRAFT_DAYS } from "~constants";
import { supabase } from "~integrations/supabase";

import {
  CHANGE_OP_TO_DB,
  DRAFT_CHANGES_TABLE,
  DRAFTS_TABLE,
  DraftRpc,
  LIVE_ROW_KEY,
  LIVE_SINGLETON_KEY,
  PROFILES_TABLE,
  OWNER_DRAFT_STATUSES,
} from "./drafts.constants";
import {
  toApprovalDrafts,
  toDraftRpcError,
  toPublishResult,
  toRecordChangesPayload,
  toValidateResult,
} from "./drafts.utils";
import type {
  ApprovalDraft,
  ApprovalDraftRow,
  CurrentDraft,
  ConflictedDraft,
  CurrentDraftRow,
  GetApprovalDraftsOptions,
  GetCurrentDraftOptions,
  GetLiveRowsOptions,
  LiveRows,
  ResolveConflictInput,
  ProfileNameRow,
  PublishChangesInput,
  PublishResult,
  RecordChangeInput,
  RecordChangesInput,
  ReviewDraft,
  ReviewDraftRow,
  SendBackDraftInput,
  SubmitDraftInput,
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

// Sends my open draft for approval. The optional note travels with it; an old sent-back note is cleared.
export const submitDraft = async (input: SubmitDraftInput): Promise<void> => {
  const { draftId, note } = input;
  const { error } = await supabase.rpc(DraftRpc.SubmitDraft, { p_draft: draftId, p_note: note ?? undefined });
  if (error) throw toDraftRpcError(error);
};

// Back to open so I can keep editing. Does not take the lock.
export const recallDraft = async (draftId: string): Promise<void> => {
  const { error } = await supabase.rpc(DraftRpc.RecallDraft, { p_draft: draftId });
  if (error) throw toDraftRpcError(error);
};

// Admin only: the draft returns to its owner (open) with the admin's note.
export const sendBackDraft = async (input: SendBackDraftInput): Promise<void> => {
  const { draftId, note } = input;
  const { error } = await supabase.rpc(DraftRpc.SendBackDraft, { p_draft: draftId, p_note: note });
  if (error) throw toDraftRpcError(error);
};

// The owner (any state) or an admin: marks pending and conflicted changes undone and closes the draft.
export const discardDraft = async (draftId: string): Promise<void> => {
  const { error } = await supabase.rpc(DraftRpc.DiscardDraft, { p_draft: draftId });
  if (error) throw toDraftRpcError(error);
};

export const dismissReviewNote = async (draftId: string): Promise<void> => {
  const { error } = await supabase.rpc(DraftRpc.DismissReviewNote, { p_draft: draftId });
  if (error) throw toDraftRpcError(error);
};

// Other people's drafts (RLS lets school admins read them): submitted ones to review, open ones older than a
// week and conflicted ones as information. Names come from a second read because owner_id points to auth.users.
export const getApprovalDrafts = async (options: GetApprovalDraftsOptions): Promise<ApprovalDraft[]> => {
  const { schoolId, userId } = options;
  const rows = await executeQuery<ApprovalDraftRow[]>(
    supabase
      .from(DRAFTS_TABLE)
      .select("id, owner_id, status, submitted_at, created_at, submit_note, draft_changes(table_name, state)")
      .eq("school_id", schoolId)
      .neq("owner_id", userId)
      .in("status", OWNER_DRAFT_STATUSES)
      .eq("draft_changes.state", `${ChangeState.Pending}`)
      .order("created_at", { ascending: false }),
  );
  const ownerIds = [...new Set(rows.map((row) => row.ownerId))];
  const profiles =
    ownerIds.length === 0
      ? []
      : await executeQuery<ProfileNameRow[]>(
          supabase.from(PROFILES_TABLE).select("user_id, full_name").in("user_id", ownerIds),
        );
  return toApprovalDrafts({
    rows,
    profiles,
    staleBefore: new Date(Date.now() - STALE_DRAFT_DAYS * MS_PER_DAY).toISOString(),
  });
};

// Admin only: settles every clashing change of the same field and row. "Keep mine" is refused when the live row is gone.
export const resolveConflict = async (input: ResolveConflictInput): Promise<void> => {
  const { changeId, choice } = input;
  const { error } = await supabase.rpc(DraftRpc.ResolveConflict, { p_change: changeId, p_choice: choice });
  if (error) throw toDraftRpcError(error);
};

// The changes that clash in one draft. getCurrentDraft and getDraftForReview only read pending and undone ones.
export const getConflictedChanges = async (draftId: string): Promise<ConflictedDraft> => {
  const draft = await executeQuery<ReviewDraftRow>(
    supabase.from(DRAFTS_TABLE).select("id, owner_id, status, submit_note, review_note, submitted_at").eq("id", draftId).single(),
  );
  const [changes, profiles] = await Promise.all([
    executeQuery<DraftChange[]>(
      supabase
        .from(DRAFT_CHANGES_TABLE)
        .select("*")
        .eq("draft_id", draftId)
        .eq("state", `${ChangeState.Conflicted}`)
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
    changes,
  };
};

// How many of my changes were dropped because the same value was already published meanwhile.
export const getDroppedChangeCount = async (draftId: string): Promise<number> => {
  const { count, error } = await supabase
    .from(DRAFT_CHANGES_TABLE)
    .select("id", { count: "exact", head: true })
    .eq("draft_id", draftId)
    .eq("state", `${ChangeState.Dropped}`);
  if (error) throw new Error(error.message);
  return count ?? 0;
};

// The published rows behind a set of changes, one read per table. A missing row comes back as null.
// The table name is data here, so it is narrowed to one real table name for the typed client; every content table
// has the id and school_id columns that are filtered on.
export const getLiveRows = async (options: GetLiveRowsOptions): Promise<LiveRows> => {
  const { schoolId, changes } = options;
  const idsByTable = new Map<string, Set<string>>();
  changes.forEach((change) => {
    const ids = idsByTable.get(change.tableName) ?? new Set<string>();
    ids.add(change.rowId);
    idsByTable.set(change.tableName, ids);
  });

  const result: LiveRows = {};
  await Promise.all(
    [...idsByTable.entries()].map(async ([tableName, ids]) => {
      const rowIds = [...ids];
      const isSingleton = rowIds.every((rowId) => rowId === schoolId);
      const keyColumn = isSingleton ? LIVE_SINGLETON_KEY : LIVE_ROW_KEY;
      const rows = await executeQuery<Record<string, JsonValue>[]>(
        supabase
          .from(tableName as "events")
          .select("*")
          .eq("school_id", schoolId)
          .in(keyColumn as "id", rowIds),
      );
      rowIds.forEach((rowId) => {
        result[`${tableName}:${rowId}`] = rows.find((row) => (isSingleton ? row.schoolId : row.id) === rowId) ?? null;
      });
    }),
  );
  return result;
};
