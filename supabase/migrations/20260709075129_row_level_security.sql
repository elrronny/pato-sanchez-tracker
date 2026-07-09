alter table profiles enable row level security;
alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table invitations enable row level security;
alter table financial_responsibility_centers enable row level security;
alter table categories enable row level security;
alter table accounts enable row level security;
alter table cards enable row level security;
alter table installment_purchases enable row level security;
alter table partial_payments enable row level security;
alter table transactions enable row level security;
alter table budgets enable row level security;
alter table alerts enable row level security;
alter table receipts enable row level security;
alter table recurring_commitments enable row level security;
alter table notification_preferences enable row level security;

-- profiles
create policy "view own or shared-workspace profiles" on profiles for select
  using (
    id = auth.uid()
    or id in (
      select wm2.user_id from workspace_members wm1
      join workspace_members wm2 on wm1.workspace_id = wm2.workspace_id
      where wm1.user_id = auth.uid()
    )
  );
create policy "update own profile" on profiles for update using (id = auth.uid());

-- workspaces
create policy "members can view their workspace" on workspaces for select
  using (id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can update their workspace" on workspaces for update
  using (id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- workspace_members
create policy "members can view roster" on workspace_members for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage members" on workspace_members for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- financial_responsibility_centers
create policy "members can view" on financial_responsibility_centers for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on financial_responsibility_centers for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- categories
create policy "members can view" on categories for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on categories for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- accounts
create policy "members can view" on accounts for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on accounts for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- cards
create policy "members can view" on cards for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on cards for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- installment_purchases
create policy "members can view" on installment_purchases for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on installment_purchases for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- partial_payments
create policy "members can view" on partial_payments for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on partial_payments for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- transactions
create policy "members can view" on transactions for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on transactions for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- budgets
create policy "members can view" on budgets for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on budgets for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- alerts
create policy "members can view" on alerts for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on alerts for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- receipts
create policy "members can view" on receipts for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on receipts for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- recurring_commitments
create policy "members can view" on recurring_commitments for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));
create policy "owners can manage" on recurring_commitments for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'));

-- notification_preferences: cada quien ve y edita solo la suya
create policy "user manages own preferences" on notification_preferences for all
  using (user_id = auth.uid());
