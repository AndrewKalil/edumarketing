import { corsHeaders } from "./cors.ts";
import { ErrorCode, HTTP_SERVER_ERROR } from "./constants.ts";

export class HttpError extends Error {
  constructor(
    readonly status: number,
    readonly code: ErrorCode,
    message: string,
  ) {
    super(message);
  }
}

export const jsonResponse = (
  status: number,
  body: unknown,
  request?: Request,
): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders(request),
      "Content-Type": "application/json",
    },
  });

export const toResponse = (error: unknown, request?: Request): Response => {
  if (error instanceof HttpError) {
    return jsonResponse(
      error.status,
      { ok: false, code: error.code, message: error.message },
      request,
    );
  }
  console.error(error);
  return jsonResponse(
    HTTP_SERVER_ERROR,
    { ok: false, code: ErrorCode.Internal, message: "Something went wrong" },
    request,
  );
};
