# Ticket 12 — Technical implementation

## Pages
`AnnouncementsPage`: query `announcements` (view already filters visibility), sort with `sortAnnouncements`; cards show date (`formatLongDate`), title, excerpt (first 160 plain-text characters via `getPlainTextExcerpt` util), image. `AnnouncementDetailPage`: `useAnnouncement(slug)`; states `loading` (skeleton), `error` (error block with retry), `notFound` (no longer available), `found`.

## Pages Function (`functions/announcements/[slug].ts`)
```ts
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const slug = String(context.params.slug);
  const announcement = await fetchAnnouncement(context.env, slug);        // anon key, public_api view
  const shell = await context.env.ASSETS.fetch(new URL("/announcements/_template/index.html", context.request.url));
  if (!announcement) return new Response(await shell.text(), { status: 404, headers: htmlHeaders });
  return new HTMLRewriter()
    .on("title", new TextHandler(`${announcement.title} | ${announcement.schoolName}`))
    .on('meta[property="og:title"]', new AttrHandler("content", announcement.title))
    .on('meta[property="og:description"]', new AttrHandler("content", getPlainTextExcerpt(announcement.bodyMd, 160)))
    .on('meta[property="og:image"]', new AttrHandler("content", announcement.imageUrl ?? school.shareImageUrl))
    .on('meta[property="og:url"]', new AttrHandler("content", canonical))
    .on('meta[property="og:type"]', new AttrHandler("content", "article"))
    .transform(shell);   // + Cache-Control: public, max-age=300
};
```
Shared helpers (`getPlainTextExcerpt`) are imported from `@edumarketing/domain` so the function and the app agree.

## Tests
List order (pinned first); excerpt trimming and Markdown stripping; unsafe HTML in Markdown is not rendered; external link attributes; function rewrites tags (unit test with a fake `HTMLRewriter` harness or miniflare); unknown slug returns 404 with the shell; expired announcement → "no longer available"; axe.
