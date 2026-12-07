import { APP_URL, AppRoute } from "~constants";
import { supabase } from "~integrations/supabase";

import { toAuthServiceError } from "../auth/auth.utils";
import { ACCOUNT_PROFILES_TABLE } from "./profile.constants";
import type { ChangeEmailInput, ChangePasswordInput, UpdateProfileNameInput } from "./profile.types";

// A person's own profile is not school content: it is written directly, never as a draft.
// The auth metadata is updated too because the sidebar user block reads it.
export const updateProfileName = async (input: UpdateProfileNameInput): Promise<void> => {
  const { userId, name } = input;
  const { error } = await supabase.from(ACCOUNT_PROFILES_TABLE).update({ full_name: name }).eq("user_id", userId);
  if (error) throw new Error(error.message);
  const { error: metadataError } = await supabase.auth.updateUser({ data: { full_name: name } });
  if (metadataError) throw toAuthServiceError(metadataError);
};

// Sensitive changes re-check the current password first, so someone at an unlocked computer cannot take over the account.
const verifyCurrentPassword = async (email: string, password: string): Promise<void> => {
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw toAuthServiceError(error);
};

// Supabase keeps the old email until the link sent to the new address is confirmed (double confirm).
export const changeEmail = async (input: ChangeEmailInput): Promise<void> => {
  const { currentEmail, currentPassword, newEmail } = input;
  await verifyCurrentPassword(currentEmail, currentPassword);
  const { error } = await supabase.auth.updateUser(
    { email: newEmail },
    { emailRedirectTo: `${APP_URL}${AppRoute.Root}` },
  );
  if (error) throw toAuthServiceError(error);
};

// Changing the password does not end other sessions on its own (secure_password_change is off), so do it here.
export const changePassword = async (input: ChangePasswordInput): Promise<void> => {
  const { email, currentPassword, newPassword } = input;
  await verifyCurrentPassword(email, currentPassword);
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw toAuthServiceError(error);
  const { error: signOutError } = await supabase.auth.signOut({ scope: "others" });
  if (signOutError) throw toAuthServiceError(signOutError);
};

export const signOutEverywhere = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut({ scope: "global" });
  if (error) throw toAuthServiceError(error);
};
