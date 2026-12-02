# Ticket 67 — Technical implementation

All paths under `apps/admin/src/pages/AboutPage/`.

## Constants (`AboutPage.constants.ts`)

```ts
export enum AboutTab {
  Reasons = "reasons",
  History = "history",
  Principles = "principles",
}

export const ABOUT_TAB_PARAM = "tab";
```

Add to `ABOUT_PAGE_COPY`: `tabReasons: "Why us?"`, `tabHistory: "History"`, `tabPrinciples: "Principles"`.

## Utils (`AboutPage.utils.ts`)

`parseAboutTab(value: string | null): AboutTab` returns the matching enum value, else `AboutTab.Reasons`.

## Hooks

- `hooks/useAboutTab.ts`: reads and writes `?tab=` with `useSearchParams` (`replace: true`). Returns `{ activeTab, onTabChangeHandler }`.
- `hooks/useAboutPage.ts`: also return `unconfirmedByTab: Record<AboutTab, number>`; `unconfirmedCount` becomes its sum.

## `AboutTabLabel/`

`AboutTabLabel.tsx`, `AboutTabLabel.types.ts`, `index.ts`. Props `{ label: string; unconfirmedCount: number }`. Renders the label and, when the count is above zero, an amber antd `Tag` with the number and an accessible name from `ABOUT_PAGE_COPY.unconfirmedCount`.

## Page (`AboutPage.tsx`)

```
BoardPage
  flex flex-col gap-5
    AboutInfoStrip
    antd Tabs (activeKey, onChange, items)
      reasons    -> Reasons RepeaterCard
      history    -> History RepeaterCard
      principles -> Principles RepeaterCard (footer note)
```

`items` is written inline on `Tabs` (lint forbids JSX in variables). Card titles and descriptions are unchanged.

## Sticky tab bar (`AboutPage.module.scss`)

The `.ant-tabs-nav` of the page tabs is `sticky`, `top: var(--topbar-height)`, `z-index: 10`, background `var(--color-tint-2)`.

## Rules

No hex literals. `pnpm --filter admin typecheck`; `npx eslint --fix` on touched files, zero warnings.

## Commit

`feat - split about page into tabs (67-about-tabs)`
