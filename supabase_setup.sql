-- Fauna: shared AI-channel flags and animal requests (paste into Supabase SQL Editor, Run)

create table if not exists ai_flags (
  channel_id text not null check (char_length(channel_id) between 10 and 40),
  device     text not null check (char_length(device) between 8 and 64),
  created_at timestamptz not null default now(),
  primary key (channel_id, device)
);
alter table ai_flags enable row level security;
drop policy if exists "anon can flag" on ai_flags;
create policy "anon can flag" on ai_flags for insert to anon with check (true);

-- Channels flagged from 2+ devices are banned for everyone (raise the 2 to be stricter about abuse)
create or replace view ai_banned as
  select channel_id from ai_flags group by channel_id having count(*) >= 2;
grant select on ai_banned to anon;

-- Animals people searched for that aren't in the library yet; the daily build searches these first
create table if not exists requests (
  name       text not null check (name ~ '^[a-z][a-z'' -]{1,39}$'),
  device     text not null check (char_length(device) between 8 and 64),
  created_at timestamptz not null default now(),
  primary key (name, device)
);
alter table requests enable row level security;
drop policy if exists "anon can request" on requests;
create policy "anon can request" on requests for insert to anon with check (true);

create or replace view requested as
  select name, count(*) as n from requests
  where created_at > now() - interval '30 days'
  group by name order by n desc;
grant select on requested to anon;
