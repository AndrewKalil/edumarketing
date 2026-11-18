# Ticket 01 — Technical implementation

## Service (`~services/auth/auth.ts`)
```ts
export const signInWithPassword = async (credentials: Credentials): Promise<void> => {
  const { error } = await supabase.auth.signInWithPassword(credentials);
  if (error) throw new AuthError(mapAuthErrorCode(error));           // typed codes: InvalidCredentials | EmailNotConfirmed | RateLimited | Unknown
};
export const sendMagicLink = (email: string) => supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: `${APP_URL}/` } });
export const requestPasswordReset = (email: string) => supabase.auth.resetPasswordForEmail(email, { redirectTo: `${APP_URL}/reset-password` });
export const setPassword = (password: string) => supabase.auth.updateUser({ password });
```
Throw-on-error services (global rule); the login form maps `AuthError` codes to copy constants.

## AuthProvider
Subscribes to `supabase.auth.onAuthStateChange`; exposes `{ session, user, isLoading }`; memoized value. `RequireAuth` redirects unauthenticated users to `/login?next=<path>`.

## Pages
Forms use `useFormik` + yup (named imports) + shared-components `Input`; `FormControlLabel` for labels. Password rules (min 12 characters) match the Supabase password policy configured in `config.toml`. Magic-link and reset requests always show the same neutral confirmation ("If that email has an account, we've sent a link.").

## Tests
- Wrong password → catalogued error, focus returns to the field
- Magic link for unknown email → same neutral message as for a known one
- `/accept` with a valid session sets the password and routes to the school picker; with an expired link shows the expired state with the resend hint
- Deactivated simulation (refresh token revoked) → message and redirect
- Re-login modal preserves `next`
- axe on each page
