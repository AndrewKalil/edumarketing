# Technical implementation

1. `services/announcements/announcements.types.ts`: add `subtitle: string | null` and `isWelcome: boolean` (mapper reads them from the view; `pnpm db:types` first).
2. `HomePage.utils.ts` `getHomeView`: `welcome = getWelcomeAnnouncement(announcements)`; `heroAnnouncements = getHeroAnnouncements(announcements, HERO_ANNOUNCEMENT_LIMIT)` (both from `@edumarketing/domain`). Remove `principal` if unused elsewhere (grep first).
3. `HomePage.hooks.ts`: `HomeSectionId.Welcome` isShown `view.welcome !== null`.
4. `HomePage.tsx`: `{welcome && <WelcomeSection band={bands[HomeSectionId.Welcome]} announcement={welcome} />}`.
5. `WelcomeSection`: props `{ announcement, band }`.
   - `Photo` caption = `imageAlt` as plain text (no `<b>`); no caption when alt is empty.
   - `h2` = title, `p.lede` = subtitle, `<Markdown className={styles.body} text={bodyMd} />`; each omitted when null.
   - delete the hard-coded `Link` paragraph; the link now lives in the markdown.
   - update `WelcomeSection.types.ts`; keep the `.module.scss`; drop `.link` if unused.
6. Link style lives in `WelcomeSection.module.scss` (`.body a`: semibold, primary colour, accent underline). `Markdown` is unchanged.
7. Remove `WELCOME_COPY` from `~constants/copy/home` and its imports.
8. `PostCard`: render `subtitle` under the title (`styles.subtitle`, muted, larger than body).
9. `npx eslint --fix` on touched files, `pnpm --filter sunland typecheck`, `pnpm --filter sunland build` (pre-rendered; confirm home HTML contains the welcome text).
