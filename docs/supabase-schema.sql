-- Схема бази даних BORYSLAVO для Supabase (серверна частина проєкту).
-- Виконайте в Supabase → SQL Editor. Назви стовпців збігаються з тими, що використовує застосунок
-- (src/services/supabaseOrderService.js): items, comment, "needsHelp", "orderType", user_id, created_at.
-- Якщо таблиця orders у вас уже існує — порівняйте стовпці перед виконанням.

create table if not exists public.orders (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  items       jsonb not null,                       -- [{ "dishId": "dish-001", "quantity": 2 }]
  comment     text not null default '',
  "needsHelp" boolean not null default false,
  "orderType" text not null default 'table' check ("orderType" in ('table', 'takeaway')),
  created_at  timestamptz not null default now()
);

create index if not exists orders_user_created_idx on public.orders (user_id, created_at desc);

-- Row Level Security: кожен користувач бачить і змінює лише власні замовлення.
alter table public.orders enable row level security;

drop policy if exists "orders_select_own" on public.orders;
drop policy if exists "orders_insert_own" on public.orders;
drop policy if exists "orders_update_own" on public.orders;
drop policy if exists "orders_delete_own" on public.orders;

create policy "orders_select_own" on public.orders
  for select using (auth.uid() = user_id);

create policy "orders_insert_own" on public.orders
  for insert with check (auth.uid() = user_id);

create policy "orders_update_own" on public.orders
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "orders_delete_own" on public.orders
  for delete using (auth.uid() = user_id);
