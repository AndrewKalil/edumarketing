import { createServiceClient } from "../_shared/auth.ts";
import { REBUILD_STATE_TABLE } from "./constants.ts";
import { handleHealth } from "./handler.ts";
import type { HealthDeps } from "./handler.types.ts";

const buildDeps = (): HealthDeps => {
  const service = createServiceClient();
  return {
    pingDatabase: async () => {
      const { error } = await service
        .from(REBUILD_STATE_TABLE)
        .select("school_id")
        .limit(1);
      if (error) throw error;
    },
    getRebuildDetail: async () => {
      const { data, error } = await service
        .from(REBUILD_STATE_TABLE)
        .select("pending, last_fired_at, last_status, consecutive_failures")
        .order("last_fired_at", { ascending: false, nullsFirst: false });
      if (error) throw error;
      const rows = data ?? [];
      return {
        pendingSchools: rows.filter((row) => row.pending).length,
        lastFiredAt: rows[0]?.last_fired_at ?? null,
        lastStatus: rows[0]?.last_status ?? null,
        consecutiveFailures: Math.max(
          0,
          ...rows.map((row) => row.consecutive_failures),
        ),
      };
    },
    now: () => new Date(),
  };
};

Deno.serve((request: Request) => handleHealth(request, buildDeps()));
