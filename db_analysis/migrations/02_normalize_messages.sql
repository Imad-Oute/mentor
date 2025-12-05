-- Migration: 02_normalize_messages.sql
-- Description: Creates a dedicated messages table to replace JSONB transcript.
-- Author: Antigravity
-- Date: 2025-12-04

BEGIN;

-- 1. Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES mentor_sessions(id) ON DELETE CASCADE NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Add Index for session retrieval
CREATE INDEX IF NOT EXISTS idx_messages_session 
ON messages(session_id, created_at);

-- 3. Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 4. Add RLS Policy
-- Users can view messages if they own the session
CREATE POLICY "Users can view own messages" ON messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM mentor_sessions 
            WHERE id = messages.session_id 
            AND user_id = auth.uid()
        )
    );

-- Users can insert messages if they own the session
CREATE POLICY "Users can insert own messages" ON messages
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM mentor_sessions 
            WHERE id = messages.session_id 
            AND user_id = auth.uid()
        )
    );

COMMIT;
