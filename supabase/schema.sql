create extension if not exists pgcrypto;

create table if not exists companies (
  id bigserial primary key,
  name text not null,
  industry text not null,
  subscription_plan text not null default 'enterprise',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists facilities (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  name text not null,
  code text not null unique,
  city text not null,
  country text not null,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists users (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  facility_id bigint references facilities(id) on delete set null,
  auth_user_id uuid unique,
  full_name text not null,
  email text not null unique,
  role text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists warehouses (
  id bigserial primary key,
  facility_id bigint not null references facilities(id) on delete cascade,
  code text not null unique,
  name text not null,
  warehouse_location text not null,
  capacity integer not null default 0,
  city text,
  manager_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists products (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  sku text not null unique,
  name text not null,
  category text not null,
  uom text not null default 'EA',
  unit_cost numeric(12, 2) not null default 0,
  sales_price numeric(12, 2) not null default 0,
  reorder_point integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists bill_of_materials (
  id bigserial primary key,
  product_id bigint not null references products(id) on delete cascade,
  component_product_id bigint not null references products(id) on delete cascade,
  quantity_per numeric(12, 3) not null,
  scrap_factor numeric(5, 2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists inventory (
  id bigserial primary key,
  product_id bigint not null references products(id) on delete cascade,
  warehouse_id bigint not null references warehouses(id) on delete cascade,
  quantity_on_hand integer not null default 0,
  quantity_reserved integer not null default 0,
  safety_stock integer not null default 0,
  stock_quantity integer,
  reorder_level integer,
  last_counted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, warehouse_id)
);

alter table if exists warehouses add column if not exists city text;
alter table if exists warehouses add column if not exists manager_name text;

alter table if exists inventory add column if not exists stock_quantity integer;
alter table if exists inventory add column if not exists reorder_level integer;

create table if not exists suppliers (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  code text not null unique,
  name text not null,
  contact_name text,
  email text,
  phone text,
  rating numeric(3, 2) not null default 0,
  on_time_rate numeric(5, 2) not null default 0,
  lead_time_days integer not null default 0,
  status text not null default 'standard',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists customers (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  code text not null unique,
  name text not null,
  segment text not null,
  region text not null,
  email text,
  phone text,
  payment_terms text not null default 'Net 30',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists purchase_orders (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  facility_id bigint not null references facilities(id) on delete cascade,
  supplier_id bigint not null references suppliers(id) on delete restrict,
  po_number text not null unique,
  status text not null,
  order_date date not null,
  expected_date date,
  total_amount numeric(12, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists sales_orders (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  facility_id bigint not null references facilities(id) on delete cascade,
  customer_id bigint not null references customers(id) on delete restrict,
  so_number text not null unique,
  status text not null,
  order_date date not null,
  promised_date date,
  total_amount numeric(12, 2) not null default 0,
  fulfillment_percent numeric(5, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists machines (
  id bigserial primary key,
  facility_id bigint not null references facilities(id) on delete cascade,
  code text not null unique,
  name text not null,
  work_center text not null,
  status text not null,
  utilization numeric(5, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists work_orders (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  facility_id bigint not null references facilities(id) on delete cascade,
  product_id bigint not null references products(id) on delete restrict,
  machine_id bigint references machines(id) on delete set null,
  wo_number text not null unique,
  quantity integer not null,
  start_date date not null,
  due_date date,
  status text not null,
  efficiency numeric(5, 2) not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists quality_inspections (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  facility_id bigint not null references facilities(id) on delete cascade,
  product_id bigint not null references products(id) on delete restrict,
  work_order_id bigint references work_orders(id) on delete set null,
  batch text not null,
  inspection_status text not null,
  defects integer not null default 0,
  inspected_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists transactions (
  id bigserial primary key,
  company_id bigint not null references companies(id) on delete cascade,
  facility_id bigint not null references facilities(id) on delete cascade,
  transaction_type text not null,
  reference_type text not null,
  reference_id bigint,
  quantity integer,
  amount numeric(12, 2) not null default 0,
  transaction_date date not null,
  notes text,
  created_at timestamptz not null default now()
);

create index if not exists idx_facilities_company on facilities(company_id);
create index if not exists idx_products_company on products(company_id);
create index if not exists idx_inventory_product on inventory(product_id);
create index if not exists idx_purchase_orders_supplier on purchase_orders(supplier_id);
create index if not exists idx_sales_orders_customer on sales_orders(customer_id);
create index if not exists idx_work_orders_product on work_orders(product_id);
create index if not exists idx_quality_product on quality_inspections(product_id);
create index if not exists idx_transactions_company on transactions(company_id);
