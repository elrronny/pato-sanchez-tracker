create type account_type as enum ('nomina', 'ahorro', 'efectivo', 'inversion');

create table accounts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  bank text,
  type account_type not null,
  last_four_digits text,
  responsibility_center_id uuid references financial_responsibility_centers(id),
  initial_balance numeric(14,2) not null default 0,
  last_reconciled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_accounts_updated_at
before update on accounts
for each row execute function set_updated_at();

create type card_type as enum ('credito', 'debito');

create table cards (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  bank text,
  type card_type not null default 'credito',
  last_four_digits text,
  credit_limit numeric(14,2),
  cut_off_day smallint check (cut_off_day between 1 and 31),
  payment_due_day smallint check (payment_due_day between 1 and 31),
  responsibility_center_id uuid references financial_responsibility_centers(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_cards_updated_at
before update on cards
for each row execute function set_updated_at();
