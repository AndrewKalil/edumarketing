import { useApprovalDrafts, useSetPageTitle } from "~hooks";

import { APPROVALS_PAGE_COPY } from "./ApprovalsPage.constants";

export const useApprovalsPage = () => {
  useSetPageTitle(APPROVALS_PAGE_COPY.title);
  const { data, isLoading } = useApprovalDrafts();

  return { drafts: data ?? [], isLoading };
};
