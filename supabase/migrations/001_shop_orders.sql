-- Spice Hanout orders, taken on spicehanout.com itself (no Shopify). Cash on delivery, Marrakech, 30 DH delivery.
-- Run once in Supabase (Riad di Siena project, like Zfriti's pantry_orders) → SQL editor.
create table if not exists shop_orders (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,                  -- SH-261210-4821, what the customer and the house quote
  locale text not null default 'fr',
  name text not null,
  phone text not null,
  email text,
  city text not null,
  address text not null,
  notes text,
  lines jsonb not null,                         -- [{slug, name, weight, qty, price}]
  subtotal numeric not null,
  delivery numeric not null,
  total numeric not null,                       -- what the courier collects, in DH
  status text not null default 'new' check (status in ('new','packed','sent','paid','cancelled')),
  created_at timestamptz not null default now()
);
create index if not exists shop_orders_created on shop_orders (created_at desc);
alter table shop_orders enable row level security; -- only the server (service role) reads and writes
-- House rule (Oud, 30 Oct 2026): every new public table gets its grants in the same SQL. Orders are private: no anon.
grant select, insert, update, delete on shop_orders to authenticated, service_role;
