import type { ApprovalDraft } from "~services";

export interface ApprovalsDialogProps {
  isOpen: boolean;
  drafts: ApprovalDraft[];
  onClose: () => void;
}
