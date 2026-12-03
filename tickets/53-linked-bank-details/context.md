# 53 — Linked bank details

## Summary
Staff keep the school's bank name and account number once, in Settings. List rows link to them with `{bank}` and `{account number}`, the same way they link to the phone or office hours.

## Why
- The "Bank transfer" payment row holds `[Bank], account [number]` and nothing offers to link it.
- The same account may be quoted in payment methods, fees and application steps.

## Decisions
| Question | Answer |
|---|---|
| Which details? | Bank name and account number only. No branch, transit number or account name |
| Link or copy? | Link, as in `tickets/52-linked-school-details` |
| Who may change them? | Admins only (the existing registry rule for `school_profiles`) |
| Are they public? | Yes. Once published they are readable by anyone through `public_api.schools`, even when no row links to them. The school must be willing to publish them |
| Does `[number]` alone suggest the account number? | Only directly after the word "account". `[number]` elsewhere is left alone |
| Detail not filled in | Shows as `[bank]` or `[account number]` and counts as "Needs confirming" |

## Goals
- The bank account is changed in one place and the website follows.
- `[Bank], account [number].` becomes a linked sentence with two presses of Tab.

## Scope
In: two columns, public view, Settings card, suggestions, usage note, website resolving, local seed.

Out: other bank fields, format checks on account numbers, hiding the details from the public API, tests.

## Children, in build order
| # | Ticket | Folder |
|---|---|---|
| 1 | Bank columns, view and seed | `backend/tickets/51-school-bank-columns` |
| 2 | Bank detail rules | `packages/domain/tickets/21-bank-detail-links` |
| 3 | Bank details card | `apps/admin/tickets/75-settings-bank-details` |
| 4 | Website reads the bank details | `apps/sites/sunland/tickets/19-bank-detail-links` |

Child 2 widens `SchoolDetails`, so the apps do not typecheck again until children 3 and 4 are in. Run the gates after child 4.

Do not publish a bank link before child 4 is built.

## References
- `tickets/52-linked-school-details`
- `docs/schema.md` (`school_profiles`)
- `backend/seed-assets/admissions/admissions.sql` (payment methods)
