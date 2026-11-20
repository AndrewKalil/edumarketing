# 34 — Admin edit-page UX pass

## Summary

Five usability improvements to admin edit pages and dashboard, identified from a Phase-1 review. Phase 1 established the sidebar, table, and card visual standards; this ticket extends those standards to the edit-page interaction model, the topbar chrome, and the dashboard.

## Goals

1. Lock state is always visible in the sticky topbar — not buried in scrolling content.
2. Editing is deliberate — a pencil button starts a session; fields are readonly by default.
3. The page title appears once (in the breadcrumb), not again in the body.
4. Primary actions (New event, New announcement) live in the topbar and are always reachable.
5. Topbar buttons swap icon/state rather than changing text alone.
6. Edit-page fields use the settings-row layout (label left, value right, hairline dividers).
7. Dashboard is clearer and more scannable.

## Scope

Admin only. No web-app changes. No backend changes. No new migrations.

## Children

- `apps/admin/tickets/11-topbar-actions/` — Topbar actions slot + title badge + de-duplicate header
- `apps/admin/tickets/12-lock-indicator/` — Lock indicator in topbar + start-editing gate
- `apps/admin/tickets/13-field-row-layout/` — Settings-row field layout
- `apps/admin/tickets/14-dashboard-pass/` — Dashboard friendliness pass
- `apps/admin/tickets/34-list-sticky-and-icon-actions/` — Sticky list headers + topbar icon actions + plus button
- `apps/admin/tickets/39-lunch-item-drawer/` — Lunch page: full-width board, item drawer with explicit Save, borderless item cards, orange next-week banner

## References

- Design decisions: `~/.claude/plans/just-to-make-sure-soft-leaf.md`
- Visual standards: `apps/admin/CLAUDE.md` → "Admin visual design standards"
