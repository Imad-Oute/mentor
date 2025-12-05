-- ============================================================================
-- Migration: 01_extensions.sql
-- Description: Enable required PostgreSQL extensions
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================

BEGIN;

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable pgcrypto for additional crypto functions (optional but useful)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

COMMIT;

-- Verification
DO $$
BEGIN
    RAISE NOTICE 'Extensions enabled successfully.';
END $$;
-- ============================================================================
-- Migration: 02_enums.sql
-- Description: Create ENUM types for type-safe columns
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================

BEGIN;

-- Plan/Subscription types
CREATE TYPE plan_type AS ENUM (
    'free',
    'pro',
    'enterprise'
);

-- Mentor types (AI agents)
CREATE TYPE mentor_type AS ENUM (
    'ai-mindset',
    'business-mentor',
    'marketer-mentor',
    'assistant'
);

-- Message roles in conversations
CREATE TYPE message_role AS ENUM (
    'user',
    'assistant',
    'system'
);

-- Task statuses for assistant tasks
CREATE TYPE task_status AS ENUM (
    'queued',
    'processing',
    'completed',
    'failed',
    'cancelled'
);

-- Webhook log statuses
CREATE TYPE webhook_status AS ENUM (
    'pending',
    'success',
    'failed',
    'timeout'
);

COMMIT;

-- Verification
DO $$
DECLARE
    enum_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO enum_count
    FROM pg_type
    WHERE typtype = 'e'
    AND typname IN ('plan_type', 'mentor_type', 'message_role', 'task_status', 'webhook_status');
    
    RAISE NOTICE 'Created % ENUM types', enum_count;
END $$;
-- ============================================================================
-- Migration: 03_tables.sql
-- Description: Create all core tables with proper constraints
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================

BEGIN;

-- ============================================================================
-- USERS TABLE
-- Extended user profile linked to Supabase auth.users
-- ============================================================================
CREATE TABLE users (
    id UUID PRIMARY KEY,  -- Matches auth.users.id (no default, set by app)
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    plan plan_type DEFAULT 'free' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    
    -- Constraints
    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

COMMENT ON TABLE users IS 'Extended user profiles linked to Supabase auth.users';
COMMENT ON COLUMN users.id IS 'Must match auth.users.id from Supabase Auth';
COMMENT ON COLUMN users.plan IS 'Subscription tier: free, pro, or enterprise';

-- ============================================================================
-- MENTOR SESSIONS TABLE
-- Chat sessions with AI mentors
-- ============================================================================
CREATE TABLE mentor_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mentor_type mentor_type NOT NULL,
    title TEXT,  -- Optional session title
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    
    -- Constraints
    CONSTRAINT title_length CHECK (LENGTH(title) <= 200)
);

COMMENT ON TABLE mentor_sessions IS 'Chat sessions between users and AI mentors';
COMMENT ON COLUMN mentor_sessions.title IS 'Optional user-defined session title';

-- ============================================================================
-- MESSAGES TABLE
-- Individual messages within mentor sessions (normalized from JSONB)
-- ============================================================================
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES mentor_sessions(id) ON DELETE CASCADE,
    role message_role NOT NULL,
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,  -- For future extensibility (attachments, etc.)
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    
    -- Constraints
    CONSTRAINT content_not_empty CHECK (LENGTH(TRIM(content)) > 0),
    CONSTRAINT content_length CHECK (LENGTH(content) <= 50000)  -- 50k chars max
);

COMMENT ON TABLE messages IS 'Individual messages in mentor chat sessions';
COMMENT ON COLUMN messages.metadata IS 'Extensible JSONB for attachments, reactions, etc.';

