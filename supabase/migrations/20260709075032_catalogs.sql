create type responsibility_type as enum ('persona', 'empresa', 'cliente', 'proyecto', 'organizacion');

create table financial_responsibility_centers (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  type responsibility_type not null default 'persona',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_frc_updated_at
before update on financial_responsibility_centers
for each row execute function set_updated_at();

create table categories (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  parent_category_id uuid references categories(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_categories_updated_at
before update on categories
for each row execute function set_updated_at();
