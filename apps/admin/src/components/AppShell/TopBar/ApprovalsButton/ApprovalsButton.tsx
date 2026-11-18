import { Button } from "antd";
import { ClipboardCheck } from "lucide-react";

import { useApprovalsButton } from "./ApprovalsButton.hooks";
import { ApprovalsDialog } from "./ApprovalsDialog";

// Admins only; hidden when nothing is waiting. Opens a quick inbox, publishing stays on the review screen.
export const ApprovalsButton = () => {
  const { drafts, isOpen, isVisible, onOpenHandler, onCloseHandler } = useApprovalsButton();

  if (!isVisible) return null;

  return (
    <>
      <Button icon={<ClipboardCheck size={16} />} onClick={onOpenHandler}>
        {`Approvals (${drafts.length})`}
      </Button>
      <ApprovalsDialog isOpen={isOpen} drafts={drafts} onClose={onCloseHandler} />
    </>
  );
};
