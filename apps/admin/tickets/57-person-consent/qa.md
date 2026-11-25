# QA — apps/admin/57-person-consent

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] A student without consent shows the amber consent card, a "Needs consent" chip and the reason "Can't be published until parental consent is recorded." beside the status
- [ ] Ticking consent saves it; the chip, reason and amber border disappear and the card shows who recorded it and when
- [ ] The note field saves on blur and is optional
- [ ] The help text reads "Don't upload consent forms here. Keep them in the school office."; no upload field exists on the card
- [ ] A recorded student can be published and then appears on the website
- [ ] Unticking consent on a live student asks "Remove consent? This student will be taken off the website immediately."
- [ ] Confirming records both changes (clear consent, archive); Review shows both; publishing both succeeds
- [ ] Cancelling the confirm leaves consent ticked and nothing changes in Review
- [ ] Unticking consent on a never-published student clears it with no dialog and no archive
- [ ] Publishing only the consent clear of a live student is rejected by the database and the message is shown, not a generic error
- [ ] The Review screen blocks a student without consent with the same reason text and a "Record consent" link that opens the modal on the consent card
- [ ] The dashboard "students needing consent" item opens the Students tab with the consent filter on
- [ ] Previous-year students show consent read-only
- [ ] At 390 px the consent card stacks and the checkbox label wraps cleanly
- [ ] Axe reports no new violations
