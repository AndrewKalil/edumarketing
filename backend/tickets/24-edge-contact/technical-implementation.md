# Ticket 24 — Technical implementation

## Request / response
```ts
// POST /contact   (no auth header required; verify_jwt = false for this function in config.toml)
interface ContactRequest {
  schoolSlug: string; name: string; email: string; phone?: string;
  topic: string; message: string; contactHpField?: string;   // honeypot
}
// 200 { ok: true }
// 422 { ok: false, errors: { name?: string; email?: string; topic?: string; message?: string } }
// 429 { ok: false, code: 'RATE_LIMITED' }
// 500 { ok: false, code: 'STORE_FAILED' }
```
Field error copy comes from the design system (§13.1); they are constants in `schema.ts`.

## Handler steps
```ts
const handler = async (request: Request, deps: ContactDeps): Promise<Response> => {
  if (request.method === 'OPTIONS') return preflight(request);
  const body = await parseJson(request);
  if (body.contactHpField) return json({ ok: true });                       // honeypot
  const input = await validate(contactSchema, body);                 // 422 on failure
  const school = await deps.getSchool(input.schoolSlug);             // 404 if unknown/inactive
  if (!school.contactTopics.includes(input.topic)) throw invalid('topic');
  const ipHash = await hashIp(clientIp(request), deps.salt);
  if (await deps.recentCount(school.id, ipHash) >= RATE_LIMIT_PER_HOUR) return json({ ok: false, code: 'RATE_LIMITED' }, 429);
  const message = await deps.storeMessage({ ...input, schoolId: school.id, ipHash });  // throws → 500
  try {
    await deps.sendEmail({ to: school.email ?? deps.fallbackTo, replyTo: input.email,
                           subject: `Website message: ${input.topic}`, html: renderMessageEmail(input) });
    await deps.markEmailed(message.id);
  } catch (error) { deps.log('contact email failed', error); }       // stored; the retry job will resend
  return json({ ok: true });
};
```
Stored column is `body` (the request field stays `message`). Field errors: shared `validate` returns one string, so `schema.ts` exports `parseContact` that validates with `abortEarly: false` and returns a per-field map. Client IP: `cf-connecting-ip`, then first `x-forwarded-for`, then `unknown`. Email goes through `_shared/email.ts` (`EMAIL_FROM`, `BREVO_API_KEY`). Constants in `constants.ts`: `RATE_LIMIT_PER_HOUR = 5`, `MESSAGE_MAX_LENGTH = 5000`. The email HTML escapes every field (no raw user HTML) and shows the school name, topic, sender, phone and message.

## `20260101006500_contact_support.sql`
```sql
create function contact_recent_count(p_school uuid, p_ip_hash text) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from messages
  where school_id = p_school and ip_hash = p_ip_hash and created_at > now() - interval '1 hour' $$;

create function unsent_messages(p_limit int default 50)
returns setof messages language sql stable security definer set search_path = public as $$
  select * from messages where not was_emailed and created_at > now() - interval '3 days'
  order by created_at limit p_limit $$;
revoke all on function contact_recent_count(uuid, text), unsent_messages(int) from public, anon, authenticated;
```
Both are callable only with the service role (the function and the retry job).

## Config
```toml
[functions.contact]
verify_jwt = false
```
Secrets: `BREVO_API_KEY`, `EMAIL_FROM` (shared), `CONTACT_TO` (fallback), `CONTACT_IP_SALT`, `ALLOWED_ORIGINS`. The retry job that resends `unsent_messages()` is built in ticket 28; this ticket ships only the RPC.

## Tests (paused: no `handler.test.ts` for now; list kept for when tests resume)
- Honeypot filled → 200, `storeMessage` never called
- Missing/invalid email, empty message, message over 5000 chars, topic not in the school's list → 422 with per-field copy
- 5 recent messages from the same hash → 429; 4 → allowed
- Email failure → still 200, message stored with `was_emailed = false`
- Store failure → 500 and no email attempted
- Email HTML escapes `<script>` in the message and name
- `reply-to` equals the sender; recipient is the school's email, or the fallback when unset
- CORS: allowed origin echoed; disallowed origin gets no `Access-Control-Allow-Origin`
- IP hash differs with a different salt and never equals the raw IP
