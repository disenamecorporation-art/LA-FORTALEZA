-- ============================================================================
-- LA FORTALEZA SUZUKI — SUPER SCRIPT SQL PARA SUPABASE
-- Pega y ejecuta este script completo en: Supabase -> SQL Editor -> New query
-- ============================================================================

-- 1. FUNCIÓN AUTOMÁTICA PARA ACTUALIZAR updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 2. TABLA DE CATEGORÍAS
-- ============================================================================
create table if not exists public.categories (
  slug text primary key,
  name text not null,
  short_name text not null,
  description text not null default '',
  image text not null default '',
  subcategories jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_categories_sort_order
  on public.categories (sort_order asc, name asc);

drop trigger if exists trg_categories_updated_at on public.categories;
create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 3. TABLA DE PRODUCTOS (INVENTARIO SUZUKI)
-- ============================================================================
create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  short_compatibility text not null default '',
  category_slug text not null,
  subcategory text not null default 'General',
  brand text not null default 'Suzuki Original',
  price numeric(10, 2) not null check (price >= 0),
  original_price numeric(10, 2),
  discount_percent integer,
  sku text not null,
  stock integer not null default 0 check (stock >= 0),
  rating numeric(3, 2) not null default 4.9,
  review_count integer not null default 0,
  featured boolean not null default false,
  is_new boolean not null default false,
  tags jsonb not null default '[]'::jsonb,
  compatible_models jsonb not null default '[]'::jsonb,
  compatibility_matrix jsonb not null default '[]'::jsonb,
  variants jsonb,
  images jsonb not null default '[]'::jsonb,
  short_description text not null default '',
  description text not null default '',
  specs jsonb not null default '[]'::jsonb,
  reviews jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category_slug on public.products (category_slug);
create index if not exists idx_products_featured on public.products (featured) where featured = true;
create index if not exists idx_products_sku on public.products (sku);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 4. TABLA DE PEDIDOS (CHECKOUT WHATSAPP)
-- ============================================================================
create table if not exists public.orders (
  order_number text primary key,
  created_at_label text not null,
  customer_name text not null,
  email text not null,
  phone text not null,
  city text not null,
  address text not null,
  notes text,
  shipping_label text not null,
  payment_label text not null,
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  discount numeric(10, 2) not null default 0 check (discount >= 0),
  shipping_cost numeric(10, 2) not null default 0 check (shipping_cost >= 0),
  total numeric(10, 2) not null check (total >= 0),
  items_count integer not null check (items_count >= 1),
  items jsonb not null default '[]'::jsonb,
  status text not null default 'Pendiente'
    check (status in ('Pendiente', 'Confirmado', 'Enviado', 'Entregado')),
  whatsapp_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_status on public.orders (status);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 5. TABLA DE CONFIGURACIÓN DE LA TIENDA (WHATSAPP Y SEGURIDAD ADMIN)
-- ============================================================================
create table if not exists public.store_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_store_settings_updated_at on public.store_settings;
create trigger trg_store_settings_updated_at
  before update on public.store_settings
  for each row execute function public.set_updated_at();

-- ============================================================================
-- 6. SIN RLS (DESACTIVADO EN TODAS LAS TABLAS)
-- ============================================================================
alter table public.categories disable row level security;
alter table public.products disable row level security;
alter table public.orders disable row level security;
alter table public.store_settings disable row level security;

grant all on table public.categories to anon, authenticated, service_role;
grant all on table public.products to anon, authenticated, service_role;
grant all on table public.orders to anon, authenticated, service_role;
grant all on table public.store_settings to anon, authenticated, service_role;

-- ============================================================================
-- 7. DATOS INICIALES: 7 CATEGORÍAS SUZUKI + WHATSAPP POR DEFECTO
-- ============================================================================
insert into public.categories (slug, name, short_name, description, image, subcategories, sort_order)
values
  (
    'aceites-y-lubricantes',
    'Aceites y Lubricantes',
    E'Aceites\ny Lubricantes',
    'Lubricantes sintéticos ECSTAR, refrigerantes y líquidos de freno aprobados para motores Suzuki.',
    '/src/assets/images/prod_filtro_aire_1795812473187.jpg',
    '["Aceite 4T Sintético","Aceite Semi-Sintético","Líquido de Frenos","Refrigerante"]'::jsonb,
    1
  ),
  (
    'frenos',
    'Frenos',
    'Frenos',
    'Pastillas sinterizadas, discos flotantes perforados y mangueras de alta precisión para frenado seguro.',
    '/src/assets/images/prod_pastillas_freno_1795812473475.jpg',
    '["Pastillas de Freno","Discos de Freno","Calipers y Kits"]'::jsonb,
    2
  ),
  (
    'encendido',
    'Encendido',
    'Encendido',
    'Bujías de iridio NGK, bobinas Denso y módulos CDI para un arranque inmediato y chispa constante.',
    '/src/assets/images/prod_filtro_aire_1795812473187.jpg',
    '["Bujías Iridium","Bobinas de Encendido","Estatores y Reguladores"]'::jsonb,
    3
  ),
  (
    'filtros',
    'Filtros',
    'Filtros',
    'Filtros de aire de alto flujo, filtros de aceite OEM y filtros de combustible que protegen tu motor.',
    '/src/assets/images/prod_filtro_aire_1795812473187.jpg',
    '["Filtros de Aire","Filtros de Aceite","Filtros de Combustible"]'::jsonb,
    4
  ),
  (
    'transmision',
    'Transmisión',
    'Transmisión',
    'Kits de arrastre reforzados, cadenas O-Ring / X-Ring D.I.D y discos de embrague de alto torque.',
    '/src/assets/images/prod_kit_arrastre_1795812474577.jpg',
    '["Kits de Arrastre","Cadenas Reforzadas","Discos de Embrague"]'::jsonb,
    5
  ),
  (
    'baterias',
    'Baterías',
    'Baterías',
    'Baterías AGM selladas y de gel libres de mantenimiento con alto poder de arranque en frío.',
    '/src/assets/images/prod_filtro_aire_1795812473187.jpg',
    '["Baterías AGM","Baterías de Litio","Cargadores"]'::jsonb,
    6
  ),
  (
    'iluminacion',
    'Iluminación',
    'Iluminación',
    'Faros LED de proyección, luces traseras integradas y direccionales secuenciales de alta visibilidad.',
    '/src/assets/images/prod_filtro_aire_1795812473187.jpg',
    '["Faros Delanteros LED","Stops Traseros","Direccionales"]'::jsonb,
    7
  )
on conflict (slug) do nothing;

insert into public.store_settings (key, value)
values ('whatsapp_number', '584123085281')
on conflict (key) do nothing;
