-- Fix RLS policies to allow user creation
-- Run this in your Supabase SQL editor

-- Drop the overly permissive policy if it exists
DROP POLICY IF EXISTS "Allow user creation" ON users;

-- Create proper policy that only allows users to create their own profile
-- This ensures auth.uid() matches the id being inserted
CREATE POLICY IF NOT EXISTS "Users can create own profile" ON users
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Note: This policy is secure and production-ready
-- Users can only insert a row where their auth.uid() matches the id column

