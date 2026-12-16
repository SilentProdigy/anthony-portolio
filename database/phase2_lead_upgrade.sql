-- Optional additive installation script. Run ONLY on the dedicated portfolio Supabase database
-- after portfolio_leads_setup.sql. Review existing grants and schema before executing.
begin;
alter table public.portfolio_leads
  add column if not exists services text[] not null default '{}',
  add column if not exists budget text,
  add column if not exists timeline text,
  add column if not exists project_type text,
  add column if not exists crm_status text not null default 'skipped' check (crm_status in ('pending','sent','failed','skipped'));
alter table public.portfolio_leads enable row level security;
revoke all on public.portfolio_leads from public, anon, authenticated;
grant select, insert, update on public.portfolio_leads to service_role;
create table if not exists public.portfolio_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event text not null check (event in ('page_view','contact_click','form_start','booking_click')),
  source_path text not null check (length(source_path)<=350)
);
alter table public.portfolio_events enable row level security;
revoke all on public.portfolio_events from public, anon, authenticated;
grant select, insert on public.portfolio_events to service_role;
create index if not exists portfolio_events_created_at_idx on public.portfolio_events(created_at desc);
commit;
-- Verify RLS and grants. Do not enable structured storage or analytics until this succeeds.
select relname,relrowsecurity from pg_class where oid in ('public.portfolio_events'::regclass,'public.portfolio_leads'::regclass);
select table_name,grantee,privilege_type from information_schema.table_privileges where table_schema='public' and table_name in ('portfolio_events','portfolio_leads') order by table_name,grantee;
