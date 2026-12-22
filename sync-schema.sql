-- Run once in the SQL Editor of your own FREE Supabase project.
-- No anonymous access, no service role key on the client.
-- Safe to rerun: existing learning records are never dropped or rewritten.
begin;

create table if not exists public.academy_events (
  seq bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_id text not null check (length(event_id) between 16 and 64),
  payload jsonb not null,
  unique(user_id,event_id)
);
create index if not exists academy_events_user_seq on public.academy_events(user_id,seq);
alter table public.academy_events enable row level security;
revoke all on public.academy_events from public, anon, authenticated;
grant select on public.academy_events to authenticated;
-- Do not silently leave other, potentially permissive policies in place.
-- If this error occurs, inspect the existing policy before changing it.
do $$
begin
  if exists (
    select 1 from pg_catalog.pg_policies
    where schemaname = 'public' and tablename = 'academy_events'
      and policyname <> 'academy own events'
  ) then raise exception 'Unexpected existing academy_events policy; inspect before installing'; end if;
end;
$$;
drop policy if exists "academy own events" on public.academy_events;
create policy "academy own events" on public.academy_events
  for select to authenticated using ((select auth.uid()) = user_id);

-- Serialize inserts within each account so the sequence cursor cannot miss a late commit.
-- The caller can never set user_id. Repeated uploads of the same event are idempotent.
create or replace function public.academy_submit_events(batch jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare item jsonb; who uuid := auth.uid();
begin
  if who is null then raise exception 'Authentication required'; end if;
  if jsonb_typeof(batch) is distinct from 'array' then
    raise exception 'Expected event array';
  end if;
  if jsonb_array_length(batch) > 20 then raise exception 'Maximum 20 events'; end if;
  if pg_column_size(batch) > 20000000 then raise exception 'Batch too large'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(who::text, 0));
  for item in select value from jsonb_array_elements(batch) loop
    if jsonb_typeof(item) is distinct from 'object'
      or coalesce(item->>'kind','') not in ('baseline','patch')
      or coalesce(item->>'id','') !~ '^[a-fA-F0-9-]{16,64}$'
      or jsonb_typeof(item->'clock') is distinct from 'number'
      or jsonb_typeof(item->'at') is distinct from 'number'
      or jsonb_typeof(item->'data') is distinct from 'object'
      or pg_column_size(item) > 10000000 then
      raise exception 'Invalid event';
    end if;
    if (item->>'clock')::numeric < 1
      or (item->>'clock')::numeric > 9007199254740991
      or (item->>'clock')::numeric <> trunc((item->>'clock')::numeric) then
      raise exception 'Invalid event clock';
    end if;
    insert into public.academy_events(user_id,event_id,payload)
    values(who,item->>'id',item) on conflict(user_id,event_id) do nothing;
    -- Retries of the very same event are safe; a conflicting payload is not.
    if not found and exists (
      select 1 from public.academy_events e
      where e.user_id = who and e.event_id = item->>'id' and e.payload <> item
    ) then raise exception 'Event ID already exists with a different payload'; end if;
  end loop;
end;
$$;
revoke all on function public.academy_submit_events(jsonb) from public, anon, authenticated;
grant execute on function public.academy_submit_events(jsonb) to authenticated;

commit;

-- Read-only confirmation: every column in this one result row should be true.
select
  (select relrowsecurity from pg_catalog.pg_class where oid = 'public.academy_events'::regclass) as rls_enabled,
  not has_table_privilege('anon','public.academy_events','SELECT') as anonymous_read_blocked,
  not has_table_privilege('authenticated','public.academy_events','INSERT,UPDATE,DELETE') as direct_writes_blocked,
  has_table_privilege('authenticated','public.academy_events','SELECT') as signed_in_select_allowed,
  not has_function_privilege('anon','public.academy_submit_events(jsonb)','EXECUTE') as anonymous_rpc_blocked,
  has_function_privilege('authenticated','public.academy_submit_events(jsonb)','EXECUTE') as signed_in_rpc_allowed;
