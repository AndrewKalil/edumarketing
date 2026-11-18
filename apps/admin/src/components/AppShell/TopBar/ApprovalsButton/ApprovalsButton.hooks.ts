import { useDisclosure } from "@kalortech/shared-logic";

import { useSubmittedDrafts } from "~hooks";
import { useMembership } from "~providers";

import { APPROVER_ROLE } from "./ApprovalsButton.constants";

export const useApprovalsButton = () => {
  const { membership } = useMembership();
  const drafts = useSubmittedDrafts();
  const { isOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  const canApprove = membership.isPlatformAdmin || membership.role === APPROVER_ROLE;

  return {
    drafts,
    isOpen,
    isVisible: canApprove && drafts.length > 0,
    onOpenHandler,
    onCloseHandler,
  };
};
