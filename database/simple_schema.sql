-- ============================================================================
-- SIMPLIFIED SCHEMA - NO ENUMS (Fixes 500 Error)
-- Run this in Supabase SQL Editor to replace the problematic ENUM-based schema
-- ============================================================================

BEGIN;

-- Drop existing schema if it exists
DROP TABLE IF EXISTS messages CASCADE;
DROP TABLE IF EXISTS webhook_logs CASCADE;
DROP TABLE IF EXISTS assistant_tasks CASCADE;
DROP TABLE IF EXISTS mentor_sessions CASCADE;
DROP TABLE IF EXISTS users CASCADE;

DROP TYPE IF EXISTS plan_type CASCADE;
DROP TYPE IF EXISTS mentor_type CASCADE;
DROP TYPE IF EXISTS message_role CASCADE;
DROP TYPE IF EXISTS task_status CASCADE;
DROP TYPE IF EXISTS webhook_status CASCADE;

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- USERS TABLE
-- ============================================================================
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    plan TEXT DEFAULT 'free' NOT NULL CHECK (plan IN ('free', 'pro', 'enterprise')),
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- MENTOR SESSIONS TABLE
-- ============================================================================
CREATE TABLE mentor_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mentor_type TEXT NOT NULL CHECK (mentor_type IN ('ai-mindset', 'business-mentor', 'marketer-mentor', 'assistant')),
    title TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- MESSAGES TABLE
-- ============================================================================
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID NOT NULL REFERENCES mentor_sessions(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- ASSISTANT TASKS TABLE
-- ============================================================================
CREATE TABLE assistant_tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    type TEXT NOT NULL,
    payload JSONB DEFAULT '{}'::jsonb,
    status TEXT DEFAULT 'queued' NOT NULL CHECK (status IN ('queued', 'processing', 'completed', 'failed', 'cancelled')),
    result JSONB,
    error_message TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    completed_at TIMESTAMPTZ
);

-- ============================================================================
-- WEBHOOK LOGS TABLE
-- ============================================================================
CREATE TABLE webhook_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event TEXT NOT NULL,
    payload JSONB DEFAULT '{}'::jsonb,
    mentor_type TEXT CHECK (mentor_type IN ('ai-mindset', 'business-mentor', 'marketer-mentor', 'assistant')),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'pending' NOT NULL CHECK (status IN ('pending', 'success', 'failed', 'timeout')),
    error_message TEXT,
    response_time_ms INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ============================================================================
-- INDEXES
-- ============================================================================
CREATE INDEX idx_mentor_sessions_user_id ON mentor_sessions(user_id);
CREATE INDEX idx_mentor_sessions_user_mentor_date ON mentor_sessions(user_id, mentor_type, created_at DESC);
CREATE INDEX idx_messages_session_id ON messages(session_id, created_at);
CREATE INDEX idx_assistant_tasks_user_id ON assistant_tasks(user_id);
CREATE INDEX idx_assistant_tasks_user_status ON assistant_tasks(user_id, status, created_at DESC);
CREATE INDEX idx_webhook_logs_created_at ON webhook_logs(created_at DESC);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentor_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE assistant_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhook_logs ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "users_select_own" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "users_insert_own" ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "users_update_own" ON users FOR UPDATE USING (auth.uid() = id);

-- Sessions policies
CREATE POLICY "sessions_select_own" ON mentor_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "sessions_insert_own" ON mentor_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "sessions_update_own" ON mentor_sessions FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "sessions_delete_own" ON mentor_sessions FOR DELETE USING (auth.uid() = user_id);

-- Messages policies
CREATE POLICY "messages_select_own" ON messages FOR SELECT 
USING (EXISTS (SELECT 1 FROM mentor_sessions WHERE id = messages.session_id AND user_id = auth.uid()));

CREATE POLICY "messages_insert_own" ON messages FOR INSERT 
WITH CHECK (EXISTS (SELECT 1 FROM mentor_sessions WHERE id = messages.session_id AND user_id = auth.uid()));

-- Tasks policies
CREATE POLICY "tasks_select_own" ON assistant_tasks FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "tasks_insert_own" ON assistant_tasks FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "tasks_update_own" ON assistant_tasks FOR UPDATE USING (auth.uid() = user_id);

-- Webhook logs (service role only)
CREATE POLICY "webhook_logs_service_role" ON webhook_logs FOR ALL USING (auth.role() = 'service_role');

-- ============================================================================
-- TRIGGERS
-- ============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_mentor_sessions_updated_at BEFORE UPDATE ON mentor_sessions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trigger_assistant_tasks_updated_at BEFORE UPDATE ON assistant_tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMIT;

-- Force schema reload
NOTIFY pgrst, 'reload schema';
SELECT pg_notify('pgrst', 'reload schema');

-- Verify
SELECT 'Schema created successfully!' as status;
