import { useTenant } from "@kalortech/shared-components";
import { skipToken, useQuery } from "@tanstack/react-query";

import { useSession , DRAFT_REFETCH_INTERVAL_MS } from "~providers";
import { DRAFT_QUERY_KEYS, getApprovalDrafts } from "~services";

import { usePermissions } from "./usePermissions";

// Other people's drafts for school admins: submitted ones to review, stale open and conflicted ones as information.
// Everyone else gets nothing (and no request).
export const useApprovalDrafts = () => {
  const { tenant } = useTenant();
  const { user } = useSession();
  const { can } = usePermissions();
  const schoolId = tenant?.id ?? null;
  const userId = user?.id ?? null;

  return useQuery({
    queryKey: DRAFT_QUERY_KEYS.approvals(schoolId ?? ""),
    queryFn: schoolId && userId && can.publish() ? () => getApprovalDrafts({ schoolId, userId }) : skipToken,
    refetchInterval: DRAFT_REFETCH_INTERVAL_MS,
    refetchOnWindowFocus: true,
  });
};
