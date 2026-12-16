# Technical implementation

`packages/domain/src/permissions/`

1. `permissions.types.ts`, add to `NavigationScreen`:
```ts
  Help = "help",
```
2. `permissions.constants.ts`, in `NAVIGATION_ITEMS` after Activity:
```ts
  { key: NavigationScreen.Help, label: "Help", group: NavigationGroup.Manage },
```
3. `permissions.ts`, in `isNavigationItemVisible` (inactive members are already excluded above the switch):
```ts
    case NavigationScreen.Help:
      return true;
```

`NAVIGATION_ITEM_META` in the admin is a `Record<NavigationKey, …>`, so the admin does not typecheck until ticket `apps/admin/tickets/114-help-page` adds the entry. Commit the two together or back to back.

## Commands
`npx eslint --fix <each file>`, `pnpm -r typecheck`.
