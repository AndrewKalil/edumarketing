import type { ReactNode } from "react";
import type { ApplyDraftChangesOptions, DraftChange, DraftStatus } from "@edumarketing/domain";

import type { DraftChangeInput } from "~services";

import type { SaveStatusState } from "./DraftProvider.constants";
import type { EnqueueOptions } from "./SaveQueue";

export type DraftEnqueueOptions = Omit<EnqueueOptions, "draftId">;

export interface DraftContextValue {
  status: SaveStatusState;
  // My draft (open | submitted | conflicted); all null when I have none yet.
  draftId: string | null;
  draftStatus: DraftStatus | null;
  // The admin's note from "Send back"; the note I wrote when submitting.
  reviewNote: string | null;
  submitNote: string | null;
  // Last change to the draft row (the merge sets it when a draft turns conflicted).
  updatedAt: string | null;
  // Changes in my open draft, including the ones still being sent; drives "Review changes (N)".
  pendingCount: number;
  onRetryHandler: () => void;
  // One-line message about edits that were skipped (shown by the shell, dismissed by the user).
  notice: string | null;
  onDismissNoticeHandler: () => void;
  // Server's pending changes + the ones still in the save queue: the input to the overlay.
  overlayChanges: DraftChange[];
  // Queues changes for saving. Use the autosave hooks instead of calling this directly.
  enqueue: (options: DraftEnqueueOptions) => void;
}

export interface DraftProviderProps {
  children: ReactNode;
}

export type UseOverlayRowsOptions<TRow extends object> = Omit<ApplyDraftChangesOptions<TRow>, "changes">;

export interface ToSyntheticChangesOptions {
  entries: { id: string; changes: DraftChangeInput[]; createdAt: string }[];
  schoolId: string;
  userId: string;
  baseSeq: number;
}
