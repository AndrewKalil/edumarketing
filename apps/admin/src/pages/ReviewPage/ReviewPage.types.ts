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
}

export interface FormatPublishedMessageOptions {
  conflictedCount: number;
}

export interface FormatSelectionSummaryOptions {
  selectedCount: number;
  totalCount: number;
}

export enum ReviewStatusKind {
  Loading = "loading",
  Failed = "failed",
  Empty = "empty",
}

export interface GetReviewStatusKindOptions {
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
}
