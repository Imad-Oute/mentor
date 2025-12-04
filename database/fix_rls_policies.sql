-- Fix RLS policies to allow user creation
-- Run this in your Supabase SQL editor after running schema.sql

-- Allow anyone to insert users (for development/testing)
-- In production, you might want to restrict this or use Supabase Auth triggers
CREATE POLICY IF NOT EXISTS "Allow user creation" ON users
  FOR INSERT
  WITH CHECK (true);

-- Alternative: If you want to restrict to authenticated users only, use:
-- DROP POLICY IF EXISTS "Allow user creation" ON users;
-- CREATE POLICY "Users can create own profile" ON users
--   FOR INSERT
--   WITH CHECK (auth.uid() = id);

-- Note: The existing policies already handle SELECT and UPDATE correctly
-- This only adds the missing INSERT policy

