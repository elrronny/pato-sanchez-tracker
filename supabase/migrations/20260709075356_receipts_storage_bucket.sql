insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('receipts', 'receipts', false, 10485760, array['image/jpeg','image/png','image/webp','image/heic'])
on conflict (id) do nothing;

create policy "workspace members can view receipts"
on storage.objects for select
using (
  bucket_id = 'receipts'
  and (storage.foldername(name))[1]::uuid in (
    select workspace_id from workspace_members where user_id = auth.uid()
  )
);

create policy "workspace owners can upload receipts"
on storage.objects for insert
with check (
  bucket_id = 'receipts'
  and (storage.foldername(name))[1]::uuid in (
    select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'
  )
);

create policy "workspace owners can delete receipts"
on storage.objects for delete
using (
  bucket_id = 'receipts'
  and (storage.foldername(name))[1]::uuid in (
    select workspace_id from workspace_members where user_id = auth.uid() and role = 'owner'
  )
);
