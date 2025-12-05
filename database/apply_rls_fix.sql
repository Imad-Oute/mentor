-- Apply RLS Policy Fix to Existing Database
-- Run this in your Supabase SQL Editor to fix the current database

-- Step 1: Drop any existing overly permissive policies
DROP POLICY IF EXISTS "Allow user creation" ON users;

-- Step 2: Add the secure INSERT policy
-- This allows authenticated users to create their own profile
-- by ensuring auth.uid() matches the id being inserted
CREATE POLICY IF NOT EXISTS "Users can create own profile" ON users
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Step 3: Verify all policies are in place
-- Run this query to check:
-- SELECT schemaname, tablename, policyname, permissive, cmd, with_check
-- FROM pg_policies
-- WHERE tablename = 'users'
-- ORDER BY policyname;

-- Expected policies for 'users' table:
-- 1. "Users can view own profile" (SELECT)
-- 2. "Users can update own profile" (UPDATE)
-- 3. "Users can create own profile" (INSERT)
