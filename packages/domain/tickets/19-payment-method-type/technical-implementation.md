# Technical implementation

Add to `packages/domain/src/admissions/admissions.types.ts` (already re-exported by the barrel):

```typescript
// "How to pay" on the public Resources page.
export interface PaymentMethod {
  id: string;
  schoolId: string;
  title: string;
  // Free text on purpose: "[Bank], account [number]."
  details: string;
  sortOrder: number;
  archivedAt: string | null;
  publishedAt: string | null;
}
```
