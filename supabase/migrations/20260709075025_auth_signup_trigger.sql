create or replace function handle_new_user()
returns trigger as $$
declare
  pending invitations%rowtype;
  new_workspace_id uuid;
  display_name text;
begin
  display_name := coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1));

  insert into profiles (id, full_name)
  values (new.id, display_name);

  select * into pending from invitations
  where invited_email = new.email and accepted = false
  order by created_at desc
  limit 1;

  if pending.id is not null and pending.type = 'viewer' then
    insert into workspace_members (workspace_id, user_id, role)
    values (pending.workspace_id, new.id, 'viewer');
    update invitations set accepted = true where id = pending.id;
  else
    insert into workspaces (name, owner_id)
    values (display_name || ' — Espacio financiero', new.id)
    returning id into new_workspace_id;

    insert into workspace_members (workspace_id, user_id, role)
    values (new_workspace_id, new.id, 'owner');

    if pending.id is not null then
      update invitations set accepted = true where id = pending.id;
    end if;
  end if;

  return new;
end;
$$ language plpgsql security definer set search_path = public;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function handle_new_user();
