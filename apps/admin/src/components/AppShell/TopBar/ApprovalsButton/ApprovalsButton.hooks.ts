import { useDisclosure } from "@kalortech/shared-logic";

import { usePermissions, useSubmittedDrafts } from "~hooks";

export const useApprovalsButton = () => {
  const { can } = usePermissions();
  const drafts = useSubmittedDrafts();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  return {
    drafts,
    isOpen,
    isVisible: can.publish() && drafts.length > 0,
    onOpenHandler,
    onCloseHandler,
  };
};
