# API / Model Mapping

## 1. Frontend Components -> DB Tables

| Component | DB Table | Interaction | Mismatch/Issue |
|-----------|----------|-------------|----------------|
| `Dashboard.tsx` | `mentor_sessions` | Fetches session by `(user_id, mentor_type)` | Fetches full JSONB transcript. Slow for large chats. |
| `ProfilePage.tsx` | `users` | Fetches profile by `id` | `plan` column is text, UI might expect specific values. |
| `TaskList.tsx` | `assistant_tasks` | Polls for tasks by `user_id` | Polling is inefficient. Should use Supabase Realtime. |
| `AvatarUploader.tsx` | `storage.objects` | Uploads to `avatars` bucket | Not a DB table, but related to `users.avatar_url`. |

## 2. API Routes (Backend) -> DB Tables

| Route | DB Table | Operation | Issue |
|-------|----------|-----------|-------|
| `POST /api/mentor/message` | `mentor_sessions` | Appends to `transcript` | Race condition possible if two requests update same row. |
| `POST /api/mentor/message` | `webhook_logs` | Inserts log | - |
| `POST /api/webhook/n8n` | `assistant_tasks` | Updates status/result | - |
| `GET /api/webhook/logs` | `webhook_logs` | Selects with filters | No pagination in API (limit 50 hardcoded). |

## 3. Anti-Patterns Identified

1.  **JSONB Append**: `mentor_sessions` updates likely use `transcript = transcript || new_msg`. In high concurrency, this can overwrite data if not careful (though Postgres handles row locking).
2.  **Polling**: `TaskList` polls `assistant_tasks` every few seconds.
    - **Fix**: Use `supabase.channel('tasks').on('postgres_changes', ...)`
3.  **Hardcoded Limits**: API fetches often lack pagination or use arbitrary limits.
