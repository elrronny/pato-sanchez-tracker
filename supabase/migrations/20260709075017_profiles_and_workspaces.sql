create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_initials text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_profiles_updated_at
before update on profiles
for each row execute function set_updated_at();

create type workspace_role as enum ('owner', 'viewer');

create table workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  owner_id uuid not null references auth.users(id),
  base_currency text not null default 'MXN',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger trg_workspaces_updated_at
before update on workspaces
for each row execute function set_updated_at();

create table workspace_members (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id),
  role workspace_role not null default 'viewer',
  created_at timestamptz not null default now(),
  unique (workspace_id, user_id)
);

create type invitation_type as enum ('viewer', 'independent');

create table invitations (
  id uuid primary key default gen_random_uuid(),
  invited_email text not null,
  invited_by uuid not null references auth.users(id),
  type invitation_type not null,
  workspace_id uuid references workspaces(id),
  accepted boolean not null default false,
  created_at timestamptz not null default now()
);
