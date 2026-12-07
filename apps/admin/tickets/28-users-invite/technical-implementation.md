# Ticket 28 — Technical implementation

Services (`src/services/users/`): `listSchoolUsers(schoolId)` (RPC `list_school_users`), `inviteUser(input)` and `deactivateUser(memberId)` (edge functions through `callEdgeFunction`, a `fetch` with the user's JWT; errors surface as `EdgeFunctionError` with the server's `code` and `message`), `updateMember({ memberId, role, sections })` (RPC `update_member`, already shipped by backend ticket 30, atomic and last-admin guarded), `reactivateMember(memberId)` (plain `school_members` update; turning off always goes through `deactivateUser` so sessions end). `backend/types/database.types.ts` was regenerated with `pnpm db:types` because it predated tickets 23 and 30.

Invite form: `useFormik` + yup: email valid, role required, sections required when `section_editor` (mirrors the DB constraint). Roles as `RadioGroup` cards with one-line descriptions from `ROLE_DESCRIPTIONS`. Section grid from `SECTION_KEYS` with human labels.

Status chip and row actions come from `getUserRowActions({ user, currentUserId, activeAdminCount })` (pure, in `UsersPage.utils.ts`): disables Turn off / role change per the guards, plus one extra rule: you cannot turn off your own account ("You can't turn off your own account."). Invitation-only rows (no member) only offer Resend.

The Edit panel (`UserPanel`, a drawer) has no Save button, per the project rule: role and sections write through `update_member` as soon as the combination is valid. A section editor with no sections is held back with the "Choose at least one section" hint. Turn off asks for confirmation (Popconfirm).

## Tests
Paused (CLAUDE.md). The list below is for when tests resume.
- Form validation and role/section consistency
- Row actions for each status and role, including last-admin disabled reason
- Invite success states: invited, added, already-invited error, expired → resend
- Turn off signs the person out (edge function mocked) and status becomes Turned off
- Editor/section editor cannot reach this screen (route guard)
- axe; 390px
