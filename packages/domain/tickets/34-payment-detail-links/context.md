# Domain 34 — Payment detail rules

## Parent
`tickets/82-payment-details`

## Why
The resolver and suggestions need to know the six new details.

## End state
`SchoolDetails` and `SchoolDetailKey` include bank code, branch, branch code, account name, business hours and business email. Resolving, suggestions and usage counting work for them with no new functions.

## Builds on
Domain 21; backend 71.

## References
`packages/domain/src/schoolDetails/`, `packages/domain/src/school/school.types.ts`
