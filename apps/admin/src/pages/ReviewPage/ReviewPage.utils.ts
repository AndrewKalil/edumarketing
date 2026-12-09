import { DraftStatus, REBUILD_QUIET_PERIOD_MINUTES, getDependents, groupChangesByItem } from "@edumarketing/domain";
import type { ChangeGroup, DraftChange } from "@edumarketing/domain";

import { getChangeRowLabel } from "~utils";

import { getFieldLabel } from "./ChangeRow/ChangeRow.utils";
import { GALLERY_BLOCKED_NAMES_SHOWN, REVIEW_COPY } from "./ReviewPage.constants";
import { ReviewStatusKind } from "./ReviewPage.types";
import type {
  FormatPublishedMessageOptions,
  FormatUndoAllTitleOptions,
  GetReviewStatusKindOptions,
  SummaryItem,
  ToSummaryItemsOptions,
} from "./ReviewPage.types";

export const pluralize = (count: number, noun: string): string => `${count} ${noun}${count === 1 ? "" : "s"}`;

export const formatChangeCount = (count: number): string => pluralize(count, "change");

// Dependents of the selection go too, so the count can be bigger than what is ticked.
export const formatUndoAllTitle = (options: FormatUndoAllTitleOptions): string => {
  const { selectedCount, undoCount } = options;
  const base = `Undo ${formatChangeCount(undoCount)}?`;
  return undoCount > selectedCount ? `${base} Includes ${undoCount - selectedCount} that depend on the selection.` : base;
};

export const formatAlsoIncluding = (count: number): string =>
  `Also including ${formatChangeCount(count)} this depends on.`;

export const formatUnselectWarning = (count: number): string =>
  `Unselecting this also unselects ${formatChangeCount(count)} that depend on it.`;

export const formatUndoBlocked = (count: number): string =>
  `${count} later ${count === 1 ? "change depends" : "changes depend"} on this. Undo them first, or restore to an earlier point.`;

// Names up to three titled photos; photos without a title are counted ("2 untitled photos").
export const formatGalleryBlockedReason = (photoTitles: string[]): string => {
  const titled = photoTitles.filter((title) => title !== "");
  const untitledCount = photoTitles.length - titled.length;
  const shown = titled.slice(0, GALLERY_BLOCKED_NAMES_SHOWN);
  const rest = titled.length - shown.length;
  const parts = [...shown];
  if (rest > 0) parts.push(pluralize(rest, "more photo"));
  if (untitledCount > 0) parts.push(pluralize(untitledCount, "untitled photo"));
  return `Add a description to ${parts.join(", ")} before publishing.`;
};

export const formatPublishLabel = (count: number): string => `Publish ${formatChangeCount(count)}`;

export const formatPublishedMessage = (options: FormatPublishedMessageOptions): string => {
  const { conflictedCount } = options;
  const base = `Published. The website will update within about ${REBUILD_QUIET_PERIOD_MINUTES} minutes.`;
  return conflictedCount > 0 ? `${base} ${pluralize(conflictedCount, "other draft")} now clash with it.` : base;
};

// Everything that builds on a change, directly or through other changes.
export const getTransitiveDependents = (changeId: string, changes: DraftChange[]): DraftChange[] => {
  const found = new Map<string, DraftChange>();
  const queue = [changeId];
  while (queue.length > 0) {
    const currentId = queue.pop();
    if (currentId === undefined) continue;
    getDependents(currentId, changes)
      .filter((dependent) => !found.has(dependent.id))
      .forEach((dependent) => {
        found.set(dependent.id, dependent);
        queue.push(dependent.id);
      });
  }
  return [...found.values()];
};

// The changes plus everything built on them, newest first so no change is undone before its dependents.
export const getUndoOrder = (changeIds: string[], pendingChanges: DraftChange[]): string[] => {
  const byId = new Map<string, DraftChange>();
  changeIds.forEach((id) => {
    const change = pendingChanges.find((candidate) => candidate.id === id);
    if (!change) return;
    byId.set(id, change);
    getTransitiveDependents(id, pendingChanges).forEach((dependent) => byId.set(dependent.id, dependent));
  });
  return [...byId.values()].sort((first, second) => second.seq - first.seq).map((change) => change.id);
};

// Newest first everywhere on screen: changes inside an item, and the items themselves by their latest change.
export const sortChangesNewestFirst = (changes: DraftChange[]): DraftChange[] =>
  [...changes].sort((first, second) => second.seq - first.seq);

export const groupChangesNewestFirst = (changes: DraftChange[]): ChangeGroup[] =>
  groupChangesByItem(changes)
    .map((group) => ({ ...group, changes: sortChangesNewestFirst(group.changes) }))
    .sort((first, second) => (second.changes[0]?.seq ?? 0) - (first.changes[0]?.seq ?? 0));

export const toSummaryItems =(options: ToSummaryItemsOptions): SummaryItem[] => {
  const { errors, changes, rowNames } = options;
  return errors.map((error, index) => {
    const change = changes.find((candidate) => candidate.id === error.changeId);
    const rowLabel = change
      ? getChangeRowLabel({
          tableName: change.tableName,
          changes: changes.filter((candidate) => candidate.rowId === change.rowId),
          liveName: rowNames[`${change.tableName}:${change.rowId}`] ?? null,
        })
      : null;
    const label = change && rowLabel ? `${rowLabel}: ${getFieldLabel(change)}` : null;
    return { id: `${error.changeId ?? "general"}-${index}`, label, message: error.message, changeId: change?.id ?? null };
  });
};

export const getReviewStatusKind = (options: GetReviewStatusKindOptions): ReviewStatusKind | null => {
  if (options.isLoading) return ReviewStatusKind.Loading;
  if (options.isError) return ReviewStatusKind.Failed;
  if (options.isNotWaiting) return ReviewStatusKind.NotWaiting;
  return options.isEmpty ? ReviewStatusKind.Empty : null;
};

// Submitting needs an open draft; a draft that is waiting or in a clash cannot be sent again.
export const getSubmitBlockedReason = (draftStatus: DraftStatus | null): string | null => {
  if (draftStatus === DraftStatus.Submitted) return REVIEW_COPY.alreadySubmitted;
  if (draftStatus === DraftStatus.Conflicted) return REVIEW_COPY.conflicted;
  return null;
};
