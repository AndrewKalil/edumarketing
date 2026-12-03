-- Ticket 49-payment-methods. "How to pay" rows on the public Resources page.
-- Free text: '[Bank], account [number].'
create table payment_methods (
  id            uuid primary key default gen_random_uuid(),
  school_id     uuid not null references schools(id) on delete cascade,
  title         text not null check (trim(title) <> ''),
  details       text not null check (trim(details) <> ''),
  sort_order    int not null default 0,
  archived_at   timestamptz,
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  created_by    uuid references auth.users(id),
  updated_at    timestamptz not null default now(),
  updated_by    uuid references auth.users(id)
);
create index on payment_methods (school_id, sort_order);
