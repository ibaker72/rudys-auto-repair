-- ──────────────────────────────────────────────────────────────────────────
-- Row Level Security
--
-- All tables are RLS-enabled with no public policies. Server-side access uses
-- the service role key (which bypasses RLS) from trusted server code only.
-- The customer status portal reads via a scoped server function using the
-- repair order's status_token, never via direct client access.
--
-- This locks down the data by default; add per-tenant/auth policies here when
-- customer or staff authentication is introduced.
-- ──────────────────────────────────────────────────────────────────────────

alter table locations              enable row level security;
alter table customers              enable row level security;
alter table vehicles               enable row level security;
alter table appointment_requests   enable row level security;
alter table repair_orders          enable row level security;
alter table repair_order_items     enable row level security;
alter table status_updates         enable row level security;
alter table review_requests        enable row level security;
alter table maintenance_templates  enable row level security;
alter table maintenance_reminders  enable row level security;
alter table lead_events            enable row level security;
alter table attachments            enable row level security;

-- Allow anonymous INSERT into appointment_requests + lead_events so the public
-- booking form can submit directly with the anon key if desired. All reads and
-- mutations of sensitive data remain service-role-only.
drop policy if exists anon_insert_appointments on appointment_requests;
create policy anon_insert_appointments on appointment_requests
  for insert to anon with check (true);

drop policy if exists anon_insert_lead_events on lead_events;
create policy anon_insert_lead_events on lead_events
  for insert to anon with check (true);
