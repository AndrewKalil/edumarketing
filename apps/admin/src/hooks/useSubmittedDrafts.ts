import { useMemo } from "react";
import { DraftStatus } from "@edumarketing/domain";

import type { ApprovalDraft } from "~services";

import { useApprovalDrafts } from "./useApprovalDrafts";

// Drafts waiting for the admin's approval (a subset of the Approvals page). Empty for non-admins.
export const useSubmittedDrafts = (): ApprovalDraft[] => {
  const { data } = useApprovalDrafts();
  return useMemo(() => (data ?? []).filter((draft) => draft.status === DraftStatus.Submitted), [data]);
};
