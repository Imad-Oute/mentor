-- Test: test_01.sql
-- Description: Smoke test for 01_enums_indexes.sql

-- 1. Check if types exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'task_status') THEN
        RAISE EXCEPTION 'Type task_status missing';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'mentor_type_enum') THEN
        RAISE EXCEPTION 'Type mentor_type_enum missing';
    END IF;
END $$;

-- 2. Check if indexes exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_mentor_sessions_lookup') THEN
        RAISE EXCEPTION 'Index idx_mentor_sessions_lookup missing';
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM pg_indexes WHERE indexname = 'idx_assistant_tasks_queue') THEN
        RAISE EXCEPTION 'Index idx_assistant_tasks_queue missing';
    END IF;
END $$;

SELECT 'Test 01 Passed' as result;
