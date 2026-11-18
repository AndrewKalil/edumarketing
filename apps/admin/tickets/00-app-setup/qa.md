# Ticket 00 — QA checklist

- [ ] `pnpm --filter admin dev` serves a placeholder at the dev port
- [ ] `typecheck`, `lint` (0 warnings), `test`, `build` pass
- [ ] `@edumarketing/domain` and `@edumarketing/backend/types` import cleanly
- [ ] `PageSaveProvider` is not used anywhere (`grep -rn PageSaveProvider apps/admin/src`)
- [ ] `index.html` has `noindex`
- [ ] The built bundle contains no `service_role`
- [ ] A sample page at 390px has no horizontal scroll
- [ ] Barrels exist for every module folder
