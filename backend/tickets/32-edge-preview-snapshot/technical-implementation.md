# Ticket 32 — Technical implementation

## Request / response
```ts
// POST /preview-snapshot   (verify_jwt = true; Authorization: Bearer <the admin user's access token>)
interface PreviewSnapshotRequest {
  schoolSlug: string;
  draftId?: string;            // omitted = the school's current published state as a member sees it
  path: string;                // public path being previewed, e.g. "/calendar"
  sinceSeq?: number;           // from the previous response
  sinceVersion?: number;
}
// 200 { ok: true, unchanged: true }
// 200 { ok: true, unchanged: false, snapshot: PublicSnapshot, seq: number, siteVersion: number }
// 401 not signed in · 403 caller may not see this draft · 404 unknown school/draft · 422 bad path
```

## Handler
```ts
const handler = async (request: Request, deps: PreviewDeps): Promise<Response> => {
  if (request.method === "OPTIONS") return preflight(request);
  const input = await validate(previewSchema, await parseJson(request));
  const caller = deps.callerClient(request);                         // user JWT, RLS applies
  await assertSignedIn(caller);
  const school = await deps.getSchoolBySlug(caller, input.schoolSlug);            // member read; 404 if none
  const draft = input.draftId ? await deps.getDraft(caller, input.draftId) : null; // RLS: owner or school admin; else 403
  if (draft && draft.schoolId !== school.id) throw forbidden();
  const [seq, siteVersion] = await deps.getVersions(caller, school.id, draft?.id);
  if (input.sinceSeq === seq && input.sinceVersion === siteVersion) return json({ ok: true, unchanged: true });
  const tables = await deps.readTables(caller, school.id, getPreviewTables(input.path));   // PREVIEW_TABLES_BY_PAGE; 422 for unknown path
  const changes = draft ? await deps.readPendingChanges(caller, draft.id) : [];
  const snapshot = buildPublicSnapshot({ tables, changes, context: { now: deps.now(), timezone: school.timezone } });
  return json({ ok: true, unchanged: false, snapshot, seq, siteVersion });
};
```
`getPreviewTables(path)` maps `"/calendar"` → table list and throws for unknown paths (no arbitrary table access). `readTables` selects `*` filtered by `school_id` (never accepts table names from the client). Responses carry `Cache-Control: no-store`.

## Config
```toml
[functions.preview-snapshot]
verify_jwt = true
import_map = "./functions/import_map.json"
```
Secrets: `ALLOWED_ORIGINS` (must include the public site's origin(s), since the web preview calls this function from the browser).

## Tests (Deno, dependencies faked + one integration test against the local stack)
- Unauthenticated → 401; non-member → 404 for the school
- Draft of another editor requested by an editor → 403; by a school admin → allowed; owner → allowed
- Draft from another school → 403 even for a platform admin who passes the wrong slug
- Unknown `path` → 422; client cannot request an arbitrary table
- `sinceSeq`/`sinceVersion` unchanged → `{ unchanged: true }` and no table reads (spy)
- A draft change appears in the snapshot; the same call without `draftId` does not show it
- Snapshot of the seed with no draft equals the `public_api` capture for that page (reuses the domain contract fixtures)
- Archived/hidden/expired/unconsented rows excluded after overlay (visibility rules applied)
- CORS allows only configured origins
- Integration: sign in as `admin@dev.local` with the local stack, create a draft change through `record_change`, call the function, see the change
