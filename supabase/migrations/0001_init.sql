-- ──────────────────────────────────────────────────────────────────────────
-- Rudy's Auto Repair OS — Core Schema (v1)
--
-- Architected for multi-location operation (3+ locations), 10,000+ customers,
-- and 50,000+ repair orders without major rewrites. Every customer-facing
-- table carries a location_id so the same database can serve a multi-shop
-- group or a future SaaS tenant model.
-- ──────────────────────────────────────────────────────────────────────────

create extension if not exists "pgcrypto";

-- ── Enums ──────────────────────────────────────────────────────────────────
do $$ begin
  create type appointment_status as enum (
    'new', 'contacted', 'scheduled', 'completed', 'no_show', 'canceled'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type repair_status as enum (
    'intake', 'diagnosing', 'estimate_ready', 'waiting_approval', 'approved',
    'in_progress', 'waiting_parts', 'completed', 'picked_up', 'canceled'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type line_item_type as enum ('labor', 'part', 'fee');
exception when duplicate_object then null; end $$;

do $$ begin
  create type review_status as enum ('pending', 'sent', 'clicked', 'reviewed', 'skipped');
exception when duplicate_object then null; end $$;

do $$ begin
  create type reminder_status as enum ('upcoming', 'due', 'overdue', 'completed', 'dismissed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type notify_channel as enum ('email', 'sms');
exception when duplicate_object then null; end $$;

-- ── Helper: updated_at trigger ──────────────────────────────────────────────
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ── locations ───────────────────────────────────────────────────────────────
create table if not exists locations (
  id           text primary key,
  name         text not null,
  street       text,
  city         text,
  state        text,
  zip          text,
  phone        text,
  email        text,
  timezone     text default 'America/New_York',
  is_active     boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ── customers ───────────────────────────────────────────────────────────────
create table if not exists customers (
  id           uuid primary key default gen_random_uuid(),
  location_id  text not null references locations(id) on delete restrict,
  first_name   text not null,
  last_name    text not null,
  phone        text,
  email        text,
  marketing_opt_in boolean not null default false,
  notes        text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists idx_customers_location on customers(location_id);
create index if not exists idx_customers_phone on customers(phone);
create index if not exists idx_customers_email on customers(email);
create index if not exists idx_customers_name on customers(last_name, first_name);

-- ── vehicles ────────────────────────────────────────────────────────────────
create table if not exists vehicles (
  id           uuid primary key default gen_random_uuid(),
  location_id  text not null references locations(id) on delete restrict,
  customer_id  uuid references customers(id) on delete set null,
  year         int,
  make         text,
  model        text,
  trim         text,
  vin          text,
  plate        text,
  mileage      int,
  color        text,
  notes        text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists idx_vehicles_customer on vehicles(customer_id);
create index if not exists idx_vehicles_location on vehicles(location_id);
create index if not exists idx_vehicles_vin on vehicles(vin);
create index if not exists idx_vehicles_plate on vehicles(plate);

-- ── appointment_requests ────────────────────────────────────────────────────
create table if not exists appointment_requests (
  id              uuid primary key default gen_random_uuid(),
  location_id     text not null references locations(id) on delete restrict,
  customer_id     uuid references customers(id) on delete set null,
  vehicle_id      uuid references vehicles(id) on delete set null,
  first_name      text not null,
  last_name       text not null,
  phone           text not null,
  email           text,
  vehicle_year    int,
  vehicle_make    text,
  vehicle_model   text,
  mileage         int,
  service_slug    text,
  service_needed  text,
  issue_description text,
  preferred_date  date,
  preferred_time  text,
  drivable        boolean,
  needs_towing    boolean,
  consent         boolean not null default false,
  status          appointment_status not null default 'new',
  source          text,
  utm             jsonb,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists idx_appt_location_status on appointment_requests(location_id, status);
create index if not exists idx_appt_created on appointment_requests(created_at desc);

-- ── repair_orders ───────────────────────────────────────────────────────────
create table if not exists repair_orders (
  id              uuid primary key default gen_random_uuid(),
  location_id     text not null references locations(id) on delete restrict,
  ro_number       serial,
  customer_id     uuid references customers(id) on delete set null,
  vehicle_id      uuid references vehicles(id) on delete set null,
  appointment_id  uuid references appointment_requests(id) on delete set null,
  status          repair_status not null default 'intake',
  complaint       text,
  diagnosis       text,
  customer_notes  text,
  internal_notes  text,
  mileage_in      int,
  status_token    text not null default encode(gen_random_bytes(16), 'hex'),
  promised_at     timestamptz,
  completed_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create unique index if not exists idx_ro_status_token on repair_orders(status_token);
create index if not exists idx_ro_location_status on repair_orders(location_id, status);
create index if not exists idx_ro_customer on repair_orders(customer_id);
create index if not exists idx_ro_vehicle on repair_orders(vehicle_id);
create index if not exists idx_ro_created on repair_orders(created_at desc);

-- ── repair_order_items (estimate line items) ────────────────────────────────
create table if not exists repair_order_items (
  id              uuid primary key default gen_random_uuid(),
  repair_order_id uuid not null references repair_orders(id) on delete cascade,
  type            line_item_type not null default 'labor',
  description     text not null,
  quantity        numeric(10,2) not null default 1,
  unit_price      numeric(10,2) not null default 0,
  approved        boolean,
  position        int not null default 0,
  created_at      timestamptz not null default now()
);
create index if not exists idx_roi_ro on repair_order_items(repair_order_id);

-- ── status_updates (timeline events, customer-visible flag) ──────────────────
create table if not exists status_updates (
  id              uuid primary key default gen_random_uuid(),
  repair_order_id uuid not null references repair_orders(id) on delete cascade,
  status          repair_status,
  message         text not null,
  customer_visible boolean not null default true,
  created_by      text,
  created_at      timestamptz not null default now()
);
create index if not exists idx_su_ro on status_updates(repair_order_id, created_at desc);

-- ── review_requests ─────────────────────────────────────────────────────────
create table if not exists review_requests (
  id              uuid primary key default gen_random_uuid(),
  location_id     text not null references locations(id) on delete restrict,
  customer_id     uuid references customers(id) on delete set null,
  repair_order_id uuid references repair_orders(id) on delete set null,
  channel         notify_channel not null default 'email',
  status          review_status not null default 'pending',
  sent_at         timestamptz,
  clicked_at      timestamptz,
  reviewed_at     timestamptz,
  external_id     text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists idx_rr_location_status on review_requests(location_id, status);
create index if not exists idx_rr_customer on review_requests(customer_id);

-- ── maintenance_templates ───────────────────────────────────────────────────
create table if not exists maintenance_templates (
  id              uuid primary key default gen_random_uuid(),
  name            text not null,
  service_slug    text,
  interval_miles  int,
  interval_days   int,
  description     text,
  is_active        boolean not null default true,
  created_at      timestamptz not null default now()
);

-- ── maintenance_reminders ───────────────────────────────────────────────────
create table if not exists maintenance_reminders (
  id              uuid primary key default gen_random_uuid(),
  location_id     text not null references locations(id) on delete restrict,
  customer_id     uuid references customers(id) on delete set null,
  vehicle_id      uuid references vehicles(id) on delete set null,
  template_id     uuid references maintenance_templates(id) on delete set null,
  title           text not null,
  due_date        date,
  due_mileage     int,
  status          reminder_status not null default 'upcoming',
  last_notified_at timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists idx_mr_location_status on maintenance_reminders(location_id, status);
create index if not exists idx_mr_due on maintenance_reminders(due_date);
create index if not exists idx_mr_vehicle on maintenance_reminders(vehicle_id);

-- ── lead_events (attribution / funnel analytics) ────────────────────────────
create table if not exists lead_events (
  id              uuid primary key default gen_random_uuid(),
  location_id     text references locations(id) on delete set null,
  appointment_id  uuid references appointment_requests(id) on delete set null,
  customer_id     uuid references customers(id) on delete set null,
  event_type      text not null,
  source          text,
  medium          text,
  campaign        text,
  metadata        jsonb,
  created_at      timestamptz not null default now()
);
create index if not exists idx_le_type_created on lead_events(event_type, created_at desc);

-- ── attachments (photos / videos for ROs, vehicles, appointments) ───────────
create table if not exists attachments (
  id              uuid primary key default gen_random_uuid(),
  owner_type      text not null, -- 'repair_order' | 'vehicle' | 'appointment'
  owner_id        uuid not null,
  url             text not null,
  kind            text, -- 'image' | 'video'
  customer_visible boolean not null default false,
  caption         text,
  created_at      timestamptz not null default now()
);
create index if not exists idx_att_owner on attachments(owner_type, owner_id);

-- ── updated_at triggers ─────────────────────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array[
    'locations','customers','vehicles','appointment_requests','repair_orders',
    'review_requests','maintenance_reminders'
  ] loop
    execute format(
      'drop trigger if exists trg_%1$s_updated on %1$s;
       create trigger trg_%1$s_updated before update on %1$s
       for each row execute function set_updated_at();', t);
  end loop;
end $$;

-- ── Seed the home location ──────────────────────────────────────────────────
insert into locations (id, name, street, city, state, zip)
values ('rudys-clifton', 'Rudy''s Auto Repair', '264 Clifton Ave', 'Clifton', 'NJ', '07011')
on conflict (id) do nothing;