-- ============================================================================
-- ASSISTANT TASKS TABLE
-- Background automation tasks processed by n8n
-- ============================================================================
CREATE TABLE assistant_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    type TEXT NOT NULL,  -- Task type: 'email', 'crm', 'automation', etc.
    payload JSONB DEFAULT '{}'::jsonb,  -- Task input parameters
    status task_status DEFAULT 'queued' NOT NULL,
    result JSONB,  -- Task output/result
    error_message TEXT,  -- Error details if failed
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    completed_at TIMESTAMPTZ,  -- When task finished (success or failure)
    
    -- Constraints
    CONSTRAINT title_not_empty CHECK (LENGTH(TRIM(title)) > 0),
    CONSTRAINT completed_at_valid CHECK (
        (status IN ('completed', 'failed', 'cancelled') AND completed_at IS NOT NULL) OR
        (status IN ('queued', 'processing') AND completed_at IS NULL)
    )
);

COMMENT ON TABLE assistant_tasks IS 'Background automation tasks processed by n8n workflows';
COMMENT ON COLUMN assistant_tasks.type IS 'Task category: email, crm, automation, etc.';
COMMENT ON COLUMN assistant_tasks.completed_at IS 'Timestamp when task reached terminal state';

-- ============================================================================
-- WEBHOOK LOGS TABLE
-- Audit trail for n8n webhook interactions
-- ============================================================================
CREATE TABLE webhook_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event TEXT NOT NULL,  -- Event name/type
    payload JSONB DEFAULT '{}'::jsonb,  -- Request/response data
    mentor_type mentor_type,  -- Which mentor triggered this (nullable)
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,  -- Nullable for system events
    status webhook_status DEFAULT 'pending' NOT NULL,
    error_message TEXT,
    response_time_ms INTEGER,  -- Response time in milliseconds
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    
    -- Constraints
    CONSTRAINT response_time_positive CHECK (response_time_ms IS NULL OR response_time_ms >= 0)
);

COMMENT ON TABLE webhook_logs IS 'Audit log for all n8n webhook interactions';
COMMENT ON COLUMN webhook_logs.response_time_ms IS 'Webhook response time in milliseconds';

COMMIT;

-- Verification
DO $$
DECLARE
    table_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO table_count
    FROM pg_tables
    WHERE schemaname = 'public'
    AND tablename IN ('users', 'mentor_sessions', 'messages', 'assistant_tasks', 'webhook_logs');
    
    RAISE NOTICE 'Created % tables successfully', table_count;
END $$;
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
-- ============================================================================
-- Migration: 05_rls_policies.sql
-- Description: Row-Level Security policies for data access control
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================

BEGIN;

-- ============================================================================
-- ENABLE RLS ON ALL TABLES
-- ============================================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentor_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE assistant_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhook_logs ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- USERS TABLE POLICIES
-- ============================================================================

-- Users can view their own profile
CREATE POLICY "users_select_own" 
ON users FOR SELECT 
USING (auth.uid() = id);

-- Users can create their own profile (during signup)
CREATE POLICY "users_insert_own" 
ON users FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "users_update_own" 
ON users FOR UPDATE 
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Users cannot delete their own profile (must use Supabase Auth)
-- If you want to allow deletion, add:
-- CREATE POLICY "users_delete_own" ON users FOR DELETE USING (auth.uid() = id);

-- ============================================================================
-- MENTOR SESSIONS TABLE POLICIES
-- ============================================================================

-- Users can view their own sessions
CREATE POLICY "sessions_select_own" 
ON mentor_sessions FOR SELECT 
USING (auth.uid() = user_id);

-- Users can create their own sessions
CREATE POLICY "sessions_insert_own" 
ON mentor_sessions FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own sessions
CREATE POLICY "sessions_update_own" 
ON mentor_sessions FOR UPDATE 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Users can delete their own sessions
CREATE POLICY "sessions_delete_own" 
ON mentor_sessions FOR DELETE 
USING (auth.uid() = user_id);

-- ============================================================================
-- MESSAGES TABLE POLICIES
-- ============================================================================

-- Users can view messages in their own sessions
CREATE POLICY "messages_select_own" 
ON messages FOR SELECT 
USING (
    EXISTS (
        SELECT 1 FROM mentor_sessions 
        WHERE id = messages.session_id 
        AND user_id = auth.uid()
    )
);

