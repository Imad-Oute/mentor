-- ============================================================================
-- CRITICAL FIX: Supabase PostgREST Schema Reload
-- Run this in Supabase SQL Editor to fix 500 errors
-- ============================================================================

-- Step 1: Notify PostgREST to reload schema
NOTIFY pgrst, 'reload schema';

-- Step 2: Verify ENUMs are accessible
DO $$
BEGIN
    RAISE NOTICE 'Checking ENUM types...';
END $$;

SELECT typname, enumlabel 
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid 
WHERE typtype = 'e' 
ORDER BY typname, enumsortorder;

-- Step 3: Verify tables exist
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
ORDER BY tablename;

-- Step 4: Check RLS policies
SELECT tablename, policyname, cmd 
FROM pg_policies 
WHERE schemaname = 'public' 
ORDER BY tablename;

-- Step 5: Grant necessary permissions (if needed)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;

-- Step 6: Refresh schema cache
SELECT pg_notify('pgrst', 'reload schema');

-- ============================================================================
-- If still not working, temporarily disable RLS for testing
-- ============================================================================

-- TEMPORARY: Disable RLS on all tables (FOR TESTING ONLY!)
-- Uncomment these lines ONLY if you want to test without RLS
-- ALTER TABLE users DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE mentor_sessions DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE messages DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE assistant_tasks DISABLE ROW LEVEL SECURITY;
-- ALTER TABLE webhook_logs DISABLE ROW LEVEL SECURITY;

-- After testing, RE-ENABLE RLS:
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE mentor_sessions ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE assistant_tasks ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE webhook_logs ENABLE ROW LEVEL SECURITY;
