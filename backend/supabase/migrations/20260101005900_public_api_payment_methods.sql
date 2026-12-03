-- Ticket 49-payment-methods. Payment methods for visitors.
-- The view runs as its owner and bypasses RLS, so every visibility filter is written here.
create view public_api.payment_methods as
select x.id, x.school_id, s.slug as school_slug, x.title, x.details, x.sort_order
from payment_methods x join schools s on s.id = x.school_id and s.is_active
where x.archived_at is null;

grant select on public_api.payment_methods to anon, authenticated;
