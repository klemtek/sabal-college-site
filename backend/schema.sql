-- Starting Postgres schema for the portal (Supabase-compatible).
create table counselors (
  id uuid primary key references auth.users,
  full_name text not null,
  is_founder boolean default false,
  weekly_hour_cap numeric default 30,
  revenue_share numeric default 0.50,     -- share of package revenue paid to counselor
  active boolean default true
);
create table households (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null,
  email text unique not null,
  membership_until date
);
create table household_users (household_id uuid references households, user_id uuid references auth.users, primary key (household_id, user_id));
create table students (
  id uuid primary key default gen_random_uuid(),
  household_id uuid references households not null,
  full_name text not null,
  grad_year int not null,
  high_school text
);
create table packages (
  key text primary key,                   -- ascent, summit, peak, elevation
  name text not null, price int not null, hours numeric not null, max_colleges int
);
insert into packages values
  ('ascent','Ascent',2000,8,4),('summit','Summit',6000,24,8),
  ('peak','Peak',9500,36,12),('elevation','Elevation',15000,60,15);
create table engagements (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students not null,
  package_key text references packages not null,
  counselor_id uuid references counselors not null,
  start_date date not null, end_date date,
  price_paid int not null, status text default 'active'
);
create table time_entries (
  id uuid primary key default gen_random_uuid(),
  engagement_id uuid references engagements not null,
  counselor_id uuid references counselors not null,
  worked_on date not null, hours numeric not null, kind text   -- meeting, research, review, messages
);
create table colleges_on_list (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students not null,
  college text not null, fit text, plan text, deadline date, status text
);
create table tasks (id uuid primary key default gen_random_uuid(), student_id uuid references students, title text not null, due date, done boolean default false);
create table messages (id uuid primary key default gen_random_uuid(), engagement_id uuid references engagements, author uuid references auth.users, body text not null, sent_at timestamptz default now());
-- Hours-used view drives the 75% check-in alert.
create view engagement_hours as
  select e.id, p.hours as budget, coalesce(sum(t.hours),0) as used,
         coalesce(sum(t.hours),0) / p.hours as pct
  from engagements e join packages p on p.key = e.package_key
  left join time_entries t on t.engagement_id = e.id group by e.id, p.hours;
-- Enable RLS on every table and add policies: families see rows for their household;
-- counselors see engagements assigned to them; founders see all.
