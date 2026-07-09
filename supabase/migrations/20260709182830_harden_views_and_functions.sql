-- Las vistas deben respetar el RLS de quien consulta, no del creador de la vista.
alter view account_balances set (security_invoker = on);
alter view card_balances set (security_invoker = on);

-- search_path fijo en la función que faltaba (buena práctica de seguridad).
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql set search_path = public;

-- Estas funciones solo deben usarlas las políticas de RLS para usuarios ya
-- autenticados, no el público anónimo.
revoke execute on function is_workspace_member(uuid) from anon;
revoke execute on function is_workspace_owner(uuid) from anon;
revoke execute on function shares_workspace_with(uuid) from anon;

-- handle_new_user solo debe dispararse como trigger de auth.users, nunca invocarse directo.
revoke execute on function handle_new_user() from anon, authenticated;
