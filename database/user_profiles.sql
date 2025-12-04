-- Phase A — Database & Security
-- Create user_profiles table (id mirrors auth.users.id)
create table if not exists user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  company text,
  title text,
  location text,
  timezone text,
  bio text,
  website text,
  preferences jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table user_profiles enable row level security;

-- Allow owner to manage own profile
drop policy if exists "profiles_owner_access" on user_profiles;
create policy "profiles_owner_access"
  on user_profiles
  for all
  using ( auth.uid() = id )
  with check ( auth.uid() = id );


