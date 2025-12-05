# Database Architecture

## Overview

Production-ready PostgreSQL database for the Mentor AI application with normalized schema, type safety, and comprehensive security.

## Entity Relationship Diagram

```mermaid
erDiagram
    users ||--o{ mentor_sessions : "creates"
    users ||--o{ assistant_tasks : "owns"
    users ||--o{ webhook_logs : "triggers"
    mentor_sessions ||--o{ messages : "contains"
    
    users {
        uuid id PK "auth.users.id"
        text email UK "unique email"
        text full_name "display name"
        plan_type plan "subscription tier"
        timestamptz created_at
        timestamptz updated_at
    }
    
    mentor_sessions {
        uuid id PK
        uuid user_id FK
        mentor_type mentor_type "ai-mindset|business|marketer|assistant"
        text title "optional session title"
        timestamptz created_at
        timestamptz updated_at
    }
    
    messages {
        uuid id PK
        uuid session_id FK
        message_role role "user|assistant|system"
        text content "message text"
        jsonb metadata "extensible data"
        timestamptz created_at
    }
    
    assistant_tasks {
        uuid id PK
        uuid user_id FK
        text title "task description"
        text type "email|crm|automation"
        jsonb payload "task parameters"
        task_status status "queued|processing|completed|failed|cancelled"
        jsonb result "task output"
        text error_message
        timestamptz created_at
        timestamptz updated_at
        timestamptz completed_at
    }
    
    webhook_logs {
        uuid id PK
        text event "event type"
        jsonb payload "request/response"
        mentor_type mentor_type "which mentor"
        uuid user_id FK "nullable"
        webhook_status status "pending|success|failed|timeout"
        text error_message
        integer response_time_ms "performance metric"
        timestamptz created_at
    }
```

## Key Design Decisions

### 1. Normalized Messages Table

**Problem**: Storing entire chat history in JSONB (`transcript` column) causes:
- Performance degradation with long conversations
- Difficult to query specific messages
- Inefficient updates (must rewrite entire array)

**Solution**: Separate `messages` table with foreign key to `mentor_sessions`
- Each message is a row
- Fast queries and updates
- Easy to implement pagination
- Supports full-text search

### 2. PostgreSQL ENUMs

**Problem**: Text columns for status/type fields are error-prone
- Typos create invalid states
- No database-level validation
- Difficult to refactor

**Solution**: Type-safe ENUMs
- `plan_type`: free, pro, enterprise
- `mentor_type`: ai-mindset, business-mentor, marketer-mentor, assistant
- `message_role`: user, assistant, system
- `task_status`: queued, processing, completed, failed, cancelled
- `webhook_status`: pending, success, failed, timeout

### 3. Composite Indexes

**Optimized for common queries**:
```sql
-- User's sessions by mentor type, sorted by date
idx_mentor_sessions_user_mentor_date(user_id, mentor_type, created_at DESC)

-- Session messages in chronological order
idx_messages_session_id(session_id, created_at)

-- User's tasks by status
idx_assistant_tasks_user_status(user_id, status, created_at DESC)
```

**Partial indexes for specific use cases**:
```sql
-- Fast task queue processing (only queued tasks)
idx_assistant_tasks_queue ON assistant_tasks(created_at) WHERE status = 'queued'

-- Failed webhook monitoring
idx_webhook_logs_failures ON webhook_logs(created_at DESC) WHERE status = 'failed'
```

### 4. Row-Level Security (RLS)

**Security model**: Users can only access their own data

```sql
-- Example: Users can only view their own sessions
CREATE POLICY "sessions_select_own" ON mentor_sessions
FOR SELECT USING (auth.uid() = user_id);

-- Messages inherit security from sessions
CREATE POLICY "messages_select_own" ON messages
FOR SELECT USING (
    EXISTS (
        SELECT 1 FROM mentor_sessions 
        WHERE id = messages.session_id 
        AND user_id = auth.uid()
    )
);
```

**Exception**: `webhook_logs` restricted to service role only (audit integrity)

### 5. Automatic Timestamps

