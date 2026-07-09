-- Funciones auxiliares SECURITY DEFINER: evitan que una política de RLS
-- se dispare a sí misma al consultar workspace_members.
create or replace function is_workspace_member(ws_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from workspace_members
    where workspace_id = ws_id and user_id = auth.uid()
  );
$$;

create or replace function is_workspace_owner(ws_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from workspace_members
    where workspace_id = ws_id and user_id = auth.uid() and role = 'owner'
  );
$$;

create or replace function shares_workspace_with(other_user_id uuid)
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from workspace_members wm1
    join workspace_members wm2 on wm1.workspace_id = wm2.workspace_id
    where wm1.user_id = auth.uid() and wm2.user_id = other_user_id
  );
$$;

-- profiles
drop policy if exists "view own or shared-workspace profiles" on profiles;
create policy "view own or shared-workspace profiles" on profiles for select
  using (id = auth.uid() or shares_workspace_with(id));

-- workspaces
drop policy if exists "members can view their workspace" on workspaces;
drop policy if exists "owners can update their workspace" on workspaces;
create policy "members can view their workspace" on workspaces for select
  using (is_workspace_member(id));
create policy "owners can update their workspace" on workspaces for update
  using (is_workspace_owner(id));

-- workspace_members
drop policy if exists "members can view roster" on workspace_members;
drop policy if exists "owners can manage members" on workspace_members;
create policy "members can view roster" on workspace_members for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage members" on workspace_members for all
  using (is_workspace_owner(workspace_id));

-- financial_responsibility_centers
drop policy if exists "members can view" on financial_responsibility_centers;
drop policy if exists "owners can manage" on financial_responsibility_centers;
create policy "members can view" on financial_responsibility_centers for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on financial_responsibility_centers for all
  using (is_workspace_owner(workspace_id));

-- categories
drop policy if exists "members can view" on categories;
drop policy if exists "owners can manage" on categories;
create policy "members can view" on categories for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on categories for all
  using (is_workspace_owner(workspace_id));

-- accounts
drop policy if exists "members can view" on accounts;
drop policy if exists "owners can manage" on accounts;
create policy "members can view" on accounts for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on accounts for all
  using (is_workspace_owner(workspace_id));

-- cards
drop policy if exists "members can view" on cards;
drop policy if exists "owners can manage" on cards;
create policy "members can view" on cards for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on cards for all
  using (is_workspace_owner(workspace_id));

-- installment_purchases
drop policy if exists "members can view" on installment_purchases;
drop policy if exists "owners can manage" on installment_purchases;
create policy "members can view" on installment_purchases for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on installment_purchases for all
  using (is_workspace_owner(workspace_id));

-- partial_payments
drop policy if exists "members can view" on partial_payments;
drop policy if exists "owners can manage" on partial_payments;
create policy "members can view" on partial_payments for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on partial_payments for all
  using (is_workspace_owner(workspace_id));

-- transactions
drop policy if exists "members can view" on transactions;
drop policy if exists "owners can manage" on transactions;
create policy "members can view" on transactions for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on transactions for all
  using (is_workspace_owner(workspace_id));

-- budgets
drop policy if exists "members can view" on budgets;
drop policy if exists "owners can manage" on budgets;
create policy "members can view" on budgets for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on budgets for all
  using (is_workspace_owner(workspace_id));

-- alerts
drop policy if exists "members can view" on alerts;
drop policy if exists "owners can manage" on alerts;
create policy "members can view" on alerts for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on alerts for all
  using (is_workspace_owner(workspace_id));

-- receipts
drop policy if exists "members can view" on receipts;
drop policy if exists "owners can manage" on receipts;
create policy "members can view" on receipts for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on receipts for all
  using (is_workspace_owner(workspace_id));

-- recurring_commitments
drop policy if exists "members can view" on recurring_commitments;
drop policy if exists "owners can manage" on recurring_commitments;
create policy "members can view" on recurring_commitments for select
  using (is_workspace_member(workspace_id));
create policy "owners can manage" on recurring_commitments for all
  using (is_workspace_owner(workspace_id));

-- storage.objects (bucket "receipts")
drop policy if exists "workspace members can view receipts" on storage.objects;
drop policy if exists "workspace owners can upload receipts" on storage.objects;
drop policy if exists "workspace owners can delete receipts" on storage.objects;

create policy "workspace members can view receipts"
on storage.objects for select
using (
  bucket_id = 'receipts'
  and is_workspace_member((storage.foldername(name))[1]::uuid)
);

create policy "workspace owners can upload receipts"
on storage.objects for insert
with check (
  bucket_id = 'receipts'
  and is_workspace_owner((storage.foldername(name))[1]::uuid)
);

create policy "workspace owners can delete receipts"
on storage.objects for delete
using (
  bucket_id = 'receipts'
  and is_workspace_owner((storage.foldername(name))[1]::uuid)
);
