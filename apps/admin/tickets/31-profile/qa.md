# Ticket 31 — QA checklist

- [x] Changing my name updates it in the sidebar user block and in Users/Activity — sidebar checked in the browser; Users/Activity read the same `profiles.full_name` row that was confirmed updated, not opened on screen
- [x] Password change enforces the policy and signs other sessions out as configured
- [x] Changing email sends confirmation to the new address and keeps the old one until confirmed
- [x] Role and sections are visible but not editable
- [x] "Sign out everywhere" ends all my sessions
- [x] I cannot edit another person's profile (try via the API: denied) — live API call updated 0 rows
- [x] Password change asks for my current password and rejects a wrong one without changing anything
- [x] Email change asks for my current password and rejects a wrong one without sending anything
- [x] Checked at 390px: no sideways scroll
