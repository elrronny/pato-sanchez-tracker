create table recurring_commitments (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  description text not null,
  amount numeric(14,2) not null,
  due_day smallint not null check (due_day between 1 and 31),
  category_id uuid references categories(id),
  responsibility_center_id uuid references financial_responsibility_centers(id),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_recurring_commitments_updated_at
before update on recurring_commitments
for each row execute function set_updated_at();

create table notification_preferences (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id),
  alert_limite_tarjeta boolean not null default true,
  recordatorio_pago boolean not null default true,
  resumen_semanal boolean not null default false,
  presupuesto_excedido boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);
