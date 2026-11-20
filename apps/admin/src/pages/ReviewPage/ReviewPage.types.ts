import type { DraftChange } from "@edumarketing/domain";

import type { PublishError, ReviewDraft } from "~services";

export interface PendingUnselect {
  changeId: string;
  // Selected changes that depend (directly or not) on the one being unselected.
  dependentIds: string[];
}

export interface UseReviewSelectionOptions {
  pendingChanges: DraftChange[];
}

export interface UseReviewActionsOptions {
  review: ReviewDraft | null;
  pendingChanges: DraftChange[];
  selectedIds: string[];
  rowNames: Record<string, string>;
  onIncludeIds: (ids: string[]) => void;
}

export interface SummaryItem {
  id: string;
  // Where it went wrong, e.g. "School year: end date"; null for a general failure.
  label: string | null;
  message: string;
  changeId: string | null;
}

export interface ToSummaryItemsOptions {
  errors: PublishError[];
  changes: DraftChange[];
  rowNames: Record<string, string>;
}

export interface FormatPublishedMessageOptions {
  conflictedCount: number;
}

export interface FormatUndoAllTitleOptions {
  selectedCount: number;
  // Selected changes plus everything that depends on them.
  undoCount: number;
}

export enum ReviewStatusKind {
  Loading = "loading",
  Failed = "failed",
  Empty = "empty",
  NotWaiting = "not-waiting",
}

export interface GetReviewStatusKindOptions {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  // Reviewing a draft that is no longer waiting for approval.
  isNotWaiting: boolean;
}

export interface UseReviewLifecycleOptions {
  review: ReviewDraft | null;
  isReviewer: boolean;
}
