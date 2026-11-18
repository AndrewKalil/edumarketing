# Ticket 03 — Technical implementation

```tsx
export const AppShell = (props: AppShellProps) => {
  const { children } = props;
  const { items } = useNavigation();              // domain getNavigation(membership) + badges
  return (
    <div className={styles.shell}>
      <Sidebar items={items} className={styles.sidebar} />
      <div className={styles.main}>
        <TopBar />
        <main id="main" className={styles.content}>{children}</main>
      </div>
      <MobileDrawer items={items} />               // ≤ 960px: drawer replaces sidebar
    </div>
  );
};
```
`SCSS` for the sidebar: `display: grid; grid-template-rows: auto 1fr auto; height: 100dvh;` with the nav `overflow-y: auto; overscroll-behavior: contain;`. Edge shadows via two pseudo-elements toggled by a scroll listener hook (`useScrollShadows`, `.hooks.ts`), never by hard-coded colours (shadow uses `--color-primary-deep-rgb`).

`SaveStatus` reads the autosave store (ticket 08): states `idle | saving | saved | offline | error`. After "Saved" it fades to a muted "All changes saved" after 3 seconds. `ReviewChangesButton` shows the pending count from `useDraftStatus()` (`DraftProvider`); hidden when 0.

`usePageTitle` from shared-components sets the document title to `"<page> | <school short name> admin"`.

## Page pattern wrappers
`ListPage` (header with title, count, primary action → filter bar → list/table → pagination), `EditPage` (title, status badge, visibility sentence, cards), `BoardPage`, `SettingsPage`: layout-only components so screens share spacing and responsive behaviour.

## Tests
Region scrolling (nav scrolls, sidebar does not; verified via computed styles); active item scrolled into view; footer pinned; drawer opens/closes with focus trap and returns focus; breadcrumb from route handles; `SaveStatus` state transitions; badges; axe; 390px: no horizontal scroll.
