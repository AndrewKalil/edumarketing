import type { SubmittedDraft } from "~types";

export interface ApprovalRowProps {
  draft: SubmittedDraft;
  // Called when the reviewer follows the link, so the dialog can close.
  onReview: () => void;
}
