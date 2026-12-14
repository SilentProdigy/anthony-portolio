-- Read-only checks. Execute in the dedicated portfolio database ONLY.
select c.relname, c.relrowsecurity, c.relforcerowsecurity from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname='public' and c.relname in ('portfolio_leads','portfolio_lead_rate_limits');
select grantee, table_name, privilege_type from information_schema.table_privileges where table_schema='public' and table_name in ('portfolio_leads','portfolio_lead_rate_limits') order by table_name,grantee,privilege_type;
select schemaname, tablename, policyname, roles, cmd from pg_policies where schemaname='public' and tablename in ('portfolio_leads','portfolio_lead_rate_limits');
select p.proname, p.prosecdef, has_function_privilege('anon',p.oid,'EXECUTE') as anon_execute, has_function_privilege('authenticated',p.oid,'EXECUTE') as authenticated_execute, has_function_privilege('service_role',p.oid,'EXECUTE') as service_execute from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname='claim_portfolio_lead_slot';
-- Expected: both RLS enabled, no public/anon/authenticated table grants; RPC invoker, anon/authenticated execute false, service execute true.
