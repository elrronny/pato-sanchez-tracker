-- El primer revoke no alcanzó porque Postgres otorga EXECUTE a PUBLIC por defecto
-- al crear una función. Hay que revocarlo de PUBLIC, y regresárselo solo a
-- "authenticated" en las funciones que sí necesitan usar las políticas de RLS.
revoke execute on function is_workspace_member(uuid) from public;
revoke execute on function is_workspace_owner(uuid) from public;
revoke execute on function shares_workspace_with(uuid) from public;
grant execute on function is_workspace_member(uuid) to authenticated;
grant execute on function is_workspace_owner(uuid) to authenticated;
grant execute on function shares_workspace_with(uuid) to authenticated;

revoke execute on function handle_new_user() from public;
