import { assertServiceRole } from "../_shared/auth.ts";
import {
  ErrorCode,
  HTTP_BAD_REQUEST,
  HTTP_OK,
  HTTP_SERVER_ERROR,
} from "../_shared/constants.ts";
import { HttpError, jsonResponse, toResponse } from "../_shared/errors.ts";
import { assertPost, readJsonBody } from "../_shared/guard.ts";
import {
  DEPLOY_HOOK_ERROR_STATUS,
  MESSAGE_INVALID_MODE,
  REBUILD_QUIET_PERIOD_MINUTES,
  RebuildMode,
} from "./constants.ts";
import type { RebuildDeps } from "./handler.types.ts";

const parseMode = (body: unknown): RebuildMode => {
  const mode =
    typeof body === "object" && body !== null
      ? (body as Record<string, unknown>).mode
      : undefined;
  if (mode === RebuildMode.Tick || mode === RebuildMode.Daily) return mode;
  throw new HttpError(HTTP_BAD_REQUEST, ErrorCode.Invalid, MESSAGE_INVALID_MODE);
};

export const handleRebuild = async (
  request: Request,
  deps: RebuildDeps,
): Promise<Response> => {
  try {
    assertServiceRole(request);
    assertPost(request);
    const mode = parseMode(await readJsonBody(request));
    const due =
      mode === RebuildMode.Daily
        ? await deps.claimAll()
        : await deps.claimDue(REBUILD_QUIET_PERIOD_MINUTES);
    if (due.length === 0) return jsonResponse(HTTP_OK, { ok: true, fired: 0 });

    const status = await deps.callDeployHook();
    await deps.recordResult(due, status);
    const isOk = status < DEPLOY_HOOK_ERROR_STATUS;
    return jsonResponse(isOk ? HTTP_OK : HTTP_SERVER_ERROR, {
      ok: isOk,
      fired: due.length,
      status,
    });
  } catch (error) {
    return toResponse(error);
  }
};
