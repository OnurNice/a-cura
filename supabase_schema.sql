-- A-CURA Betreuungsdienst Wetzlar - Supabase Postgres Schema
-- Region: Frankfurt (eu-central-1) empfohlen für DSGVO

create table if not exists acura_employees (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_clients (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_tours (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_shifts (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_absences (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_payroll (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_notifications (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists acura_messages (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

-- Enable Row Level Security (für Live-Betrieb mit Supabase Auth weiter einschränken)
alter table acura_employees enable row level security;
alter table acura_clients enable row level security;
alter table acura_tours enable row level security;
alter table acura_shifts enable row level security;
alter table acura_absences enable row level security;
alter table acura_payroll enable row level security;
alter table acura_notifications enable row level security;
alter table acura_messages enable row level security;

-- Temporäre Policies für den schnellen Start (vor öffentlichem Produktivbetrieb auf Auth-Policies umstellen!)
create policy "allow_all_employees" on acura_employees for all using (true) with check (true);
create policy "allow_all_clients" on acura_clients for all using (true) with check (true);
create policy "allow_all_tours" on acura_tours for all using (true) with check (true);
create policy "allow_all_shifts" on acura_shifts for all using (true) with check (true);
create policy "allow_all_absences" on acura_absences for all using (true) with check (true);
create policy "allow_all_payroll" on acura_payroll for all using (true) with check (true);
create policy "allow_all_notifications" on acura_notifications for all using (true) with check (true);
create policy "allow_all_messages" on acura_messages for all using (true) with check (true);
