import type { ChangeOp, DraftChange, DraftStatus, JsonValue } from "@edumarketing/domain";

import type { ConflictChoice } from "./drafts.constants";


// One change as the app describes it. `field` is the snake_case column; `value` is the DB-shaped jsonb value.
export interface DraftChangeInput {
  op: ChangeOp;
  tableName: string;
  rowId: string;
  field: string | null;
  value: JsonValue | null;
}

export interface RecordChangeInput {
  schoolId: string;
  change: DraftChangeInput;
}

export interface RecordChangesInput {
  schoolId: string;
  changes: DraftChangeInput[];
}

// A type alias (not an interface) so it is assignable to the generated `Json` index signature.
export type RecordChangesPayloadEntry = {
  op: string;
  table: string;
  row_id: string;
  field: string | null;
  value: JsonValue | null;
};

// The owner's draft in open | submitted | conflicted, with its pending changes.
export interface CurrentDraft {
  draftId: string | null;
  status: DraftStatus | null;
  reviewNote: string | null;
  submitNote: string | null;
  updatedAt: string | null;
  changes: DraftChange[];
}

// The draft row as read from the table (camelized).
export interface CurrentDraftRow {
  id: string;
  status: DraftStatus;
  reviewNote: string | null;
  submitNote: string | null;
  updatedAt: string;
}

export interface GetCurrentDraftOptions {
  schoolId: string;
  userId: string;
}

export interface DraftRpcErrorSource {
  message: string;
  code?: string;
  details?: string | null;
}

// The draft as the review screen shows it: pending and undone changes plus the author's name.
export interface ReviewDraft {
  draftId: string;
  ownerId: string;
  ownerName: string | null;
  status: DraftStatus;
  submitNote: string | null;
  reviewNote: string | null;
  submittedAt: string | null;
  changes: DraftChange[];
}

export interface ReviewDraftRow {
  id: string;
  ownerId: string;
  status: DraftStatus;
  submitNote: string | null;
  reviewNote: string | null;
  submittedAt: string | null;
}

export interface ProfileNameRow {
  userId: string;
  fullName: string | null;
}

// One failed rule from validate_publish. `changeId` is null for deferred-constraint failures.
export interface PublishError {
  changeId: string | null;
  tableName: string | null;
  rowId: string | null;
  field: string | null;
  code: string;
  message: string;
}

export interface ValidatePublishResult {
  isOk: boolean;
  errors: PublishError[];
}

export interface PublishMergeResult {
  checked: number;
  dropped: number;
  conflictedDrafts: string[];
}

export interface PublishResult {
  version: number;
  published: number;
  merge: PublishMergeResult;
}

export interface PublishChangesInput {
  draftId: string;
  changeIds: string[];
}

// Another person's draft as the Approvals page lists it. Counts and areas cover pending changes only.
export interface ApprovalDraft {
  id: string;
  ownerId: string;
  ownerName: string | null;
  status: DraftStatus;
  submittedAt: string | null;
  createdAt: string;
  note: string | null;
  changeCount: number;
  // Human names of the tables touched, in order of first appearance.
  areas: string[];
}

export interface ApprovalDraftRow {
  id: string;
  ownerId: string;
  status: DraftStatus;
  submittedAt: string | null;
  createdAt: string;
  submitNote: string | null;
  draftChanges: { tableName: string; state: string }[];
}

export interface GetApprovalDraftsOptions {
  schoolId: string;
  userId: string;
}

export interface ToApprovalDraftsOptions {
  rows: ApprovalDraftRow[];
  profiles: ProfileNameRow[];
  // Open drafts created before this moment count as stale and are listed; younger open drafts are not.
  staleBefore: string;
}

export interface SubmitDraftInput {
  draftId: string;
  note?: string | null;
}

export interface SendBackDraftInput {
  draftId: string;
  note: string;
}

export interface ResolveConflictInput {
  changeId: string;
  choice: ConflictChoice;
}

// A draft in a clash, with the changes that clash (state = conflicted), oldest first.
export interface ConflictedDraft {
  draftId: string;
  ownerId: string;
  ownerName: string | null;
  status: DraftStatus;
  changes: DraftChange[];
}

export interface GetLiveRowsOptions {
  schoolId: string;
  changes: DraftChange[];
}

// A live row as read from its table (camelized keys), or null when it no longer exists. Keyed `${tableName}:${rowId}`.
export type LiveRows = Record<string, Record<string, JsonValue> | null>;
