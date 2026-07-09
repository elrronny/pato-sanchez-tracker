create table installment_purchases (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  card_id uuid not null references cards(id),
  description text not null,
  total_amount numeric(14,2) not null,
  installment_count smallint not null check (installment_count > 0),
  installment_amount numeric(14,2) not null,
  first_payment_date date not null,
  responsibility_center_id uuid references financial_responsibility_centers(id),
  status text not null default 'activa' check (status in ('activa','liquidada')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_installment_purchases_updated_at
before update on installment_purchases
for each row execute function set_updated_at();

create table partial_payments (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  description text not null,
  total_amount numeric(14,2) not null,
  paid_amount numeric(14,2) not null default 0,
  responsibility_center_id uuid references financial_responsibility_centers(id),
  due_date date,
  status text not null default 'pendiente' check (status in ('pendiente','parcial','pagado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_partial_payments_updated_at
before update on partial_payments
for each row execute function set_updated_at();
