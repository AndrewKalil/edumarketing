import { ChangeOp, DraftStatus } from "@edumarketing/domain";
import type { Database } from "@edumarketing/backend/types";

export const DRAFTS_TABLE = "drafts";
export const DRAFT_CHANGES_TABLE = "draft_changes";
export const PROFILES_TABLE = "profiles";

export enum DraftRpc {
  RecordChange = "record_change",
  RecordChanges = "record_changes",
  UndoChange = "undo_change",
  RestoreToChange = "restore_to_change",
  ValidatePublish = "validate_publish",
  PublishChanges = "publish_changes",
  SubmitDraft = "submit_draft",
  RecallDraft = "recall_draft",
  SendBackDraft = "send_back_draft",
  DiscardDraft = "discard_draft",
  DismissReviewNote = "dismiss_review_note",
  ResolveConflict = "resolve_conflict",
}

export const DRAFT_QUERY_KEYS = {
  all: ["drafts"],
  current: (schoolId: string) => ["drafts", "current", schoolId],
  approvals: (schoolId: string) => ["drafts", "approvals", schoolId],
  reviews: ["drafts", "review"],
  conflicts: (draftId: string) => ["drafts", "conflicts", draftId],
  conflictLiveRows: (draftId: string) => ["drafts", "conflicts", draftId, "live"],
  droppedCount: (draftId: string) => ["drafts", "dropped", draftId],
  review: (draftId: string) => ["drafts", "review", draftId],
};

// Live content (announcements, media, ...) read by screens. Refetched after publish, undo and restore.
export const CONTENT_QUERY_KEYS = {
  all: ["content"],
};

// Friendly wording per database constraint, shown instead of the raw message. Content tickets add theirs.
export const CONSTRAINT_MESSAGES: Record<string, string> = {
  year_dates: "The end date must be after the start date.",
  announcement_expiry: "The removal date must be after the show-from date.",
  announcements_link_url_check: "The link must start with http:// or https://.",
  announcements_slug_check: "The address can only use lowercase letters, numbers and hyphens.",
  announcements_title_check: "Add a title.",
  announcements_body_md_check: "Add the announcement text.",
  announcements_subtitle_not_blank: "Add a subtitle or leave it empty.",
  ends_after_start: "The end must be after the start.",
  term_dates: "A term needs both dates, and the end can't be before the start.",
  terms_year_name: "This school year already has a term with that name.",
  events_title_check: "Add a title.",
  events_link_url_check: "The link must start with http:// or https://.",
  terms_name_check: "Add a name for the term.",
  student_consent: "Can't be published until parental consent is recorded.",
  student_has_year: "Choose a school year for this student.",
  people_full_name_check: "Add a name.",
  school_years_school_id_label_key: "A school year with that name already exists.",
  years_no_overlap: "The new school year overlaps another year's dates.",
  announcements_school_id_slug_key: "This address is already used by another announcement.",
};

// The enum values are the DB values; the map gives the typed literal the RPC signature wants.
export const CHANGE_OP_TO_DB: Record<ChangeOp, Database["public"]["Enums"]["change_op"]> = {
  [ChangeOp.Create]: "create",
  [ChangeOp.Update]: "update",
  [ChangeOp.Archive]: "archive",
  [ChangeOp.Restore]: "restore",
  [ChangeOp.Delete]: "delete",
};

// PostgREST error codes: a failed fetch comes back with an empty code.
export const NETWORK_ERROR_CODE = "";

// The statuses in which a draft still belongs to its owner (matches the unique index).
export const OWNER_DRAFT_STATUSES: `${DraftStatus}`[] = [
  `${DraftStatus.Open}`,
  `${DraftStatus.Submitted}`,
  `${DraftStatus.Conflicted}`,
];

// What an admin decides for one clashing change: the draft value wins, or the published one stays.
export enum ConflictChoice {
  KeepMine = "keep_mine",
  UsePublished = "use_published",
}

// Live rows are looked up by id, except the per-school singletons (profile, branding) whose key is the school id.
export const LIVE_ROW_KEY = "id";
export const LIVE_SINGLETON_KEY = "school_id";
