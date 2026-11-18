# Ticket 11 — Technical implementation

Form state with `useFormik` from `@kalortech/shared-logic` + yup schema (named imports). Submit handler `onSubmitHandler` (memoized) calls `submitContactMessage()` in `~services/contact`, which `fetch`es `${SUPABASE_FUNCTIONS_URL}/contact` and maps the three failure shapes (`422` field errors, `429`, `500`) to a typed result. Field errors are set from the server's `errors` object.

Topics come from `school.contactTopics`. The honeypot input is `name="company"`, `tabIndex={-1}`, `autoComplete="off"`, visually hidden (not `display: none`, which some bots detect).

Success replaces the form with the confirmation message and a "Send another message" action; the page states "We reply to messages within two school days." (constant).

## Tests
Validation messages; honeypot present; successful submit (fetch mocked) shows success; 422 maps errors to fields; 429 shows the rate-limit copy; 500 shows the error state and keeps the user's input; no `alert`/`confirm` calls (spy); Enter submits; axe; the form works with JS disabled (a Playwright test posts the form without scripts to a stubbed endpoint and lands on `?sent=1`).
