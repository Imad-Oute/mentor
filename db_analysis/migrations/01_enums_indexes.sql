-- Migration: 01_enums_indexes.sql
-- Description: Adds ENUM types for status/type columns and adds missing indexes.
-- Author: Antigravity
-- Date: 2025-12-04

BEGIN;

-- 1. Create ENUM types (if they don't exist)
DO $$ BEGIN
    CREATE TYPE task_status AS ENUM ('queued', 'processing', 'completed', 'failed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE mentor_type_enum AS ENUM ('ai-mindset', 'business-mentor', 'marketer-mentor', 'assistant');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Add Indexes
-- Composite index for session lookup
CREATE INDEX IF NOT EXISTS idx_mentor_sessions_lookup 
ON mentor_sessions(user_id, mentor_type, created_at DESC);

-- Partial index for queued tasks (queue performance)
CREATE INDEX IF NOT EXISTS idx_assistant_tasks_queue 
ON assistant_tasks(status, created_at) 
WHERE status = 'queued';

-- Partial index for failed webhooks (monitoring)
CREATE INDEX IF NOT EXISTS idx_webhook_logs_failures 
ON webhook_logs(created_at) 
WHERE status = 'failed';

COMMIT;
