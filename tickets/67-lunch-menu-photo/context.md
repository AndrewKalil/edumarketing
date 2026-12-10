# 67 — Lunch menu photo as a fallback

## Summary
Staff can upload a **photo** (JPG, PNG or WebP) as a document of type Lunch menu. On the Sunland Resources page, when no lunch week is posted, that photo is shown as the menu. As soon as a lunch week exists, the week's table replaces the photo. The "Lunch costs [$] a day..." line is removed from the site; prices come from the photo or from the lunch table.

## Why
The school has a designed menu poster (snacks, drinks, hot lunch, sandwiches). Until the weekly table is filled in, families should still see a menu. Today documents accept PDFs only.

## Owner decisions (2026-12-09)
- Photo is uploaded in **Admin > Documents**, type **Lunch menus**.
- Photo shows only when `get_current_lunch_week` returns nothing. A week menu always wins.
- Remove `LUNCH_COPY.price` ("Lunch costs [$] ...") from the site. Do not replace it with other price text.

## Scope
In: documents bucket and media constraint accept images; admin upload accepts images; site shows the photo; price line removed.
Out: resizing or compressing photos (10 MB cap applies as for PDFs); photos for other document types on the site (they stay download links); tests (paused).

## Children
| Area | Ticket | Folder |
|---|---|---|
| Backend | Documents bucket and `media_bucket_mime` accept webp/jpeg/png | `backend/tickets/60-documents-accept-images` |
| Admin | Documents upload takes images as well as PDFs | `apps/admin/tickets/96-document-photo-upload` |
| Site | Lunch section: photo fallback, price line removed | `apps/sites/sunland/tickets/31-lunch-menu-photo-fallback` |

## Order
backend 60 → admin 96 and site 31 (independent of each other).