-- Users can insert messages in their own sessions
CREATE POLICY "messages_insert_own" 
ON messages FOR INSERT 
WITH CHECK (
    EXISTS (
        SELECT 1 FROM mentor_sessions 
        WHERE id = messages.session_id 
        AND user_id = auth.uid()
    )
);

-- Users can update messages in their own sessions (e.g., edit message)
CREATE POLICY "messages_update_own" 
ON messages FOR UPDATE 
USING (
    EXISTS (
        SELECT 1 FROM mentor_sessions 
        WHERE id = messages.session_id 
        AND user_id = auth.uid()
    )
)
WITH CHECK (
    EXISTS (
        SELECT 1 FROM mentor_sessions 
        WHERE id = messages.session_id 
        AND user_id = auth.uid()
    )
);

-- Users can delete messages in their own sessions
CREATE POLICY "messages_delete_own" 
ON messages FOR DELETE 
USING (
    EXISTS (
        SELECT 1 FROM mentor_sessions 
        WHERE id = messages.session_id 
        AND user_id = auth.uid()
    )
);

-- ============================================================================
-- ASSISTANT TASKS TABLE POLICIES
-- ============================================================================

-- Users can view their own tasks
CREATE POLICY "tasks_select_own" 
ON assistant_tasks FOR SELECT 
USING (auth.uid() = user_id);

-- Users can create their own tasks
CREATE POLICY "tasks_insert_own" 
ON assistant_tasks FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own tasks
CREATE POLICY "tasks_update_own" 
ON assistant_tasks FOR UPDATE 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Users can delete their own tasks
CREATE POLICY "tasks_delete_own" 
ON assistant_tasks FOR DELETE 
USING (auth.uid() = user_id);

-- ============================================================================
-- WEBHOOK LOGS TABLE POLICIES
-- ============================================================================

-- Only service role can manage webhook logs (for security/audit integrity)
-- Regular users should not be able to view, modify, or delete logs
CREATE POLICY "webhook_logs_service_role_all" 
ON webhook_logs FOR ALL 
USING (auth.role() = 'service_role');

-- Optional: Allow users to view their own webhook logs (read-only)
-- Uncomment if you want users to see their webhook activity
-- CREATE POLICY "webhook_logs_select_own" 
-- ON webhook_logs FOR SELECT 
-- USING (auth.uid() = user_id);

COMMIT;

-- Verification
DO $$
DECLARE
    policy_count INTEGER;
    rls_enabled_count INTEGER;
BEGIN
    -- Count RLS-enabled tables
    SELECT COUNT(*) INTO rls_enabled_count
    FROM pg_tables
    WHERE schemaname = 'public'
    AND rowsecurity = true
    AND tablename IN ('users', 'mentor_sessions', 'messages', 'assistant_tasks', 'webhook_logs');
    
    -- Count policies
    SELECT COUNT(*) INTO policy_count
    FROM pg_policies
    WHERE schemaname = 'public';
    
    RAISE NOTICE 'RLS enabled on % tables', rls_enabled_count;
    RAISE NOTICE 'Created % RLS policies', policy_count;
END $$;
-- ============================================================================
-- Migration: 06_functions.sql
-- Description: Database functions and triggers
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================

BEGIN;

-- ============================================================================
-- FUNCTION: Auto-update updated_at timestamp
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION update_updated_at_column() IS 'Automatically updates updated_at column on row modification';

-- ============================================================================
-- TRIGGERS: Apply updated_at auto-update to tables
-- ============================================================================

-- Users table
CREATE TRIGGER trigger_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Mentor sessions table
CREATE TRIGGER trigger_mentor_sessions_updated_at
    BEFORE UPDATE ON mentor_sessions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Assistant tasks table
CREATE TRIGGER trigger_assistant_tasks_updated_at
    BEFORE UPDATE ON assistant_tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- FUNCTION: Auto-set completed_at for terminal task states
-- ============================================================================

