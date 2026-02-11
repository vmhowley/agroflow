-- ⚠️ RUN THIS IN SUPABASE SQL EDITOR TO FIX 401 ERRORS ⚠️

-- 1. Drop old restrictive policies (if they exist)
drop policy if exists "Enable all for users" on public.productos;
drop policy if exists "Public Access" on public.productos;

drop policy if exists "Enable all for users" on public.cosechas;
drop policy if exists "Public Access" on public.cosechas;

drop policy if exists "Enable all for users" on public.lotes_incubacion;
drop policy if exists "Public Access" on public.lotes_incubacion;

drop policy if exists "Enable all for users" on public.clientes_colmados;
drop policy if exists "Public Access" on public.clientes_colmados;

drop policy if exists "Enable all for users" on public.ventas;
drop policy if exists "Public Access" on public.ventas;

-- 2. Create new Public Access policies (Allow everything for everyone)
create policy "Public Access" on public.productos for all using (true);
create policy "Public Access" on public.cosechas for all using (true);
create policy "Public Access" on public.lotes_incubacion for all using (true);
create policy "Public Access" on public.clientes_colmados for all using (true);
create policy "Public Access" on public.ventas for all using (true);

-- 3. Ensure Row Level Security is enabled
alter table public.productos enable row level security;
alter table public.cosechas enable row level security;
alter table public.lotes_incubacion enable row level security;
alter table public.clientes_colmados enable row level security;
alter table public.ventas enable row level security;
