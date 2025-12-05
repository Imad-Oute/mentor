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
