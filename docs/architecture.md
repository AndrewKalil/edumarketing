# Architecture

> Source of truth for repo layout. Database design is in [schema.md](./schema.md).


```
edumarketing/
  apps/
    sites/<school>/  One public website per school: Vite + React 19 + react-router-dom v7, pre-rendered by each site's own script
    admin/        Admin panel    Vite SPA + antd v6 + @kalortech/shared-components/shared-logic + react-query + formik/yup
  backend/        The ONE backend both apps talk to (a Supabase project)
    supabase/
      config.toml
      migrations/   numbered SQL, one concern per file
      functions/    Edge Functions (Deno): invite-user, contact, trigger-rebuild, health, preview-snapshot (+ _shared/)
      tests/        pgTAP: permissions matrix, tenant isolation, constraints, RPCs
      seed.sql      Sunland content + one test user per role
    types/          database.types.ts (generated, exported as "@edumarketing/backend/types")
    package.json    db:start, db:reset, db:test, db:types, functions:serve
  packages/
    domain/       Pure TS shared by web + admin: domain types, visibility rules, deriveTheme,
                  Nassau date helpers, people labels, section/permission map. Unit tested.
                  contracts/ = JSON fixtures shared with the pgTAP tests (TS and SQL rules checked against one file).
  docs/           schema.md (Part 2), runbooks
  tickets/        adullam-style tickets (parent here, children in apps/*/tickets and backend/tickets)
  CLAUDE.md
  pnpm-workspace.yaml   apps/*, backend, packages/*
```

### Yes: one `backend/` serving both apps, each with different permissions
That's exactly how Supabase works. There is one backend and three "doors", each with its own rights:

```mermaid
flowchart LR
  subgraph Clients
    WEB[apps/sites/&lt;school&gt;<br/>public visitors]
    ADMIN[apps/admin<br/>logged-in staff]
  end
  subgraph backend["backend/ (Supabase)"]
    direction TB
    API[(Supabase API)]
    PUB[public_api views + RPCs<br/>published content only]
    TBL[content tables<br/>protected by RLS]
    FN[Edge Functions<br/>invite, contact, rebuild, health, preview-snapshot]
    ST[(Storage<br/>images, documents)]
  end
  WEB -- "anon key<br/>role: anon" --> API --> PUB --> TBL
  ADMIN -- "user JWT<br/>role: authenticated" --> API --> TBL
  WEB -- contact form --> FN
  ADMIN -- invite user --> FN
  FN -- "service role<br/>(server only)" --> TBL
  ADMIN -- upload --> ST
  WEB -- image URLs --> ST
```

- **One website per school.** Each lives in `apps/sites/<school>`, shares `packages/domain`, and holds its own fixed copy. The admin and backend are shared by every school.
- **Web** uses the anon key. It can only see `public_api` views, which already filter out drafts, expired items and unconsented students.
- **Admin** uses the logged-in user's token. It hits the real tables, and RLS checks role + section on every row.
- **Edge Functions** are the only place the service-role key exists. They handle work a browser must never do: inviting users, sending email, triggering rebuilds.
- **No Express server.** It would duplicate auth and need its own hosting. Add one only if a need appears that Supabase can't cover.
- **Bonus:** if Payload ever replaces Supabase, it's a swap of the `backend/` folder plus the service files in each app. `packages/domain` and the UI stay.

---

