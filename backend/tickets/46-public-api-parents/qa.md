# Ticket 46 — QA checklist

- [ ] `pnpm db:reset` applies the migration without error
- [ ] A term with blank dates is returned with null dates
- [ ] An archived document is absent
- [ ] An announcement attachment is absent from `public_api.documents`
- [ ] Options of an archived uniform group are absent
- [ ] Midweek, the lunch RPC returns this week labelled `current`
- [ ] On a weekend with next week published, it returns `next`
- [ ] On a weekend without next week, it returns this week labelled `last`
- [ ] With no matching week it returns null
- [ ] Anon can read each new view and call the RPC
