import type { DraftChange } from "@edumarketing/domain";

export interface RestoreModalProps {
  isOpen: boolean;
  // One sentence per discarded change, capped; the rest is only counted.
  lines: string[];
  hiddenCount: number;
  totalCount: number;
  isPending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export interface GetRestoreLinesOptions {
  changes: DraftChange[];
  limit: number;
}

export interface RestoreLines {
  lines: string[];
  hiddenCount: number;
}
