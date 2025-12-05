# Priority Roadmap

## Critical (Immediate Action)
1.  **Backup Strategy**: Verify daily backups are running. Enable PITR if not active.
2.  **Fix JSONB Growth**: Plan migration to `messages` table. Large transcripts will eventually break the app.
3.  **Indexes**: Apply missing indexes from Discovery Report (`idx_mentor_sessions_lookup`).

## High (Next Sprint)
1.  **Enums**: Convert text columns to ENUMs to prevent bad data.
2.  **Connection Pooling**: Configure PgBouncer for the backend API to prevent connection exhaustion.
3.  **CI/CD**: Add SQL linting and migration test step to GitHub Actions.

## Medium (Next Month)
1.  **Realtime**: Replace polling with Supabase Realtime for `assistant_tasks`.
2.  **Partitioning**: Implement partitioning for `webhook_logs`.
3.  **Monitoring**: Set up alerts for slow queries and webhook failures.

## Low (Future)
1.  **Archive**: Move old logs to cold storage.
2.  **Read Replicas**: If traffic scales significantly.
