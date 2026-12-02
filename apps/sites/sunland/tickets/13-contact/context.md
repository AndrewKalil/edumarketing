# Sunland site 13 — Contact

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
`/contact`: school details, map, and the message form. Visitors must get clear feedback in every state, and the form must degrade without JavaScript.

## What you will have at the end
Contact details (address, phone, email, hours), optional Facebook link, map embed, and a form (name, email, phone optional, topic, message, hidden honeypot) with idle, validating, sending, success and error states, posting to the `contact` edge function.

## What this builds on
Tickets 00–04; backend `16-messages-activity` and `24-edge-contact`, neither built yet.

## Key concepts
**No JS fallback.** The form is a real `<form method="post" action="…/contact">`; with JS, it submits through fetch and shows inline states. The function redirects non-JS posts to `/contact?sent=1` (add this response mode to backend ticket 24 when this ticket starts, flagged).

**Validation copy** comes from §13.1 of the design system; both client and server validate with the same rules (yup schema in `ContactForm.constants.ts`, mirrored in the edge function).

**No alert().** All feedback is in the page (live region `role="status"`/`role="alert"`).

**Map.** If `mapEmbedUrl` is missing, show the address only (placeholder copy per §6.10).

## Affected files
`src/pages/ContactPage/*`; subcomponents `ContactDetails/`, `ContactForm/`, `MapEmbed/`; service `~services/contact`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.8, §3.19
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.10, §13.1
- `sunland-design-pdfs/01_public-site/10_contact.pdf`, `02_public-states/13_contact-form-states.pdf`
