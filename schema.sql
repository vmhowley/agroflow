-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Products Table (Inventory)
create table public.productos (
  id uuid default uuid_generate_v4() primary key,
  nombre text not null,
  categoria text check (categoria in ('agricola', 'avicola')) not null,
  unidad text check (unidad in ('unidades', 'libras', 'racimos')) not null,
  stock_actual numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Harvests Table (Production Logs)
create table public.cosechas (
  id uuid default uuid_generate_v4() primary key,
  producto_id uuid references public.productos(id),
  cantidad numeric not null,
  fecha timestamp with time zone default timezone('utc'::text, now()) not null,
  destino text check (destino in ('Venta', 'Incubadora', 'Consumo')) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Incubation Batches
create table public.lotes_incubacion (
  id uuid default uuid_generate_v4() primary key,
  raza text not null,
  fecha_inicio timestamp with time zone not null,
  cantidad_huevos integer not null,
  incubadora_id text, -- Identifier for physical incubator if multiple exist
  estado text check (estado in ('En progreso', 'Casi listo', 'Alerta')) default 'En progreso',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. Clients (Colmados/Stores)
create table public.clientes_colmados (
  id uuid default uuid_generate_v4() primary key,
  nombre text not null,
  contacto_whatsapp text,
  saldo_pendiente numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. Sales
create table public.ventas (
  id uuid default uuid_generate_v4() primary key,
  cliente_id uuid references public.clientes_colmados(id),
  monto_total numeric not null,
  estado_pago text check (estado_pago in ('Pagado', 'Pendiente')) default 'Pendiente',
  fecha_venta timestamp with time zone default timezone('utc'::text, now()) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS) Policies
-- Enable RLS on all tables
alter table public.productos enable row level security;
alter table public.cosechas enable row level security;
alter table public.lotes_incubacion enable row level security;
alter table public.clientes_colmados enable row level security;
alter table public.ventas enable row level security;

-- Drop existing policies to avoid conflicts causing creation failures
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

-- Create policies (USING true allows ALL access - dev mode)
create policy "Public Access" on public.productos for all using (true);
create policy "Public Access" on public.cosechas for all using (true);
create policy "Public Access" on public.lotes_incubacion for all using (true);
create policy "Public Access" on public.clientes_colmados for all using (true);
create policy "Public Access" on public.ventas for all using (true);
