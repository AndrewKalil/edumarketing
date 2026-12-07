# Ticket 23 — Technical implementation

## Folder shape
```
supabase/functions/
  _shared/
    cors.ts            # allowed origins from env (ALLOWED_ORIGINS), preflight helper
    auth.ts            # createCallerClient(req) and createServiceClient(); assertSignedIn()
    errors.ts          # HttpError(status, code, message); toResponse(error)
    schema.ts          # yup helpers (email, uuid, sections) + validate(schema, body)
    email.ts           # sendEmail({to, subject, html, replyTo?}) over Resend's HTTP API
  invite-user/
    index.ts           # Deno.serve(handler) wiring only
    handler.ts         # pure-ish function (req, deps) => Response; deps injected for tests
    schema.ts          # request schema
```
Use `npm:yup` (matches the project's validator). Dependencies are injected (`deps = { caller, service, sendEmail, now }`) so tests run without network.

## `invite-user` request
```ts
// POST { schoolId, email, fullName?, role: 'school_admin'|'editor'|'section_editor', sections: SectionKey[], resend?: boolean }
```
Handler steps:
1. `caller = createCallerClient(req)`; `user = await caller.auth.getUser()` else 401
2. `const { data } = await caller.rpc('can_publish', { p_school: schoolId })`; false → 403
3. Validate body (role/sections consistency mirrors the DB constraint)
4. Lowercase email. Look up an existing auth user through a service-only RPC `find_user_by_email(p_email)` (security definer, `revoke … from public, anon, authenticated`)
5. **Existing user:** insert `school_members` + `member_sections` in one RPC `add_member(school, user, role, sections)`; insert invitation with `accepted_at = now()`; send "You've been added" email; 200
6. **New user:** insert invitation (unique pending index rejects duplicates → 409 `ALREADY_INVITED`); `service.auth.admin.inviteUserByEmail(email, { data: { full_name }, redirectTo: `${APP_URL}/accept` })`; create membership via `add_member` using the returned user id; 200
7. **Resend:** requires a pending, unaccepted invitation; call `inviteUserByEmail` again (or `generateLink` + own email), set `expires_at = now() + interval '24 hours'` (the constant `INVITE_VALID_HOURS`)

Response: `{ ok: true, status: 'invited' | 'added' | 'resent' }`; errors `{ ok: false, code, message }`. Messages use the design-system copy where it exists.

## `deactivate-user` request
`POST { memberId }`
1. Guard `can_publish(member.school_id)`; load member
2. Update `school_members.is_active = false` through the caller's client (RLS and the last-admin trigger apply)
3. If the user has no other active membership: service RPC `end_user_sessions(p_user)` (deletes `auth.sessions`, which cascades to refresh tokens). `auth.admin.signOut` needs the user's own JWT, which the function does not have
4. 200 `{ ok: true }`. Reactivation is a plain `update` by the admin app (no function needed).

## `20260101006200_invitation_accept.sql`
```sql
create function mark_invitation_accepted() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.email_confirmed_at is null and new.email_confirmed_at is not null then
    update invitations set accepted_at = now()
     where email = lower(new.email) and accepted_at is null;
  end if;
  return new;
end $$;
create trigger on_auth_user_confirmed after update on auth.users
  for each row execute function mark_invitation_accepted();

create function find_user_by_email(p_email text) returns uuid
language sql stable security definer set search_path = public, auth as $$
  select id from auth.users where lower(email) = lower(p_email) $$;
revoke all on function find_user_by_email(text) from public, anon, authenticated;

create function add_member(p_school uuid, p_user uuid, p_role member_role, p_sections section_key[])
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  insert into school_members (school_id, user_id, role) values (p_school, p_user, p_role)
  on conflict (school_id, user_id) do update set role = excluded.role, is_active = true
  returning id into v_id;
  delete from member_sections where member_id = v_id;
  insert into member_sections (member_id, section) select v_id, unnest(p_sections);
  return v_id;
end $$;
revoke all on function add_member(uuid, uuid, member_role, section_key[]) from public, anon, authenticated;

create function end_user_sessions(p_user uuid) returns void
language sql security definer set search_path = public, auth as $$
  delete from auth.sessions where user_id = p_user $$;
revoke all on function end_user_sessions(uuid) from public, anon, authenticated;
```
`add_member` is callable only by the service role (the function), never by browsers, so a section editor cannot make themselves an admin.

## Config
`config.toml`: set `otp_expiry = 86400` (was 3600) so the link lifetime matches `invitations.expires_at`. Constants: `INVITE_VALID_HOURS = 24` in `_shared/constants.ts`; the DB default stays `interval '24 hours'`.

## Tests (PAUSED, CLAUDE.md)
No test files in this ticket. The list below is the future backlog:
- **Deno (`handler.test.ts`)**: non-admin caller → 403; invalid role/sections combination → 422; existing-user path adds membership and sends the "added" email; new-user path calls `inviteUserByEmail` once; duplicate pending invite → 409; resend resets expiry; no response body contains a token or link
- **pgTAP (`invitation_accept.test.sql`)**: confirming an auth user's email marks the matching invitation accepted; `add_member` and `find_user_by_email` are not executable by `authenticated`; `add_member` for a `section_editor` with no sections fails the deferred constraint
