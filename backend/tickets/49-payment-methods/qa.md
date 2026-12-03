# QA checklist

- [ ] `pnpm db:reset` applies the four migrations and the seed without error
- [ ] Sunland has 3 payment methods, 5 steps, 4 dates, 5 fees and 6 required documents
- [ ] Anon can read `public_api.payment_methods`
- [ ] An archived payment method is absent from the view
- [ ] A blank title or blank details is rejected on the live table
- [ ] A member of another school cannot read Sunland's rows from the table
- [ ] `database.types.ts` lists the table and the view
