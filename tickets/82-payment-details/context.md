# 82 — Payment details

## Summary
The school sent its payment flyer and the payment hours. Settings gains the missing bank fields and a business office, all linkable from list rows like `{bank}`. The Settings section "Bank details" is renamed "Business office". Sunland's real values are entered as a draft on staging for the owner to review and publish.

## Why
- The flyer holds a bank code, a branch, a branch code and an account name that Settings cannot store.
- Payments are taken 8:00 am to 2:30 pm and receipts go to a finance email. Both differ from the office hours and the school email.
- The seeded "How to pay" rows are wrong: they allow cash, and the flyer says no cash.

## Decisions
| Question | Answer |
|---|---|
| How does the website show the bank fields? | As links in row text (`{branch code}`), the same as `{bank}` in `tickets/53-linked-bank-details`. No separate table |
| Which new details? | Bank code, branch, branch code, account name, business office hours, business office email |
| Replaces ticket 53's "no branch or account name"? | Yes, by owner decision |
| Who may change them / are they public? | As ticket 53: admins only; public once published |
| Section name | "Business office" (route `business-office`). The bank card inside keeps the title "Bank details" |
| Sunland values | Written to the owner's own draft on staging. Nothing goes live until the owner publishes |

## Goals
- A school admin keeps every payment detail in Settings and rows follow.
- Sunland's payment rows say what the flyer says.

## Scope
In: six columns, public view, domain keys, Settings fields and rename, website resolving, Sunland seed and staging draft.

Out: a banking table on the website, other banks or accounts, format checks, tests (paused).

## Children, in build order
| # | Ticket | Folder |
|---|---|---|
| 1 | Payment detail columns and view | `backend/tickets/71-payment-detail-columns` |
| 2 | Payment detail rules | `packages/domain/tickets/34-payment-detail-links` |
| 3 | Business office section and fields | `apps/admin/tickets/116-payment-detail-fields` |
| 4 | Website reads the payment details | `apps/sites/sunland/tickets/45-payment-detail-links` |

Child 2 widens `SchoolDetails`, so the apps do not typecheck until children 3 and 4 are in. Run the gates after child 4.

## References
- `tickets/53-linked-bank-details`
- `docs/schema.md` (`school_profiles`)
- The school's flyer "School Payment Instructions" (owner, 2026-12-16)
