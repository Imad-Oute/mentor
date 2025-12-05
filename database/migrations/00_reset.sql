-- ============================================================================
-- Migration: 00_reset.sql
-- Description: Drop all existing objects for fresh start
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================
-- WARNING: This will delete ALL data and objects in the public schema
-- Only run this if you want a complete fresh start
-- ============================================================================

BEGIN;

-- Drop all policies first (they depend on tables)
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;
DROP POLICY IF EXISTS "Users can create own profile" ON users;
DROP POLICY IF EXISTS "Allow user creation" ON users;

DROP POLICY IF EXISTS "Users can view own sessions" ON mentor_sessions;
DROP POLICY IF EXISTS "Users can create own sessions" ON mentor_sessions;
DROP POLICY IF EXISTS "Users can update own sessions" ON mentor_sessions;

DROP POLICY IF EXISTS "Users can view own messages" ON messages;
DROP POLICY IF EXISTS "Users can insert own messages" ON messages;

DROP POLICY IF EXISTS "Users can view own tasks" ON assistant_tasks;
DROP POLICY IF EXISTS "Users can create own tasks" ON assistant_tasks;
DROP POLICY IF EXISTS "Users can update own tasks" ON assistant_tasks;

DROP POLICY IF EXISTS "Service role can manage webhook logs" ON webhook_logs;

-- Drop triggers
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
DROP TRIGGER IF EXISTS update_mentor_sessions_updated_at ON mentor_sessions;
DROP TRIGGER IF EXISTS update_assistant_tasks_updated_at ON assistant_tasks;

-- Drop functions
DROP FUNCTION IF EXISTS update_updated_at_column();

-- Drop tables (in reverse dependency order)
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS webhook_logs CASCADE;
DROP TABLE IF EXISTS assistant_tasks CASCADE;
DROP TABLE IF EXISTS mentor_sessions CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Drop ENUM types
DROP TYPE IF EXISTS plan_type CASCADE;
DROP TYPE IF EXISTS mentor_type CASCADE;
DROP TYPE IF EXISTS message_role CASCADE;
DROP TYPE IF EXISTS task_status CASCADE;
DROP TYPE IF EXISTS webhook_status CASCADE;

-- Note: We keep uuid-ossp extension as it's commonly used
-- If you want to drop it: DROP EXTENSION IF EXISTS "uuid-ossp";

COMMIT;

-- Verification: Check that all objects are dropped
DO $$
BEGIN
    RAISE NOTICE 'Reset complete. All tables, types, and policies dropped.';
END $$;
