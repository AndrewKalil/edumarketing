import { ErrorCode, HTTP_FORBIDDEN, HTTP_METHOD_NOT_ALLOWED, HTTP_BAD_REQUEST } from "./constants.ts";
import type { DatabaseClient } from "./auth.types.ts";
import { HttpError } from "./errors.ts";

export const assertPost = (request: Request): void => {
  if (request.method !== "POST") {
    throw new HttpError(
      HTTP_METHOD_NOT_ALLOWED,
      ErrorCode.MethodNotAllowed,
      "Use POST",
    );
  }
};

export const assertGet = (request: Request): void => {
  if (request.method !== "GET") {
    throw new HttpError(
      HTTP_METHOD_NOT_ALLOWED,
      ErrorCode.MethodNotAllowed,
      "Use GET",
    );
  }
};

export const readJsonBody = async (request: Request): Promise<unknown> => {
  try {
    return await request.json();
  } catch {
    throw new HttpError(HTTP_BAD_REQUEST, ErrorCode.InvalidJson, "Body must be JSON");
  }
};

// The database decides who may publish; the function never re-implements the role check.
export const assertCanPublish = async (
  caller: DatabaseClient,
  schoolId: string,
): Promise<void> => {
  const { data, error } = await caller.rpc("can_publish", { p_school: schoolId });
  if (error) throw error;
  if (data !== true) {
    throw new HttpError(
      HTTP_FORBIDDEN,
      ErrorCode.Forbidden,
      "Only school admins can do this",
    );
  }
};
