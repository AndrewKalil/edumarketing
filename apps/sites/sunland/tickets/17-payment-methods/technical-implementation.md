# Technical implementation

- `services/admissions/admissions.constants.ts`: `PAYMENT_METHODS_VIEW = "payment_methods"`.
- `services/admissions/admissions.types.ts`: add the view to `AdmissionsViewName`; `interface PaymentMethod { id: string; title: string; details: string; }`.
- `services/admissions/admissions.ts`: `getPaymentMethods = () => getList<PaymentMethod>(PAYMENT_METHODS_VIEW)`.
- `pages/ResourcesPage/ResourcesPage.utils.ts`: fetch it in `getResourcesPageData`; `paymentMethods: data?.paymentMethods ?? []` in `getResourcesView`. Add the field to `ResourcesData` and `ResourcesView`.
- `ResourcesPage.tsx`: pass `paymentMethods` to `FeesAndForms`; add it to `FeesAndFormsProps`.
- `FeesAndForms.tsx`: map `paymentMethods` (key `method.id`) in place of `FEES_COPY.methods`; when empty, render `<EmptyNote isOnTint …>` instead of the intro and list.
- `constants/copy/resources.ts`: remove `FEES_COPY.methods`; add `emptyTitle: "Fees and payment"` and `emptyText: "Contact the office about fees and payment."`.
- Checks: `pnpm --filter sunland typecheck`; `npx eslint --fix` on touched files.
