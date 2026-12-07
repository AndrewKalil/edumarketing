import { createCallerClient, createServiceClient } from "../_shared/auth.ts";
import { preflightResponse } from "../_shared/cors.ts";
import { handleDeactivateUser } from "./handler.ts";

Deno.serve((request: Request) => {
  if (request.method === "OPTIONS") return preflightResponse(request);
  return handleDeactivateUser(request, {
    caller: createCallerClient(request),
    service: createServiceClient(),
  });
});
