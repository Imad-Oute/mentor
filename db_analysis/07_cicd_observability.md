# CI/CD & Observability

## 1. CI Pipeline (GitHub Actions)

### Schema Validation
- **Step**: `db-check`
- **Action**: Start a temporary Postgres container, apply `schema.sql`, then apply new migrations.
- **Fail if**: SQL errors occur.

### Linting
- Use `sqlfluff` to lint SQL files (naming conventions, formatting).

### Automated Migrations
- **Tool**: Use `supabase db push` (if using Supabase CLI) or a lightweight tool like `dbmate` or `flyway`.
- **Production**:
    - Deploy pipeline runs `dbmate up` (or equivalent) *before* deploying new app code.
    - **Destructive Changes**: Require manual approval gate.

## 2. Observability

### Monitoring (Supabase Dashboard / Grafana)
- **Key Metrics**:
    - `pg_stat_activity`: Active connections (alert if > 80% of pool).
    - `pg_stat_statements`: Top slow queries (sort by `total_exec_time`).
    - `disk_usage`: Alert if > 80%.

### Logging
- **Slow Query Log**: Enable `log_min_duration_statement = 1000ms`.
- **Webhook Logs**: Monitor `webhook_logs` table for `status = 'failed'` spikes.
    - **Alert**: If failure rate > 5% in 5 minutes.

### Auditing
- Enable `pgaudit` extension for sensitive tables (`users`, `mentor_sessions`) if compliance is required.
