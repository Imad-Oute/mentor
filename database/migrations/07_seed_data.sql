-- ============================================================================
-- Migration: 07_seed_data.sql
-- Description: Optional seed data for development and testing
-- Author: Database Architecture Team
-- Date: 2025-12-05
-- ============================================================================
-- NOTE: This is optional and should only be run in development environments
-- Comment out or skip this file in production
-- ============================================================================

BEGIN;

-- ============================================================================
-- SEED DATA NOTICE
-- ============================================================================

DO $$
BEGIN
    RAISE NOTICE '=======================================================';
    RAISE NOTICE 'SEED DATA MIGRATION';
    RAISE NOTICE 'This creates sample data for development/testing only';
    RAISE NOTICE 'DO NOT run this in production!';
    RAISE NOTICE '=======================================================';
END $$;

-- ============================================================================
-- SAMPLE USERS
-- ============================================================================
-- NOTE: These UUIDs should match actual auth.users IDs in Supabase
-- In real usage, users are created via Supabase Auth signup
-- This is just for testing database structure

-- Example user 1 (replace with actual auth.users.id)
-- INSERT INTO users (id, email, full_name, plan) VALUES
-- ('00000000-0000-0000-0000-000000000001', 'demo@example.com', 'Demo User', 'free');

-- Example user 2
-- INSERT INTO users (id, email, full_name, plan) VALUES
-- ('00000000-0000-0000-0000-000000000002', 'pro@example.com', 'Pro User', 'pro');

-- ============================================================================
-- SAMPLE MENTOR SESSIONS
-- ============================================================================

-- INSERT INTO mentor_sessions (user_id, mentor_type, title) VALUES
-- ('00000000-0000-0000-0000-000000000001', 'ai-mindset', 'First AI Mindset Session'),
-- ('00000000-0000-0000-0000-000000000001', 'business-mentor', 'Business Strategy Discussion');

-- ============================================================================
-- SAMPLE MESSAGES
-- ============================================================================

-- Get session IDs first, then insert messages
-- INSERT INTO messages (session_id, role, content) VALUES
-- ((SELECT id FROM mentor_sessions WHERE title = 'First AI Mindset Session'), 'user', 'Hello, I need help with my mindset'),
-- ((SELECT id FROM mentor_sessions WHERE title = 'First AI Mindset Session'), 'assistant', 'I''d be happy to help you with your mindset! What specific area would you like to focus on?');

-- ============================================================================
-- SAMPLE ASSISTANT TASKS
-- ============================================================================

-- INSERT INTO assistant_tasks (user_id, title, type, payload, status) VALUES
-- ('00000000-0000-0000-0000-000000000001', 'Send welcome email', 'email', '{"to": "demo@example.com", "template": "welcome"}', 'completed'),
-- ('00000000-0000-0000-0000-000000000001', 'Update CRM', 'crm', '{"action": "create_contact"}', 'queued');

-- ============================================================================
-- SAMPLE WEBHOOK LOGS
-- ============================================================================

-- INSERT INTO webhook_logs (event, mentor_type, status, response_time_ms) VALUES
-- ('message_sent', 'ai-mindset', 'success', 250),
-- ('message_sent', 'business-mentor', 'success', 180);

COMMIT;

-- Verification
DO $$
BEGIN
    RAISE NOTICE '=======================================================';
    RAISE NOTICE 'Seed data migration complete';
    RAISE NOTICE 'Uncomment INSERT statements to add sample data';
    RAISE NOTICE '=======================================================';
END $$;
