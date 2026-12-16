-- Read-only aggregate reports for the owner. Run in the dedicated SQL editor.
-- Events are rate-limited and optional; they represent event counts, not unique people.
select date_trunc('day',created_at) as day,event,count(*) from public.portfolio_events where created_at>=now()-interval '30 days' group by 1,2 order by 1 desc,2;
select date_trunc('day',created_at) as day,count(*) as saved_inquiries from public.portfolio_leads where created_at>=now()-interval '30 days' and status<>'spam' group by 1 order by 1 desc;
select solution,count(*) as inquiries from public.portfolio_leads where created_at>=now()-interval '30 days' and status<>'spam' group by 1 order by 2 desc;
select source_path,count(*) as inquiries from public.portfolio_leads where created_at>=now()-interval '30 days' and status<>'spam' group by 1 order by 2 desc;
select crm_status,notification_status,acknowledgement_status,count(*) from public.portfolio_leads group by 1,2,3;