**Triggers maintain data integrity**:
- `updated_at` auto-updates on row modification
- `completed_at` auto-sets when task reaches terminal state

### 6. Helper Functions

**Convenience functions for common operations**:
```sql
-- Get user's active session for a mentor
get_active_session(user_id, mentor_type) → session_id

-- Get message count for a session
get_session_message_count(session_id) → integer

-- Get user statistics
get_user_stats(user_id) → (total_sessions, total_messages, total_tasks, ...)
```

## Performance Characteristics

### Expected Query Performance

| Query | Index Used | Expected Time |
|-------|-----------|---------------|
| Get user's sessions | `idx_mentor_sessions_user_id` | <10ms |
| Get session messages | `idx_messages_session_id` | <20ms |
| Get queued tasks | `idx_assistant_tasks_queue` (partial) | <5ms |
| Get failed webhooks | `idx_webhook_logs_failures` (partial) | <10ms |

### Scalability

- **Messages table**: Supports millions of messages per user
- **Webhook logs**: Consider partitioning by time after 10M+ rows
- **Task queue**: Partial index keeps queue queries fast even with large history

## Migration Strategy

### Fresh Setup (Recommended)

1. Run `00_reset.sql` to drop all objects
2. Run migrations `01-06` in order
3. Optionally run `07_seed_data.sql` for testing

### Incremental Migration (From Old Schema)

If you need to preserve existing data:

```sql
-- 1. Export existing data
COPY (SELECT * FROM users) TO '/tmp/users_backup.csv' CSV HEADER;
COPY (SELECT * FROM mentor_sessions) TO '/tmp/sessions_backup.csv' CSV HEADER;

-- 2. Transform JSONB transcripts to messages
WITH transcript_messages AS (
    SELECT 
        id as session_id,
        jsonb_array_elements(transcript) as message
    FROM mentor_sessions
)
INSERT INTO messages (session_id, role, content, created_at)
SELECT 
    session_id,
    (message->>'role')::message_role,
    message->>'content',
    (message->>'timestamp')::timestamptz
FROM transcript_messages;

-- 3. Drop old transcript column
ALTER TABLE mentor_sessions DROP COLUMN transcript;
```

## Monitoring Queries

### Database Health

```sql
-- Table sizes
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Index usage
SELECT 
    schemaname,
    tablename,
    indexname,
    idx_scan as index_scans,
    idx_tup_read as tuples_read,
    idx_tup_fetch as tuples_fetched
FROM pg_stat_user_indexes
WHERE schemaname = 'public'
ORDER BY idx_scan DESC;
```

### Application Metrics

```sql
-- Active users (users with sessions in last 7 days)
SELECT COUNT(DISTINCT user_id) 
FROM mentor_sessions 
WHERE created_at > NOW() - INTERVAL '7 days';

-- Messages per day
SELECT 
    DATE(created_at) as date,
    COUNT(*) as message_count
FROM messages
WHERE created_at > NOW() - INTERVAL '30 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Task completion rate
SELECT 
    status,
    COUNT(*) as count,
    ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 2) as percentage
FROM assistant_tasks
GROUP BY status;

-- Webhook performance
SELECT 
    mentor_type,
    status,
    COUNT(*) as count,
    AVG(response_time_ms) as avg_response_ms,
    MAX(response_time_ms) as max_response_ms
FROM webhook_logs
WHERE created_at > NOW() - INTERVAL '24 hours'
GROUP BY mentor_type, status;
```

## Security Considerations

1. **RLS Enabled**: All tables have Row-Level Security
2. **Service Role Only**: Webhook logs restricted to prevent tampering
3. **Email Validation**: CHECK constraint on email format
4. **Content Length Limits**: Prevent abuse with max length constraints
5. **Foreign Key Cascades**: Automatic cleanup on user deletion

## Future Enhancements

1. **Full-Text Search**: Enable `pg_trgm` for fuzzy message search
2. **Partitioning**: Partition `webhook_logs` by month for better performance
3. **Materialized Views**: Cache user statistics for dashboard
4. **Audit Triggers**: Track all data modifications
5. **Soft Deletes**: Add `deleted_at` column instead of hard deletes
