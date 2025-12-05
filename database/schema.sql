-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- USERS TABLE
create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  full_name text,
  plan text default 'free',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- MENTOR SESSIONS
create table if not exists mentor_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade not null,
  mentor_type text not null, -- 'ai-mindset', 'business-mentor', 'marketer-mentor', 'assistant'
  transcript jsonb default '[]'::jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create index for faster queries
create index if not exists idx_mentor_sessions_user_id on mentor_sessions(user_id);
create index if not exists idx_mentor_sessions_mentor_type on mentor_sessions(mentor_type);
create index if not exists idx_mentor_sessions_created_at on mentor_sessions(created_at);

-- ASSISTANT TASKS
create table if not exists assistant_tasks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete cascade not null,
  title text not null,
  type text, -- 'email', 'crm', 'automation', etc.
  payload jsonb,
  status text default 'queued', -- 'queued', 'processing', 'completed', 'failed'
  result jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create index for faster queries
create index if not exists idx_assistant_tasks_user_id on assistant_tasks(user_id);
create index if not exists idx_assistant_tasks_status on assistant_tasks(status);
create index if not exists idx_assistant_tasks_created_at on assistant_tasks(created_at);

-- WEBHOOK LOGS
create table if not exists webhook_logs (
  id uuid primary key default uuid_generate_v4(),
  event text not null,
  payload jsonb,
  mentor_type text,
  user_id uuid references users(id) on delete set null,
  status text default 'pending', -- 'pending', 'success', 'failed'
  error_message text,
  created_at timestamp with time zone default now()
);

-- Create index for faster queries
create index if not exists idx_webhook_logs_event on webhook_logs(event);
create index if not exists idx_webhook_logs_mentor_type on webhook_logs(mentor_type);
create index if not exists idx_webhook_logs_created_at on webhook_logs(created_at);

-- Row Level Security (RLS) Policies
alter table users enable row level security;
alter table mentor_sessions enable row level security;
alter table assistant_tasks enable row level security;
alter table webhook_logs enable row level security;

-- Users can only see their own data
create policy "Users can view own profile" on users
  for select using (auth.uid() = id);

create policy "Users can update own profile" on users
  for update using (auth.uid() = id);

create policy "Users can create own profile" on users
  for insert with check (auth.uid() = id);

-- Mentor sessions policies
create policy "Users can view own sessions" on mentor_sessions
  for select using (auth.uid() = user_id);

create policy "Users can create own sessions" on mentor_sessions
  for insert with check (auth.uid() = user_id);

create policy "Users can update own sessions" on mentor_sessions
  for update using (auth.uid() = user_id);

-- Assistant tasks policies
create policy "Users can view own tasks" on assistant_tasks
  for select using (auth.uid() = user_id);

create policy "Users can create own tasks" on assistant_tasks
  for insert with check (auth.uid() = user_id);

create policy "Users can update own tasks" on assistant_tasks
  for update using (auth.uid() = user_id);

-- Webhook logs (admin only, or service role)
create policy "Service role can manage webhook logs" on webhook_logs
  for all using (auth.role() = 'service_role');

-- Function to update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Triggers for updated_at
create trigger update_users_updated_at before update on users
  for each row execute function update_updated_at_column();

create trigger update_mentor_sessions_updated_at before update on mentor_sessions
  for each row execute function update_updated_at_column();

create trigger update_assistant_tasks_updated_at before update on assistant_tasks
  for each row execute function update_updated_at_column();

