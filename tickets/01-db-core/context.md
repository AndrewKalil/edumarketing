# Ticket 01 — Database core

## Why this ticket exists
Every content table depends on three things: the enums, the tenancy/access tables, and the permission helper functions plus content conventions (audit triggers, policy applier). Getting these right once means every later table is a one-line application of a tested pattern. The pgTAP harness is built here so each later ticket can ship tests from its first migration.

## Goals
- Enums for all fixed vocabularies
- `schools`, `school_domains`, `profiles`, `platform_admins`, `school_members`, `member_sections`, `invitations`
- `is_platform_admin()`, `is_member()`, `has_role()`, `can_edit()` (security definer, pinned `search_path`)
- Content conventions: standard-columns trigger, `activity_log` table + activity trigger, `apply_content_policies()` (live content tables get a read policy only; writes come from the draft engine's publish function)
- pgTAP harness with fixture users for every role in two schools

## Scope
In: migrations `0001`–`0004`, pgTAP harness, fixtures. Out: content tables (ticket 02), drafts (ticket 03).

## What this builds on
Ticket 00 (`supabase init`).

## Children
- `backend/tickets/01-enums`
- `backend/tickets/02-tenancy-access`
- `backend/tickets/03-access-helpers`
- `backend/tickets/04-content-conventions`
- `backend/tickets/22-pgtap-harness` (build this early; later tickets depend on it)

## References
- `docs/schema.md` §2.2 (rules), §2.3 (tenancy and access, permission flow)
- `sunland-website-project/supabase/schema.sql` lines 8–91 and 441–511 (original enums, tenancy, helpers, triggers)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9 (roles and permissions)
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.3, §5.4
