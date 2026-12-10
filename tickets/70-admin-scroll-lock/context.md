# 70 — Admin scroll lock

## Summary
In the admin, page scroll sometimes stops after closing a dialog (for example the teacher dialog) and only a reload fixes it. Make scroll always come back.

## Why
antd's Modal and Drawer lock page scroll with inline styles on `<body>`. Its unlock step (`@rc-component/util` 1.14.1, `Dom/scrollLocker.js`) tests the body class with a global (`/g`) regex. A global regex keeps state between `.test()` calls, so every other call fails and the restore is skipped, leaving `overflow: hidden` on `<body>`. Found by reading the library after a stuck tab showed `body` with `overflow: auto hidden;` and no overlay in the DOM.

## Scope
In: the root fix (library patch), a safety net in the admin shells, and two overlay flows that unmount two overlays at once. Out: replacing antd dialogs; tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| partial | Admin | pnpm patch for the regex, `useScrollLockGuard`, `useCloseAtDesktopWidth`, deferred delete confirms. Built, lint and typecheck clean; browser QA unticked | `apps/admin/tickets/100-scroll-lock-fix` |
