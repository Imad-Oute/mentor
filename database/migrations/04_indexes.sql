-- ============================================================================
-- Migration: 04_indexes.sql
-- Description: Create indexes for query performance optimization
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================

BEGIN;

-- ============================================================================
-- USERS TABLE INDEXES
-- ============================================================================

-- Email lookup (unique index already created by UNIQUE constraint)
-- CREATE UNIQUE INDEX idx_users_email ON users(email);  -- Already exists

-- ============================================================================
-- MENTOR SESSIONS TABLE INDEXES
-- ============================================================================

-- User's sessions lookup
CREATE INDEX idx_mentor_sessions_user_id 
ON mentor_sessions(user_id);

-- Mentor type filtering
CREATE INDEX idx_mentor_sessions_mentor_type 
ON mentor_sessions(mentor_type);

-- Recent sessions (for dashboard)
CREATE INDEX idx_mentor_sessions_created_at 
ON mentor_sessions(created_at DESC);

-- Composite index for common query: user's sessions by mentor type, sorted by date
CREATE INDEX idx_mentor_sessions_user_mentor_date 
ON mentor_sessions(user_id, mentor_type, created_at DESC);

-- ============================================================================
-- MESSAGES TABLE INDEXES
-- ============================================================================

-- Session messages lookup (most common query)
CREATE INDEX idx_messages_session_id 
ON messages(session_id, created_at);

-- Role-based filtering (e.g., get all user messages)
CREATE INDEX idx_messages_role 
ON messages(role);

-- Full-text search on message content (optional, for search feature)
-- Uncomment if you need message search functionality
-- CREATE INDEX idx_messages_content_search 
-- ON messages USING gin(to_tsvector('english', content));

-- ============================================================================
-- ASSISTANT TASKS TABLE INDEXES
-- ============================================================================

-- User's tasks lookup
CREATE INDEX idx_assistant_tasks_user_id 
ON assistant_tasks(user_id);

-- Status filtering (for task queue processing)
CREATE INDEX idx_assistant_tasks_status 
ON assistant_tasks(status);

-- Recent tasks
CREATE INDEX idx_assistant_tasks_created_at 
ON assistant_tasks(created_at DESC);

-- Partial index for active task queue (queued tasks only)
-- This is much smaller and faster than full index
CREATE INDEX idx_assistant_tasks_queue 
ON assistant_tasks(created_at) 
WHERE status = 'queued';

-- Partial index for failed tasks (for monitoring/debugging)
CREATE INDEX idx_assistant_tasks_failed 
ON assistant_tasks(created_at DESC) 
WHERE status = 'failed';

-- Composite index for user's tasks by status
CREATE INDEX idx_assistant_tasks_user_status 
ON assistant_tasks(user_id, status, created_at DESC);

-- ============================================================================
-- WEBHOOK LOGS TABLE INDEXES
-- ============================================================================

-- Event type filtering
CREATE INDEX idx_webhook_logs_event 
ON webhook_logs(event);

-- Mentor type filtering
CREATE INDEX idx_webhook_logs_mentor_type 
ON webhook_logs(mentor_type) 
WHERE mentor_type IS NOT NULL;

-- User's webhook activity
CREATE INDEX idx_webhook_logs_user_id 
ON webhook_logs(user_id) 
WHERE user_id IS NOT NULL;

-- Status filtering
CREATE INDEX idx_webhook_logs_status 
ON webhook_logs(status);

-- Recent logs (for monitoring dashboard)
CREATE INDEX idx_webhook_logs_created_at 
ON webhook_logs(created_at DESC);

-- Partial index for failed webhooks (for alerting/debugging)
CREATE INDEX idx_webhook_logs_failures 
ON webhook_logs(created_at DESC, error_message) 
WHERE status = 'failed';

-- Composite index for monitoring: status + time
CREATE INDEX idx_webhook_logs_status_time 
ON webhook_logs(status, created_at DESC);

COMMIT;

-- Verification
DO $$
DECLARE
    index_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO index_count
    FROM pg_indexes
    WHERE schemaname = 'public'
    AND tablename IN ('users', 'mentor_sessions', 'messages', 'assistant_tasks', 'webhook_logs');
    
    RAISE NOTICE 'Created indexes. Total indexes on core tables: %', index_count;
END $$;
