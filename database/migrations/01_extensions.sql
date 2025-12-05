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
