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
