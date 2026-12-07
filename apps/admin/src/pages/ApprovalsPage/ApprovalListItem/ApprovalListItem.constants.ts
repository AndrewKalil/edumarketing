import { DraftStatus } from "@edumarketing/domain";

export const APPROVAL_STATUS_COPY: Record<DraftStatus, string> = {
  [DraftStatus.Submitted]: "Waiting for approval",
  [DraftStatus.Conflicted]: "Clash",
  [DraftStatus.Open]: "Open for over 7 days",
  [DraftStatus.Published]: "Published",
  [DraftStatus.Discarded]: "Discarded",
};

export const APPROVAL_STATUS_TAG_COLORS: Record<DraftStatus, string> = {
  [DraftStatus.Submitted]: "blue",
  [DraftStatus.Conflicted]: "orange",
  [DraftStatus.Open]: "default",
  [DraftStatus.Published]: "green",
  [DraftStatus.Discarded]: "default",
};

export const APPROVAL_LIST_COPY = {
  someone: "Someone",
  review: "Review",
  resolve: "Resolve",
  note: "Note:",
} as const;
