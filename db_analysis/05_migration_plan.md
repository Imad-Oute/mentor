# Migration Plan

## Strategy
- **Phase 1 (Immediate)**: Add missing indexes and convert text status to ENUMs (safe, low downtime).
- **Phase 2 (High Impact)**: Normalize `transcript` JSONB to `messages` table. Requires data backfill script.
- **Phase 3 (Maintenance)**: Partition `webhook_logs`.

## Phase 1: Enums & Indexes

### Migration Script: `01_enums_indexes.sql`
```sql
BEGIN;

-- Create Enums
CREATE TYPE task_status AS ENUM ('queued', 'processing', 'completed', 'failed');
CREATE TYPE mentor_type_enum AS ENUM ('ai-mindset', 'business-mentor', 'marketer-mentor', 'assistant');

-- Add Indexes
CREATE INDEX IF NOT EXISTS idx_mentor_sessions_lookup ON mentor_sessions(user_id, mentor_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_assistant_tasks_queue ON assistant_tasks(status, created_at) WHERE status = 'queued';

COMMIT;
```

### Rollback
```sql
DROP INDEX IF EXISTS idx_mentor_sessions_lookup;
DROP INDEX IF EXISTS idx_assistant_tasks_queue;
DROP TYPE IF EXISTS task_status;
DROP TYPE IF EXISTS mentor_type_enum;
```

## Phase 2: Normalize Messages

### Migration Script: `02_normalize_messages.sql`
```sql
BEGIN;

CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES mentor_sessions(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_messages_session ON messages(session_id, created_at);

-- Enable RLS
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own messages" ON messages
    FOR SELECT USING (
        EXISTS (SELECT 1 FROM mentor_sessions WHERE id = messages.session_id AND user_id = auth.uid())
    );

COMMIT;
```

### Data Backfill (Node.js Script)
*Since JSONB extraction in SQL can be complex for large arrays, use a script.*
1. Select all `mentor_sessions` with `transcript`.
2. Iterate and insert into `messages`.
3. Verify counts.
4. `ALTER TABLE mentor_sessions DROP COLUMN transcript;` (After verification).

## Testing
1. Apply `01_enums_indexes.sql` on staging.
2. Run `EXPLAIN ANALYZE` on dashboard queries to verify index usage.
3. Run backfill script on a subset of data.
