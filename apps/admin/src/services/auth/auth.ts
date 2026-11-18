import type { Session } from "@supabase/supabase-js";

import { APP_URL, AppRoute } from "~constants";
import { supabase } from "~integrations/supabase";

import { isUnknownAccountError, toAuthServiceError } from "./auth.utils";
import type { Credentials, SetPasswordOptions } from "./auth.types";

export const signInWithPassword = async (
  credentials: Credentials,
): Promise<void> => {
  const { error } = await supabase.auth.signInWithPassword(credentials);
  if (error) throw toAuthServiceError(error);
};

export const sendMagicLink = async (email: string): Promise<void> => {
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: false, emailRedirectTo: `${APP_URL}${AppRoute.Dashboard}` },
  });
  if (error && !isUnknownAccountError(error)) throw toAuthServiceError(error);
};

export const requestPasswordReset = async (email: string): Promise<void> => {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${APP_URL}${AppRoute.ResetPassword}`,
  });
  if (error && !isUnknownAccountError(error)) throw toAuthServiceError(error);
};

export const setPassword = async (options: SetPasswordOptions): Promise<void> => {
  const { password, fullName } = options;
  const { error } = await supabase.auth.updateUser({
    password,
    ...(fullName ? { data: { full_name: fullName } } : {}),
  });
  if (error) throw toAuthServiceError(error);
};

export const signOut = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut();
  if (error) throw toAuthServiceError(error);
};

export const getSession = async (): Promise<Session | null> => {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw toAuthServiceError(error);
  return data.session;
};
