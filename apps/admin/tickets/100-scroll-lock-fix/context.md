# Admin 100 — Scroll lock fix

## Parent
`tickets/70-admin-scroll-lock/context.md`

## Why
Page scroll stops after some dialogs close. See the parent for the cause.

## End state
Scroll works right after every dialog or drawer closes, with no pause and no reload.
- The library bug is patched at the source (`pnpm patch`), so antd's unlock always restores `<body>`.
- A guard in both shells clears a leftover body lock once no overlay is showing, as a backstop.
- The mobile menu drawer closes when the window widens past the sidebar breakpoint.
- Deleting a document from its dialog (or removing an upload) closes the confirm first, then removes the row, so two overlays never unmount in the same tick.

## Builds on
`apps/admin/src/components/AppShell/`, `PlatformShell/`, `DocumentSetupDialog/`, `DocumentActionButtons/`.
