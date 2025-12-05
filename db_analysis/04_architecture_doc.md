# Production Postgres Architecture

## 1. Schema Recommendations

### Normalization
- **Chat Messages**: The current `mentor_sessions.transcript` (JSONB) is an anti-pattern for long-term storage.
    - **Recommendation**: Create a `messages` table.
    ```sql
    CREATE TABLE messages (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        session_id UUID REFERENCES mentor_sessions(id) ON DELETE CASCADE,
        role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
        content TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT now()
    );
    ```
    - **Benefit**: Faster appends, easier to query specific messages, better indexing.

### Enums
- Replace free-text status/type columns with PostgreSQL ENUMs to ensure data integrity.
    - `create type task_status as enum ('queued', 'processing', 'completed', 'failed');`

### Partitioning
- **Webhook Logs**: This table will grow indefinitely.
    - **Recommendation**: Use `pg_partman` or native declarative partitioning by `created_at` (monthly partitions).
    - **Retention**: Archive partitions older than 6 months to cold storage (S3) and drop from DB.

## 2. Indexing Strategy

### Current Gaps
- `mentor_sessions`: Needs composite index `(user_id, mentor_type, created_at)` for "Get latest session for mentor" query.
- `webhook_logs`: Needs index on `(status, created_at)` for finding failed webhooks quickly.

### Proposed Indexes
```sql
CREATE INDEX idx_mentor_sessions_lookup ON mentor_sessions(user_id, mentor_type, created_at DESC);
CREATE INDEX idx_assistant_tasks_queue ON assistant_tasks(status, created_at) WHERE status = 'queued';
CREATE INDEX idx_webhook_logs_failures ON webhook_logs(created_at) WHERE status = 'failed';
```

## 3. Backup & Restore

### Policy
- **Daily Full Backups**: `pg_dump` to S3 (encrypted). Retention: 30 days.
- **PITR (Point-in-Time Recovery)**: Enable WAL archiving (Supabase Pro feature). Retention: 7 days.
- **Drill**: Test restore procedure monthly on a staging instance.

## 4. High Availability & Scaling

### Connection Pooling
- **PgBouncer**: Essential for serverless environments (like Next.js/Vercel) connecting to Postgres.
    - Use Supabase's built-in pooler (port 6543) in `transaction` mode for API interactions.
    - Use `session` mode for long-running connections (e.g., migrations).

### Read Replicas
- If read traffic (dashboard loads) exceeds 80% CPU, add a Read Replica.
- Offload `webhook_logs` analysis queries to the replica.

## 5. Security

### RLS (Row Level Security)
- **Current**: Good coverage.
- **Audit**: Regularly review policies. Ensure `service_role` bypass is only used when strictly necessary (e.g., webhooks).

### Secrets
- Rotate `SUPABASE_SERVICE_ROLE_KEY` annually.
- Ensure `DATABASE_URL` is never exposed to client-side code.
