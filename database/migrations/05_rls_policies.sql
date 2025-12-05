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
