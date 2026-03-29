create table profiles (
  id uuid references auth.users primary key,
  username text unique,
  age int,
  monthly_income int,
  risk_level text default 'moderate',
  xp int default 0,
  level int default 1,
  streak int default 0,
  last_logged date,
  avatar_stage int default 0,
  total_chat_xp int default 0,
  chat_messages_count int default 0,
  created_at timestamp default now()
);

create table savings_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  amount int not null,
  category text,
  logged_at timestamp default now()
);

create table quests (
  id uuid primary key default gen_random_uuid(),
  name text,
  description text,
  xp_reward int,
  category text,
  icon text
);

create table user_quests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  quest_id uuid references quests(id),
  progress int default 0,
  completed_at timestamp,
  unique(user_id, quest_id)
);

create table chat_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  role text check (role in ('user', 'assistant')),
  content text,
  xp_awarded int default 0,
  created_at timestamp default now()
);

create table chat_xp_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  event_type text,
  xp_awarded int,
  message_snippet text,
  created_at timestamp default now()
);

create table articles (
  id uuid primary key default gen_random_uuid(),
  title text,
  body text,
  category text,
  read_time int
);

create table user_articles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  article_id uuid references articles(id),
  read_at timestamp default now(),
  quiz_passed boolean default false,
  unique(user_id, article_id)
);

-- Enable RLS
alter table profiles enable row level security;
alter table savings_logs enable row level security;
alter table user_quests enable row level security;
alter table user_articles enable row level security;
alter table chat_history enable row level security;
alter table chat_xp_events enable row level security;

-- RLS Policies
create policy "Users see own profile"
  on profiles for all using (auth.uid() = id);
create policy "Users see own savings"
  on savings_logs for all using (auth.uid() = user_id);
create policy "Users see own quests"
  on user_quests for all using (auth.uid() = user_id);
create policy "Users see own chat"
  on chat_history for all using (auth.uid() = user_id);
create policy "Users see own xp events"
  on chat_xp_events for all using (auth.uid() = user_id);

-- Seed quests
insert into quests (name, description, xp_reward, category, icon) values
('Financial Basics 101','Read 3 articles on mutual funds',50,'literacy','📚'),
('Emergency Fund Hero','Save 1 month salary in liquid fund',100,'savings','🛡️'),
('SIP Starter','Log your first SIP of ₹500+',150,'investing','🏦'),
('Market Watcher','Track NIFTY 50 for 7 days',75,'literacy','📊'),
('Tax Saver Pro','Invest ₹1.5L in 80C instruments',200,'investing','🧾'),
('Diversifier','Invest in 3 different asset classes',120,'investing','🌍'),
('Consistency King','Log savings for 30 days straight',300,'savings','🏆'),
('Chat Apprentice','Send 10 messages to RetireBot',50,'chat','🤖'),
('Knowledge Seeker','Ask RetireBot 5 finance questions',75,'chat','🧠'),
('Chat Champion','Earn 500 XP from chat alone',200,'chat','💬');

-- Award XP and handle level up
create or replace function award_xp(uid uuid, amount int)
returns void as $$
declare
  current_xp int;
  current_level int;
  needed_xp int;
begin
  select xp, level into current_xp, current_level
  from profiles where id = uid;
  
  needed_xp := current_level * 500 + 500;
  
  if (current_xp + amount) >= needed_xp then
    update profiles set
      xp = (current_xp + amount) - needed_xp,
      level = current_level + 1,
      total_chat_xp = total_chat_xp + amount,
      weekly_xp = weekly_xp + amount
    where id = uid;
  else
    update profiles set
      xp = xp + amount,
      total_chat_xp = total_chat_xp + amount,
      weekly_xp = weekly_xp + amount
    where id = uid;
  end if;
end;
$$ language plpgsql security definer;

-- Increment chat message count
create or replace function increment_chat_count(uid uuid)
returns void as $$
begin
  update profiles set
    chat_messages_count = chat_messages_count + 1
  where id = uid;
end;
$$ language plpgsql security definer;
