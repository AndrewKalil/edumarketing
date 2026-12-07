import { ENV_ALLOWED_ORIGINS, HTTP_NO_CONTENT } from "./constants.ts";

const ALLOWED_HEADERS = "authorization, x-client-info, apikey, content-type";

export const corsHeaders = (request?: Request): Record<string, string> => {
  const allowed = (Deno.env.get(ENV_ALLOWED_ORIGINS) ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  const origin = request?.headers.get("Origin") ?? "";
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers": ALLOWED_HEADERS,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    Vary: "Origin",
  };
  if (allowed.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
};

export const preflightResponse = (request: Request): Response =>
  new Response(null, {
    status: HTTP_NO_CONTENT,
    headers: corsHeaders(request),
  });
