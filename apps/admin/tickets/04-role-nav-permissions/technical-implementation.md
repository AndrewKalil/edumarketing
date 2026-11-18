# Ticket 04 — Technical implementation

```tsx
export const RequireSection = (props: RequireSectionProps) => {
  const { section, children } = props;
  const { can } = usePermissions();
  return can.editSection(section) ? children : <Navigate to={AppRoute.Forbidden} replace />;
};

export const Can = (props: CanProps) => {            // <Can action={Capability.PublishDraft}> … </Can>
  const { action, section, children, fallback = null } = props;
  const { can } = usePermissions();
  return can.perform(action, section) ? children : fallback;
};
```
`usePermissions()` returns memoized `{ membership, can }` where `can.editSection`, `can.publish`, `can.manageUsers`, `can.deleteContent`, `can.seeMessages`, `can.takeOverLock`, `can.perform(action, section?)` are thin wrappers over `@edumarketing/domain`. All route entries declare their required section/capability in one table in `routes.tsx` (no scattered checks).

## Tests
- Each fixture user from the permission matrix sees the expected navigation (reuse `contracts/permissions-matrix.json`)
- Direct URL to an unassigned section → Forbidden (no flash of content)
- Editor: no Delete, no Users/Settings routes; school admin: all
- Single-section user lands on their section
- `Can` hides actions; `DisabledReason` renders a visible reason line
- Forbidden/Not found/No access pages: copy, links, axe
