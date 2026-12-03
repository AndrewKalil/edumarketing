# 51 — Editable payment methods

## Summary

The rows under "Fees and payment" on the Sunland Resources page ("At the school office", "Bank transfer", "Payment plans") are fixed in `apps/sites/sunland/src/constants/copy/resources.ts`. Make them a list that school staff edit on the admin Admissions page, with the usual autosave, draft, approval and publish flow.

## Decision

This narrows `tickets/48-remove-page-text` (fixed copy lives in each school's website) for this one list only: bank, account, office hours and bursar phone are facts the school owns and must be able to correct itself. The heading and the intro sentence stay fixed in the site. There is still no page text editor.

| Question | Answer |
|---|---|
| Where is it edited? | Admin Admissions page, a "How to pay" card under Fees. Not Settings |
| Who may edit? | Anyone with the `admissions` section. Publishing stays admin-only |
| Row shape | Title and details, both plain text, both shown as typed |
| Unconfirmed values | `[square brackets]`, flagged by the existing "Needs confirming" chip |

## Goals

- A school can correct payment information without a developer or a site code change.
- The public section looks as it does today.

## Scope

In: `payment_methods` table, policies, draft-engine registration, public view, local seed (including the admissions lists), domain type, admin card, site rendering and empty state.

Out: editing the heading or intro sentence; Markdown or links inside a row; the lunch price and other bracketed copy in the site; production content seed (`backend/tickets/21-seed`); tests.

## Open question

The school must confirm it is happy to publish bank account details (`sunland-website-project/docs/06_OPEN_QUESTIONS.md`). The seed keeps the placeholders. If the answer is no, staff reword the "Bank transfer" row in the admin.

## Children

| Ticket | Folder | Description |
|---|---|---|
| Backend 49 | `backend/tickets/49-payment-methods` | Table, policies, registration, public view, seed |
| Domain 19 | `packages/domain/tickets/19-payment-method-type` | `PaymentMethod` type |
| Admin 71 | `apps/admin/tickets/71-payment-methods-card` | "How to pay" card on Admissions |
| Site 17 | `apps/sites/sunland/tickets/17-payment-methods` | Resources page reads the list |

## Order

Backend 49 → `pnpm db:types` → domain 19 → admin 71 → site 17.

## References

- `tickets/44-admissions-redesign` (same pattern)
- `sunland-website-project/content/sunland-seed.json` (`page_content`, `resources` / `payment`)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` (Resources, fees empty note)