CREATE OR REPLACE FUNCTION set_task_completed_at()
RETURNS TRIGGER AS $$
BEGIN
    -- If status changed to a terminal state, set completed_at
    IF NEW.status IN ('completed', 'failed', 'cancelled') 
       AND OLD.status NOT IN ('completed', 'failed', 'cancelled') 
       AND NEW.completed_at IS NULL THEN
        NEW.completed_at = NOW();
    END IF;
    
    -- If status changed from terminal to non-terminal, clear completed_at
    IF NEW.status IN ('queued', 'processing') 
       AND OLD.status IN ('completed', 'failed', 'cancelled') THEN
        NEW.completed_at = NULL;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION set_task_completed_at() IS 'Automatically sets completed_at when task reaches terminal state';

-- Apply trigger to assistant_tasks
CREATE TRIGGER trigger_task_completed_at
    BEFORE UPDATE ON assistant_tasks
    FOR EACH ROW
    EXECUTE FUNCTION set_task_completed_at();

-- ============================================================================
-- FUNCTION: Get user's active session for a mentor type
-- Helper function for application logic
-- ============================================================================

CREATE OR REPLACE FUNCTION get_active_session(
    p_user_id UUID,
    p_mentor_type mentor_type
)
RETURNS UUID AS $$
DECLARE
    v_session_id UUID;
BEGIN
    -- Get the most recent session for this user and mentor type from today
    SELECT id INTO v_session_id
    FROM mentor_sessions
    WHERE user_id = p_user_id
      AND mentor_type = p_mentor_type
      AND created_at >= CURRENT_DATE
    ORDER BY created_at DESC
    LIMIT 1;
    
    RETURN v_session_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

COMMENT ON FUNCTION get_active_session(UUID, mentor_type) IS 'Returns the most recent session for a user and mentor type from today';

-- ============================================================================
-- FUNCTION: Get session message count
-- ============================================================================

CREATE OR REPLACE FUNCTION get_session_message_count(p_session_id UUID)
RETURNS INTEGER AS $$
DECLARE
    v_count INTEGER;
BEGIN
    SELECT COUNT(*) INTO v_count
    FROM messages
    WHERE session_id = p_session_id;
    
    RETURN v_count;
END;
$$ LANGUAGE plpgsql STABLE;

COMMENT ON FUNCTION get_session_message_count(UUID) IS 'Returns the number of messages in a session';

-- ============================================================================
-- FUNCTION: Get user statistics
-- Returns aggregated stats for a user
-- ============================================================================

CREATE OR REPLACE FUNCTION get_user_stats(p_user_id UUID)
RETURNS TABLE(
    total_sessions BIGINT,
    total_messages BIGINT,
    total_tasks BIGINT,
    completed_tasks BIGINT,
    failed_tasks BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        (SELECT COUNT(*) FROM mentor_sessions WHERE user_id = p_user_id),
        (SELECT COUNT(*) FROM messages m 
         JOIN mentor_sessions s ON m.session_id = s.id 
         WHERE s.user_id = p_user_id),
        (SELECT COUNT(*) FROM assistant_tasks WHERE user_id = p_user_id),
        (SELECT COUNT(*) FROM assistant_tasks WHERE user_id = p_user_id AND status = 'completed'),
        (SELECT COUNT(*) FROM assistant_tasks WHERE user_id = p_user_id AND status = 'failed');
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;

COMMENT ON FUNCTION get_user_stats(UUID) IS 'Returns aggregated statistics for a user';

COMMIT;

-- Verification
DO $$
DECLARE
    function_count INTEGER;
    trigger_count INTEGER;
BEGIN
    -- Count functions
    SELECT COUNT(*) INTO function_count
    FROM pg_proc p
    JOIN pg_namespace n ON p.pronamespace = n.oid
    WHERE n.nspname = 'public'
    AND p.proname IN ('update_updated_at_column', 'set_task_completed_at', 'get_active_session', 'get_session_message_count', 'get_user_stats');
    
    -- Count triggers
    SELECT COUNT(*) INTO trigger_count
    FROM pg_trigger
    WHERE tgname LIKE 'trigger_%';
    
    RAISE NOTICE 'Created % functions', function_count;
    RAISE NOTICE 'Created % triggers', trigger_count;
END $$;
