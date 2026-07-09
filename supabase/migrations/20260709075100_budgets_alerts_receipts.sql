create table budgets (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  category_id uuid not null references categories(id),
  period_month date not null,
  amount numeric(14,2) not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, category_id, period_month)
);

create trigger trg_budgets_updated_at
before update on budgets
for each row execute function set_updated_at();

create table alerts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  type text not null check (type in ('limite_tarjeta','presupuesto_excedido','pago_proximo','compromiso')),
  message text not null,
  severity text not null default 'info' check (severity in ('info','warning','critical')),
  read_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table receipts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  transaction_id uuid references transactions(id) on delete set null,
  storage_path text not null,
  uploaded_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);
