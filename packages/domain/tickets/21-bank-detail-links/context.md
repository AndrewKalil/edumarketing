# Domain 21 — Bank detail rules

## Parent
`tickets/53-linked-bank-details`

## Why
The resolver and suggestions need to know the two new details.

## End state
`SchoolDetails` and `SchoolDetailKey` include bank name and account number. Resolving, suggestions and usage counting work for them with no new functions.

## Builds on
Domain 20; backend 51.

## References
`packages/domain/src/schoolDetails/`, `packages/domain/src/school/school.types.ts`
