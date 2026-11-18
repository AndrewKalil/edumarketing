# Ticket 02 — Technical implementation

## Services
```ts
export const getMyMemberships = () => resolveQuery(
  supabase.from("school_members").select("id, role, is_active, schools(id, slug, name, short_name), member_sections(section)")
    .eq("user_id", userId).eq("is_active", true));
export const getIsPlatformAdmin = () => supabase.rpc("is_platform_admin");
export const getAllSchools = () => resolveQuery(supabase.from("schools").select("id, slug, name, short_name, is_active").order("name"));   // platform admins
```
Query keys in constants; `useMembershipsQuery` is the single place that merges these into `Membership[]`.

## Provider
```tsx
const { data: school, isLoading } = useCurrentSchoolQuery(selectedSchoolId);
<TenantProvider tenant={school ? toTenantConfig(school, brandTokens) : null} isLoading={isLoading}>…</TenantProvider>
```
`brandTokens` come from `toAntdTheme(school.themeTokens)` (ticket 05). The selected school id lives in the URL (`/s/:schoolSlug/...`) so links are shareable; the root path redirects to the remembered or only school.

## Route shape
`/` → resolve → `/s/sunland/dashboard`; `/s/:schoolSlug/*` renders the shell. A slug the user cannot access → Forbidden (ticket 04). Platform screens live at `/platform/*` (outside any school).

## Tests
- One membership → straight to the dashboard; two → picker; remembered school preselected
- Platform admin sees all schools incl. inactive ones marked
- Slug without access → Forbidden
- Membership change between navigations (mocked) → nav updates; failed write → catalogued toast, queue kept
- `localStorage` unavailable → still works (try/catch)
