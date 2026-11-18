import type { SubmittedDraft } from "~types";

export interface ApprovalsDialogProps {
  isOpen: boolean;
  drafts: SubmittedDraft[];
  onClose: () => void;
}
