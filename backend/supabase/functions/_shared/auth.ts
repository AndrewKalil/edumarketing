import { createClient } from "npm:@supabase/supabase-js@2";

import {
  BEARER_PREFIX,
  ENV_SUPABASE_ANON_KEY,
  ENV_SUPABASE_SERVICE_ROLE_KEY,
  ENV_SUPABASE_URL,
  ErrorCode,
  HTTP_FORBIDDEN,
  HTTP_UNAUTHORIZED,
} from "./constants.ts";
import type { DatabaseClient, SignedInUser } from "./auth.types.ts";
import { HttpError } from "./errors.ts";

const requireEnv = (name: string): string => {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
};

// Acts as the caller: RLS and can_publish() apply.
export const createCallerClient = (request: Request): DatabaseClient =>
  createClient(requireEnv(ENV_SUPABASE_URL), requireEnv(ENV_SUPABASE_ANON_KEY), {
    global: {
      headers: { Authorization: request.headers.get("Authorization") ?? "" },
    },
    auth: { persistSession: false },
  });

// Service role: bypasses RLS. Never hand this client to anything that echoes input.
export const createServiceClient = (): DatabaseClient =>
  createClient(
    requireEnv(ENV_SUPABASE_URL),
    requireEnv(ENV_SUPABASE_SERVICE_ROLE_KEY),
    { auth: { persistSession: false } },
  );

export const assertSignedIn = async (
  caller: DatabaseClient,
): Promise<SignedInUser> => {
  const { data, error } = await caller.auth.getUser();
  if (error || !data.user) {
    throw new HttpError(HTTP_UNAUTHORIZED, ErrorCode.Unauthorized, "Sign in first");
  }
  return { id: data.user.id, email: data.user.email };
};

// Callers that are the platform itself (cron), not a person. The token must be the service role key.
export const isServiceRole = (request: Request): boolean => {
  const header = request.headers.get("Authorization") ?? "";
  const token = header.startsWith(BEARER_PREFIX)
    ? header.slice(BEARER_PREFIX.length)
    : "";
  const expected = Deno.env.get(ENV_SUPABASE_SERVICE_ROLE_KEY) ?? "";
  return Boolean(token) && Boolean(expected) && token === expected;
};

export const assertServiceRole = (request: Request): void => {
  if (!isServiceRole(request)) {
    throw new HttpError(HTTP_FORBIDDEN, ErrorCode.Forbidden, "Not allowed");
  }
};
