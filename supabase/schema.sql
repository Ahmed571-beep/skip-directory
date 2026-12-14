-- Skip Paints directory: read-only public access.
-- Run in the Supabase SQL editor, then run seed.sql.

create table if not exists public.showrooms (
  id              integer primary key,          -- original row number in the Excel file
  source          text,
  customer_code   text,
  name_en         text,
  name_ar         text,
  phone           text,
  governorate     text,                         -- Arabic name used for filtering (null = غير محدد)
  governorate_raw text,                         -- exactly as written in the source
  city            text,
  area            text,
  address         text,                         -- never modified
  contact_name    text,
  contact_phone   text
);

alter table public.showrooms enable row level security;

-- Visitors (anon key) may only SELECT. No insert/update/delete policies exist,
-- so those operations are denied for everyone except the service role / SQL editor.
drop policy if exists "public read" on public.showrooms;
create policy "public read" on public.showrooms
  for select to anon, authenticated using (true);

revoke insert, update, delete, truncate on public.showrooms from anon, authenticated;
grant select on public.showrooms to anon, authenticated;
