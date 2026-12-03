# Technical implementation

## `apps/admin/src/services/admissions/`

- `admissions.constants.ts`: `PAYMENT_METHODS_TABLE = "payment_methods"`; query key `paymentMethods: (schoolId) => ["content", "admissions", "paymentMethods", schoolId]`; `enum PaymentMethodField { Title = "title", Details = "details", SortOrder = "sort_order" }`.
- `admissions.ts`: `getPaymentMethods(schoolId): Promise<PaymentMethod[]>`, same shape as `getFees`.
- `admissions.types.ts`: re-export `PaymentMethod`.

## `apps/admin/src/pages/AdmissionsPage/`

- `AdmissionsPage.types.ts`: `NormalizePaymentMethodInput`, same shape as the other normalise inputs.
- `AdmissionsPage.utils.ts`: `normalizePaymentMethod`, `getNewPaymentMethodValues` (`title: ""`, `details: ""`), `getPaymentMethodValues`, `getPaymentMethodName` (`row.title || "new payment method"`).
- `AdmissionsPage.constants.ts`:
  - `ADMISSIONS_PAGE_COPY.paymentsTitle`: "How to pay"; `paymentsDescription`: "Shown under Fees and payment on the Resources page."
  - `PAYMENTS_COPY: RepeaterCopy`: item "payment method", add "Add a payment method", empty title "No payment methods yet", hint "Say how families can pay, for example at the school office.", removed "Payment method removed.", long list `ADMISSIONS_LONG_LIST_WARNING`.
  - `PAYMENT_COLUMNS`: `Title` (label "Method", placeholder "Bank transfer", `FIELD_FULL`); `Details` (label "Details", placeholder "[Bank], account [number].", `FIELD_FULL`, `isMultiline`).
- `hooks/useAdmissionsPage.ts`: fifth `useAdmissionTable` (`payments`); add it to `itemCount`, `unconfirmedCount`, `isLoading` and the return.
- `AdmissionsPage.tsx`: fifth `RepeaterCard` below Fees, not numbered.
- The info strip and page description need no change.

## Review and publish

Check how the Review screen names a changed `payment_methods` row. If admissions rows get a table label or row name from a map (`useLiveRowNames`, `ReviewPage.utils.ts`), add the same entry for payment methods. Several of these files have uncommitted brand-colour work (ticket 70); commit that first.

## Checks

`pnpm --filter admin typecheck`; `npx eslint --fix` on touched files.
