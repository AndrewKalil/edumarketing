import type { ApprovalDraft } from "~services";

export interface ApprovalRowProps {
  draft: ApprovalDraft;
  // Called when the reviewer follows the link, so the dialog can close.
  onReview: () => void;
}
