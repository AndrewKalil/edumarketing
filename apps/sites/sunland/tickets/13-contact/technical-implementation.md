# Sunland site 13 — Technical implementation

Form state with `useFormik` from `@kalortech/shared-logic` + yup schema (named imports). Submit handler `onSubmitHandler` (memoized) calls `submitContactMessage()` in `~services/contact`, which `fetch`es `${SUPABASE_FUNCTIONS_URL}/contact` and maps the three failure shapes (`422` field errors, `429`, `500`) to a typed result. Field errors are set from the server's `errors` object.

Topics come from `school.contactTopics`. The honeypot input is `name="contactHpField"`, `tabIndex={-1}`, `autoComplete="off"`, visually hidden (not `display: none`, which some bots detect).

Success replaces the form with the confirmation message and a "Send another message" action; the page states "We reply to messages within two school days." (constant).
