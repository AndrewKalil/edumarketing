# Technical implementation

- `patches/@rc-component__util@1.14.1.patch` (registered under `pnpm.patchedDependencies` in the root `package.json`): remove the `g` flag from `scrollingEffectClassNameReg` in `lib/Dom/scrollLocker.js` and `es/Dom/scrollLocker.js`. Created with `pnpm patch @rc-component/util@1.14.1` then `pnpm patch-commit`. Revisit when the version changes or antd fixes it upstream.
- `hooks/useScrollLockGuard/`: a `MutationObserver` on `<body>` (attributes `style`/`class` and `childList`). 600 ms after a change, if no `.ant-modal-wrap` (not `display: none`) or `.ant-drawer-open` exists, remove `overflow`, `overflow-x`, `overflow-y`, `width`, `padding-right`, `touch-action` from `body.style`. Constants in `useScrollLockGuard.constants.ts`.
- `hooks/useCloseAtDesktopWidth/`: `matchMedia("(min-width: 961px)")` change listener that calls the drawer's close handler. Same 960px as the shell SCSS.
- `AppShell.hooks.ts` and `PlatformShell.hooks.ts`: call both hooks.
- `DocumentActionButtons.hooks.ts` (delete) and `DocumentSetupDialog.hooks.ts` (remove upload): move the row removal and `onDeleted` from `Modal.confirm` `onOk` to `afterClose`.

```
npx eslint --fix <each file>
pnpm --filter admin typecheck
```
