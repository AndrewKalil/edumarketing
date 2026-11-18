# Ticket 03 — App shell and sidebar

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
The frame of every admin screen: a pinned crest header, a scrolling menu, a pinned footer with "View website" and the user menu; a top bar with breadcrumb and the **autosave status**; a mobile drawer. The design is precise about scrolling, so this ticket is mostly getting §7.1 exactly right.

## What you will have at the end
`AppShell`, `Sidebar` (`SidebarHeader`, `SidebarNav`, `SidebarFooter`), `TopBar` (breadcrumb, status indicator, "Review changes (N)" button), `MobileDrawer`, `UserMenu`, page-pattern wrappers (`ListPage`, `EditPage`, `BoardPage`, `SettingsPage`).

## What this builds on
Tickets 00–02; `packages/domain` permissions (nav data).

## Key concepts
**Three stacked regions** (design §7.1): header pinned, navigation the only scrolling part (`overflow-y: auto`, `overscroll-behavior: contain`, soft shadows at the edges when scrolled), footer pinned; the sidebar never scrolls itself; the active item is scrolled into view on load.

**Differences from the PDFs caused by autosave.** The sticky action bar (§8.10) becomes a slim **status bar**: "Saved" / "Saving…" / "Offline: changes will sync" / "Couldn't save. Retry", plus **Review changes (N)** (N = pending changes in my draft). There is no Save or "Save draft" button anywhere.

**Width.** Sidebar 248px per the design; the shared `SIDEBAR_WIDTH_EXPANDED` (260) is not used.

**Badges** on nav items: unread messages (accent pill), submitted drafts awaiting approval (admins).

## Affected files
`src/components/{AppShell,Sidebar,SidebarHeader,SidebarNav,SidebarFooter,TopBar,MobileDrawer,UserMenu,SaveStatus,ReviewChangesButton}/*`, `src/components/pagePatterns/*`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §7.1–7.3, §8.10 (superseded in part), §14 (accessibility)
- `sunland-design-pdfs/03_admin/02_dashboard-platform-admin.pdf` (shell), `24_phone-gallery.pdf`, `23_system-states.pdf`
- `sunland-website-project/design-reference/admin/dashboard-school-admin.html`, `mobile.html`
