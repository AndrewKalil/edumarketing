# Ticket 31 — QA checklist

- [ ] Changing my name updates it in the sidebar user block and in Users/Activity
- [ ] Password change enforces the policy and signs other sessions out as configured
- [ ] Changing email sends confirmation to the new address and keeps the old one until confirmed
- [x] Role and sections are visible but not editable
- [ ] "Sign out everywhere" ends all my sessions
- [x] I cannot edit another person's profile (try via the API: denied) — `profiles_update_self` allows only `user_id = auth.uid()`; verified by reading the policy, not by a live call
- [ ] Password change asks for my current password and rejects a wrong one without changing anything
- [ ] Email change asks for my current password and rejects a wrong one without sending anything
