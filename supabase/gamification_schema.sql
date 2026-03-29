
-- Streak Freeze & Shield Items
create table if not exists user_inventory (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  item_type text not null, -- 'streak_shield', 'xp_booster'
  quantity int default 0,
  created_at timestamp with time zone default now(),
  unique(user_id, item_type)
);

-- XP Booster Events
create table if not exists xp_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  multiplier float default 2.0,
  starts_at timestamp with time zone not null,
  ends_at timestamp with time zone not null,
  created_at timestamp with time zone default now()
);

-- Badge System
create table if not exists badges (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  icon text, -- Emoji or lucide icon name
  tier text check (tier in ('bronze', 'silver', 'gold', 'platinum')),
  criteria_type text, -- 'streak', 'xp', 'savings', 'quest'
  criteria_value int,
  created_at timestamp with time zone default now()
);

create table if not exists user_badges (
  user_id uuid references profiles(id) on delete cascade,
  badge_id uuid references badges(id) on delete cascade,
  unlocked_at timestamp with time zone default now(),
  primary key (user_id, badge_id)
);

-- Follows for Friends Leaderboard
create table if not exists follows (
  follower_id uuid references profiles(id) on delete cascade,
  following_id uuid references profiles(id) on delete cascade,
  created_at timestamp with time zone default now(),
  primary key (follower_id, following_id)
);

-- Update profiles table
do $$
begin
  if not exists (select 1 from information_schema.columns where table_name='profiles' and column_name='last_spin_at') then
    alter table profiles add column last_spin_at timestamp with time zone;
  end if;
  if not exists (select 1 from information_schema.columns where table_name='profiles' and column_name='streak_shield_active_until') then
    alter table profiles add column streak_shield_active_until timestamp with time zone;
  end if;
  if not exists (select 1 from information_schema.columns where table_name='profiles' and column_name='weekly_xp') then
    alter table profiles add column weekly_xp int default 0;
  end if;
end $$;

-- RLS for new tables
alter table user_inventory enable row level security;
alter table xp_events enable row level security;
alter table badges enable row level security;
alter table user_badges enable row level security;
alter table follows enable row level security;

-- Drop existing policies if any (to avoid errors)
drop policy if exists "Users see own inventory" on user_inventory;
drop policy if exists "Everyone can see active events" on xp_events;
drop policy if exists "Everyone can see badges" on badges;
drop policy if exists "Everyone can see user badges" on user_badges;
drop policy if exists "Users see own follows" on follows;

create policy "Users see own inventory" on user_inventory for all using (auth.uid() = user_id);
create policy "Everyone can see active events" on xp_events for select using (true);
create policy "Everyone can see badges" on badges for select using (true);
create policy "Everyone can see user badges" on user_badges for select using (true);
create policy "Users see own follows" on follows for all using (auth.uid() = follower_id or auth.uid() = following_id);

-- Reset weekly XP function
create or replace function reset_weekly_xp()
returns void as $$
begin
  update profiles set weekly_xp = 0;
end;
$$ language plpgsql security definer;

-- Initial Badges
insert into badges (name, description, icon, tier, criteria_type, criteria_value) values
('Rookie Saver', 'Log your first savings', '💰', 'bronze', 'savings', 1),
('Saving Spree', 'Reach a 7-day streak', '🔥', 'silver', 'streak', 7),
('XP Millionaire', 'Collect 1000 XP', '💎', 'gold', 'xp', 1000),
('Retirement Master', 'Complete all starter quests', '👑', 'platinum', 'quest', 5)
on conflict do nothing;
