create type transaction_type as enum ('ingreso', 'egreso', 'pago_tarjeta');

create table transactions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  type transaction_type not null,
  amount numeric(14,2) not null check (amount > 0),
  description text not null,
  transaction_date date not null,
  category_id uuid references categories(id),
  responsibility_center_id uuid references financial_responsibility_centers(id),
  account_id uuid references accounts(id),
  card_id uuid references cards(id),
  installment_purchase_id uuid references installment_purchases(id),
  partial_payment_id uuid references partial_payments(id),
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (type = 'pago_tarjeta' and account_id is not null and card_id is not null)
    or (type <> 'pago_tarjeta' and (account_id is not null or card_id is not null))
  )
);

create trigger trg_transactions_updated_at
before update on transactions
for each row execute function set_updated_at();

create index idx_transactions_workspace_date on transactions (workspace_id, transaction_date desc);
