# Ticket 11 — QA checklist

- [ ] Matches `10_contact.pdf` and the states in `13_contact-form-states.pdf`
- [ ] Empty required fields show the catalogued messages; focus moves to the first error
- [ ] Successful submit shows the confirmation; the message appears in the admin Messages
- [ ] Server 429 shows the rate-limit message; server 500 shows an error and keeps the typed text
- [ ] With JavaScript disabled the form still submits and lands on the success state
- [ ] A bot-filled honeypot yields a normal-looking success and no stored message
- [ ] Missing map URL shows the address only
- [ ] With no phone/email/Facebook configured, the page degrades per design system §6.2
- [ ] Axe clean (labels, errors announced, live regions)
