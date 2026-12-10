# Admin 105 — Shared section menu

## Parent
`tickets/73-section-menus/context.md`

## Why
Four more pages need the Academics menu. Build it once.

## End state
- `SectionMenu`, `SectionSheet`, `SectionLink` and the layout move from `pages/AcademicsPage` to `~components/SectionLayout`, taking `items`, `menuLabel` and the active section as props.
- A generic `SectionLayout` wraps `<Outlet />`, the right menu (sticky at `top-[calc(var(--topbar-height)+2rem)]`, 220px) and the phone sheet opened from the breadcrumb (`useSetTitleMenu`).
- A `useSectionItems` hook filters items by permission (`sectionKey`), like `useAcademicsSections`.
- Academics uses it with no visual change.

## Builds on
`pages/AcademicsPage/{AcademicsLayout,SectionMenu,SectionLink,SectionSheet}`, `hooks/useAcademicsSections`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
