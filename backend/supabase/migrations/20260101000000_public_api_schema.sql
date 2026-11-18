-- Anonymous visitors only see public_api (views + RPCs, ticket 19).
-- The schema must exist from the start: config.toml exposes it to PostgREST,
-- which fails to boot if an exposed schema is missing.
create schema if not exists public_api;
grant usage on schema public_api to anon, authenticated;
