-- Installation script: dedicated portfolio Supabase project only.
-- Prerequisites: portfolio_leads_setup.sql and phase2_lead_upgrade.sql.
begin;
alter table public.portfolio_leads add column if not exists pipeline_stage text;
update public.portfolio_leads set pipeline_stage=case status when 'closed' then 'lost' else status end where pipeline_stage is null;
alter table public.portfolio_leads alter column pipeline_stage set default 'new', alter column pipeline_stage set not null;
do $$ begin
  if not exists(select 1 from pg_constraint where conname='portfolio_leads_pipeline_stage_check' and conrelid='public.portfolio_leads'::regclass) then
    alter table public.portfolio_leads add constraint portfolio_leads_pipeline_stage_check check(pipeline_stage in ('new','contacted','qualified','proposal','won','lost','spam'));
  end if;
end $$;
create index if not exists portfolio_leads_pipeline_idx on public.portfolio_leads(pipeline_stage,created_at desc);
create table if not exists public.portfolio_lead_notes (
 id uuid primary key default gen_random_uuid(),lead_id uuid not null references public.portfolio_leads(id) on delete cascade,
 note text not null check(length(note) between 1 and 2000),created_at timestamptz not null default now()
);
create table if not exists public.portfolio_lead_activity (
 id uuid primary key default gen_random_uuid(),lead_id uuid not null references public.portfolio_leads(id) on delete cascade,
 old_stage text,new_stage text not null,created_at timestamptz not null default now()
);
create table if not exists public.portfolio_tasks (
 id uuid primary key default gen_random_uuid(),lead_id uuid references public.portfolio_leads(id) on delete cascade,
 title text not null check(length(title) between 1 and 200),due_date date not null,done boolean not null default false,created_at timestamptz not null default now()
);
create table if not exists public.portfolio_cms (
 key text primary key check(length(key) between 1 and 150),draft_text text check(length(draft_text) between 1 and 2000),
 published_text text check(length(published_text) between 1 and 2000),updated_at timestamptz not null default now()
);
create index if not exists portfolio_notes_lead_idx on public.portfolio_lead_notes(lead_id,created_at desc);
create index if not exists portfolio_activity_lead_idx on public.portfolio_lead_activity(lead_id,created_at desc);
create index if not exists portfolio_tasks_due_idx on public.portfolio_tasks(done,due_date);
alter table public.portfolio_lead_notes enable row level security;
alter table public.portfolio_lead_activity enable row level security;
alter table public.portfolio_tasks enable row level security;
alter table public.portfolio_cms enable row level security;
revoke all on public.portfolio_lead_notes,public.portfolio_lead_activity,public.portfolio_tasks,public.portfolio_cms from public,anon,authenticated;
grant select,insert on public.portfolio_lead_notes,public.portfolio_lead_activity to service_role;
grant select,insert,update on public.portfolio_tasks,public.portfolio_cms to service_role;
create or replace function public.portfolio_log_stage() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.pipeline_stage is distinct from new.pipeline_stage then
  insert into public.portfolio_lead_activity(lead_id,old_stage,new_stage) values(new.id,old.pipeline_stage,new.pipeline_stage);
 end if;
 return new;
end; $$;
revoke all on function public.portfolio_log_stage() from public,anon,authenticated;
grant execute on function public.portfolio_log_stage() to service_role;
drop trigger if exists portfolio_stage_changed on public.portfolio_leads;
create trigger portfolio_stage_changed after update of pipeline_stage on public.portfolio_leads for each row execute function public.portfolio_log_stage();
create or replace function public.portfolio_admin_summary() returns jsonb language sql stable security invoker set search_path='' as $$
 select jsonb_build_object(
 'total',(select count(*) from public.portfolio_leads),
 'stages',coalesce((select jsonb_object_agg(pipeline_stage,n) from (select pipeline_stage,count(*) n from public.portfolio_leads group by pipeline_stage) s),'{}'::jsonb),
 'services',coalesce((select jsonb_object_agg(solution,n) from (select solution,count(*) n from public.portfolio_leads where pipeline_stage<>'spam' group by solution) s),'{}'::jsonb),
 'events',coalesce((select jsonb_object_agg(event,n) from (select event,count(*) n from public.portfolio_events where created_at>=now()-interval '30 days' group by event) s),'{}'::jsonb),
 'inquiries30',(select count(*) from public.portfolio_leads where created_at>=now()-interval '30 days' and pipeline_stage<>'spam'),
 'sources',coalesce((select jsonb_agg(to_jsonb(s)) from (select source_path,count(*) n from public.portfolio_leads where created_at>=now()-interval '30 days' and pipeline_stage<>'spam' group by source_path order by n desc limit 15) s),'[]'::jsonb),
 'openTasks',(select count(*) from public.portfolio_tasks where not done),
 'delivery',jsonb_build_object('email_failed',(select count(*) from public.portfolio_leads where notification_status='failed' or acknowledgement_status='failed'),'crm_failed',(select count(*) from public.portfolio_leads where crm_status='failed'),'crm_pending',(select count(*) from public.portfolio_leads where crm_status='pending'))
 ); $$;
revoke all on function public.portfolio_admin_summary() from public,anon,authenticated;
grant execute on function public.portfolio_admin_summary() to service_role;
commit;
-- Review RLS/grants and run security advisors before activating admin.
select relname,relrowsecurity from pg_class where relname in ('portfolio_leads','portfolio_lead_notes','portfolio_lead_activity','portfolio_tasks','portfolio_cms','portfolio_events');
select grantee,table_name,privilege_type from information_schema.table_privileges where table_schema='public' and table_name in ('portfolio_leads','portfolio_lead_notes','portfolio_lead_activity','portfolio_tasks','portfolio_cms','portfolio_events') order by table_name,grantee;
