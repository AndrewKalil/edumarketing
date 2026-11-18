# 06. Open questions and content to confirm

**Rule:** never invent any of these. Keep the `[placeholder]` text from the seed until the owner supplies the real value. "Blocks launch" means it must be resolved, or consciously deferred by the owner, before the public launch.

## A. School details (seed: `school`)

| Item | Current placeholder | Blocks launch |
|---|---|---|
| Street address | `[Street address], Freeport, Grand Bahama` | Yes |
| Office phone | `[242-XXX-XXXX]` | Yes |
| Office email | `[office@email]` | Yes |
| Admissions email | `[admissions@email]` | Yes |
| Office hours | `Monday to Friday, [7:30 am to 3:30 pm]` | Yes |
| Facebook page URL | `[Facebook page URL]` | Yes |
| Website domain | `[domain to confirm]` | Yes |
| Map location (Google Maps embed URL) | none: placeholder shown | No |
| Email address that receives contact form messages (`CONTACT_TO`) | not set | Yes |

## B. About and history

| Item | Placeholder | Blocks launch |
|---|---|---|
| Founding year and sponsoring church name | `[Year]`, `[church name]` | No (the history section can launch with confirmed rows only) |
| Year the high school opened and the first class graduated | `[Year]` | No |
| How the school recovered after Hurricane Dorian (2019) | `[How the school recovered.]` | No |
| Principal's welcome message, in her own words | `[A short welcome message …]` | Yes |

## C. Academics

| Item | Placeholder | Blocks launch |
|---|---|---|
| Confirm the course list per level | `[The school should confirm this list.]` | Yes |
| Confirm school day times | `[Confirm times.]` | Yes |
| Chapel day(s) | `[day]` | Yes |

## D. Admissions

| Item | Placeholder | Blocks launch |
|---|---|---|
| Date applications open for 2027–28 | `[date]` | Yes |
| Application fee | `[$ amount]` | Yes |
| Key dates: open house, assessments, first day 2027–28 | `[Date]` | No (can show "To be announced") |
| Fees per level, plus application and registration fees | `[$]` | Ask the school whether fees should be published at all. If not, replace the table with "Contact the office". |

## E. Calendar

| Item | Placeholder | Blocks launch |
|---|---|---|
| Confirm term start and end dates for 2026–27 | the dates in the seed come from the design draft | Yes |
| Mid-term break dates | `[Dates]` | Yes |
| Dates: Grade 12 college fair, Hugh Campbell Classic, spiritual emphasis week, sports day, exams, awards day, graduation | `[Date]` | No |
| Confirm the public holiday list | seeded from the Bahamas holiday calendar | Yes |
| Calendar PDF | no file yet | No |

## F. Parent resources

| Item | Placeholder | Blocks launch |
|---|---|---|
| Uniform supplier name and address | `[store name and address]` | Yes |
| Bookstores | `[bookstores]` | No |
| Lunch prices | `[$]` | Yes |
| The actual lunch menu, and how often it changes | sample week in the seed | Yes |
| Office payment hours, bank name and account number, bursar phone | `[hours]`, `[Bank]`, `[number]`, `[242-XXX-XXXX]` | Yes. Confirm the school is comfortable publishing bank details. |
| PDF files: uniform guide, 13 book lists, term lunch menu, application form, medical form, field trip slip, athletics form, handbook | not supplied; links show "(coming soon)" | Application form: Yes. Others: No. |

## G. Athletics

| Item | Placeholder | Blocks launch |
|---|---|---|
| Coach names per team | `[name]` | No |
| Girls volleyball titles and other honours | `[Year] [ … ]` | No |
| Minimum grade average to play | `[C]` | Yes |
| Photos for softball, soccer and sports day | none | No |

## H. Privacy and consent (launch blocking)

1. **Student leaders** (Raia Cargill, Jordan Nixon, Amaya Flowers, Robertos Karageorgiou) are seeded as **draft** with `consent_recorded: false`. Confirm with the school that parental consent for name and photo on the website is recorded. Then set `consent_recorded: true` and `status: "published"`.
2. **Other student photos** used on pages: Raia Cargill on Academics, Zion Bradford on Stingers, students in the hero, mosaic, team photos and uniform posters. Confirm the school's photo consent covers website use.
3. Who at the school handles removal requests (named on the privacy page)?

## I. Owner decisions still open (technical)

| Question | Default if not answered |
|---|---|
| Email service for the contact form and auth emails | Resend (free tier) |
| Pre-render approach | Owner's standards, otherwise `vite-react-ssg` |
| Router and data-fetching library | Owner's standards, otherwise React Router + TanStack Query |
| Staging Supabase project in Phase 2? | Local + production only |
| Should fees be shown publicly? | Ask the school (see D) |
