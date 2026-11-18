# Ticket 04 — Technical implementation

## Page composition
```tsx
export const HomePage = () => {
  const { content, isLoading } = useHomeContent();
  const sections = getVisibleHomeSections(content);   // HomePage.utils.ts: decides which sections render, in order
  return (
    <PageLayout>
      <NoticeStrip announcement={content.pinnedAnnouncement} />
      <Hero school={content.school} section={content.hero} />
      {sections.map(...)}   // or explicit conditionals via getVisibleHomeSections flags; backgrounds from alternateBackgrounds()
    </PageLayout>
  );
};
```
No logic in JSX: compute flags before `return`. `alternateBackgrounds(sections)` is a shared util (`~utils`) taking an ordered list of `{ key, preferredBackground }` and returning actual backgrounds so no two adjacent bands match.

## Section data helpers (`HomePage.utils.ts`)
`getQuickLinks(section)`, `getMosaicPhotos(section)` (max 5, requires image), `getLeadershipPeople(people)` (principal/vice principal order from `sortPeople`), `getComingUp(events, context)` (3 upcoming via domain rules).

## States to implement and test
| State | Result |
|---|---|
| No hero photo | gradient fallback hero |
| No upcoming events | "Coming up" section hidden (not an empty note) |
| No pinned notice | no strip |
| `home.mosaic` has < 3 photos | section hidden |
| Missing intro buttons | buttons omitted |
| Placeholder text `[like this]` | shown verbatim in muted style (design system §3.2) |

## Tests
Render with seed-shaped fixtures; table-driven missing-section cases; adjacent band alternation; events list recalculated when `now` is advanced; axe; link targets resolve to existing routes.
