import type { ComponentType } from "react";

import { ReviewEmptyState } from "./ReviewEmptyState";
import { ReviewLoadError } from "./ReviewLoadError";
import { ReviewLoading } from "./ReviewLoading";
import { ReviewNotWaiting } from "./ReviewNotWaiting";
import { ReviewStatusKind } from "./ReviewPage.types";

export const REVIEW_COPY = {
  title: "Review changes",
  you: "You",
  author: "Author",
  showUndone: "Show undone",
  hideUndone: "Hide undone",
  undoneHeading: "Undone changes",
  alreadySubmitted: "Your changes are already waiting for approval.",
  conflicted: "Resolve the clash first.",
  waitingForSave: "Waiting for your last edit to save.",
  selectAtLeastOne: "Select at least one change.",
  checksOut: "Everything checks out. Ready to publish.",
  restored: "Restored. Later changes were discarded.",
  undone: "Change undone.",
  undoneAll: "Changes undone.",
  checkFirst: "Manually check to be able to publish.",
  undoBlocked: "That change has later changes that depend on it. Undo them first.",
  actionFailed: "Something went wrong. Try again.",
  publishFailed: "Couldn't publish.",
} as const;

export const GALLERY_BLOCKED_NAMES_SHOWN = 3;

export const REVIEW_ROW_ID_PREFIX = "change-";

// What the screen shows instead of the list.
export const REVIEW_STATUS_COMPONENTS: Record<ReviewStatusKind, ComponentType> = {
  [ReviewStatusKind.Loading]: ReviewLoading,
  [ReviewStatusKind.Failed]: ReviewLoadError,
  [ReviewStatusKind.Empty]: ReviewEmptyState,
  [ReviewStatusKind.NotWaiting]: ReviewNotWaiting,
};

export const DISCARD_REVIEW_COPY = {
  confirm: "Discard draft",
  title: "Discard this draft?",
} as const;
