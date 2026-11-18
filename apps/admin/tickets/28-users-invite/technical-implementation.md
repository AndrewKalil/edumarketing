# Ticket 28 — Technical implementation

Services: `listSchoolUsers(schoolId)` (RPC), `inviteUser(input)` and `deactivateUser(memberId)` (edge functions via `fetch` with the user's JWT), `updateMember(memberId, { role, sections })` (a small RPC or two direct writes in one `rpc('update_member')` to keep role + sections atomic: add `update_member(p_member, p_role, p_sections)` as a definer function in backend ticket 30; checks `has_role(school_admin)` and the last-admin guard), `setMemberActive(memberId, isActive)` (activation direct; deactivation through the function for sign-out).

Invite form: `useFormik` + yup: email valid, role required, sections required when `section_editor` (mirrors the DB constraint). Roles as `RadioGroup` cards with one-line descriptions from `ROLE_DESCRIPTIONS`. Section grid from `SECTION_KEYS` with human labels.

Status chip and row actions come from `getUserRowActions(user, currentUser, adminCount)` (pure): hides/disables per the guards.

## Tests
- Form validation and role/section consistency
- Row actions for each status and role, including last-admin disabled reason
- Invite success states: invited, added, already-invited error, expired → resend
- Turn off signs the person out (edge function mocked) and status becomes Turned off
- Editor/section editor cannot reach this screen (route guard)
- axe; 390px
