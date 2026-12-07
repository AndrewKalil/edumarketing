import { createServiceClient } from "../_shared/auth.ts";
import { callDeployHook } from "./deploy.ts";
import { handleRebuild } from "./handler.ts";
import type { RebuildDeps } from "./handler.types.ts";

const buildDeps = (): RebuildDeps => {
  const service = createServiceClient();
  return {
    claimDue: async (quietPeriodMinutes) => {
      const { data, error } = await service.rpc("rebuild_claim_due", {
        p_quiet_minutes: quietPeriodMinutes,
      });
      if (error) throw error;
      return data ?? [];
    },
    claimAll: async () => {
      const { data, error } = await service.rpc("rebuild_claim_all");
      if (error) throw error;
      return data ?? [];
    },
    callDeployHook,
    recordResult: async (schoolIds, status) => {
      const { error } = await service.rpc("rebuild_record_result", {
        p_schools: schoolIds,
        p_status: status,
      });
      if (error) throw error;
    },
  };
};

Deno.serve((request: Request) => handleRebuild(request, buildDeps()));
