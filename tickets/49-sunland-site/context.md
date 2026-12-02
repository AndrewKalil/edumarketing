# 49 — Sunland website

## Summary
The first school website. It lives in `apps/sites/sunland`, in this repo, with its own build and deploy. It reads the school's published data from `public_api`. Fixed copy (page intros, headings, notes, photo collage) is written into the site. Replaces `tickets/05-public-site` and `apps/web/tickets`.

## Goals
- Visitors see what the school publishes in the admin, on a site that follows the design reference
- Built in slices, so something real is reviewable early
- Pages are pre-rendered; the browser refreshes data after load
- No `antd` on the public site

## Scope
In: `apps/sites/sunland`, the `public_api` views and RPCs it needs, per-site docs.
Out: websites for other schools; a shared site package (extract only when a second site needs it); tests (paused); admin changes.

## Fixed copy and data
| Written into the site (`src/constants/copy/`, `public/images/`) | Read from `public_api` |
|---|---|
| Page intros, section headings, quick links, welcome message, mosaic, about watchword and wide photo, division descriptions, notes (supplier, fees, timetable), admissions questions box, student leadership blurb | School name, wordmark, crest, colours, contact details, motto, athletics name, current year with theme and hero photo, admissions year, announcements, events, terms, documents, lunch, uniforms, people, teams, honours, admissions lists, courses, timetables, about lists |

Copy comes from `sunland-website-project/content/sunland-seed.json` and `design-reference/*.html`. Text in `[square brackets]` stays as a placeholder until the school confirms it.

## Slices and children

### Slice 1: foundation and Home
| Ticket | Folder |
|---|---|
| 19-public-api | `backend/tickets/19-public-api` |
| 00-app-setup | `apps/sites/sunland/tickets/00-app-setup` |
| 01-services-public-api | `apps/sites/sunland/tickets/01-services-public-api` |
| 03-derive-theme (not built yet) | `packages/domain/tickets/03-derive-theme` |
| 02-theme-injection | `apps/sites/sunland/tickets/02-theme-injection` |
| 03-site-shell | `apps/sites/sunland/tickets/03-site-shell` |
| 04-home | `apps/sites/sunland/tickets/04-home` |

### Slice 2: what parents use most
| Ticket | Folder |
|---|---|
| 46-public-api-parents | `backend/tickets/46-public-api-parents` |
| 05-announcements | `apps/sites/sunland/tickets/05-announcements` |
| 06-calendar | `apps/sites/sunland/tickets/06-calendar` |
| 07-resources | `apps/sites/sunland/tickets/07-resources` |

### Slice 3: the remaining pages
| Ticket | Folder |
|---|---|
| 47-public-api-pages | `backend/tickets/47-public-api-pages` |
| 08-about | `apps/sites/sunland/tickets/08-about` |
| 09-academics | `apps/sites/sunland/tickets/09-academics` |
| 10-admissions | `apps/sites/sunland/tickets/10-admissions` |
| 11-athletics | `apps/sites/sunland/tickets/11-athletics` |
| 12-states-and-not-found | `apps/sites/sunland/tickets/12-states-and-not-found` |

### Later
| Ticket | Folder | Waits for |
|---|---|---|
| 13-contact | `apps/sites/sunland/tickets/13-contact` | backend `16-messages-activity`, `24-edge-contact` |
| 14-seo-and-rebuild | `apps/sites/sunland/tickets/14-seo-and-rebuild` | backend `25-edge-trigger-rebuild`, `27-ci-and-environments` |
| 15-preview-mode | `apps/sites/sunland/tickets/15-preview-mode` | domain `08-public-snapshot`, backend `32-edge-preview-snapshot`, admin `13-preview` |

## Content
`seed.dev.sql` holds little content. For review, either enter content through the admin and publish, or build backend `21-seed` first.

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md`, `07_DESIGN_SYSTEM.md`
- `sunland-website-project/design-reference/`, `sunland-design-pdfs/01_public-site/`, `02_public-states/`
- `docs/architecture.md`, `docs/schema.md` §2.3, §2.12
