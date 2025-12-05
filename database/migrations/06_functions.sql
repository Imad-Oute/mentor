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
