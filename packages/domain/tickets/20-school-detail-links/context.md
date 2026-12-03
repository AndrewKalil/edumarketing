# Domain 20 — School detail rules

## Parent
`tickets/52-linked-school-details`

## Why
The admin and the website must read a reference the same way, and the admin's suggestions need rules that do not live in components.

## End state
`@edumarketing/domain` exports the four detail keys, a resolver, a usage reader and a suggestion function. `SchoolProfile` includes the four contact fields.

## Builds on
Domain 19.

## References
`packages/domain/src/school/`, `packages/domain/src/athletics/athletics.utils.ts` (`hasPlaceholderText`), `packages/domain/src/draft/draft.constants.ts`
