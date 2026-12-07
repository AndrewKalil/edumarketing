import { createCallerClient, createServiceClient } from "../_shared/auth.ts";
import { ENV_APP_URL } from "../_shared/constants.ts";
import { preflightResponse } from "../_shared/cors.ts";
import { sendEmail } from "../_shared/email.ts";
import { handleInviteUser } from "./handler.ts";

Deno.serve((request: Request) => {
  if (request.method === "OPTIONS") return preflightResponse(request);
  return handleInviteUser(request, {
    caller: createCallerClient(request),
    service: createServiceClient(),
    sendEmail,
    now: () => new Date(),
    appUrl: Deno.env.get(ENV_APP_URL) ?? "",
  });
});
