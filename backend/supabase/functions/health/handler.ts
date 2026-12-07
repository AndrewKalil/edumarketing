import { isServiceRole } from "../_shared/auth.ts";
import { HTTP_OK, HTTP_SERVICE_UNAVAILABLE } from "../_shared/constants.ts";
import { jsonResponse, toResponse } from "../_shared/errors.ts";
import { preflightResponse } from "../_shared/cors.ts";
import { assertGet } from "../_shared/guard.ts";
import { REBUILD_FAILURE_ALERT_THRESHOLD } from "./constants.ts";
import type { HealthDeps } from "./handler.types.ts";

export const handleHealth = async (
  request: Request,
  deps: HealthDeps,
): Promise<Response> => {
  if (request.method === "OPTIONS") return preflightResponse(request);
  try {
    assertGet(request);
    try {
      await deps.pingDatabase();
    } catch (error) {
      console.error("health: database unreachable", error);
      return jsonResponse(HTTP_SERVICE_UNAVAILABLE, { ok: false }, request);
    }
    const base = { ok: true, time: deps.now().toISOString() };
    if (!isServiceRole(request)) return jsonResponse(HTTP_OK, base, request);

    const detail = await deps.getRebuildDetail();
    return jsonResponse(
      HTTP_OK,
      {
        ...base,
        ...detail,
        degraded: detail.consecutiveFailures >= REBUILD_FAILURE_ALERT_THRESHOLD,
      },
      request,
    );
  } catch (error) {
    return toResponse(error, request);
  }
};
