# Database Discovery Report

**Date**: 2025-12-04
**Source**: `database/schema.sql` (Static Analysis)
**Database System**: PostgreSQL (Supabase)

## 1. Schema Overview

The database uses the `public` schema (standard Supabase setup) with 4 core tables. It relies heavily on UUIDs for primary keys and JSONB for flexible data storage (transcripts, payloads). Row Level Security (RLS) is enabled on all tables, which is a best practice for Supabase.

### Tables List

| Table Name | Description | Columns | Indexes | RLS Enabled |
|------------|-------------|---------|---------|-------------|
| `users` | Extended user profile linked to `auth.users` | 6 | PK, Unique Email | Yes |
| `mentor_sessions` | Chat sessions with AI mentors | 6 | PK, FK(user_id), 3 Custom | Yes |
| `assistant_tasks` | Background task queue for automation | 9 | PK, FK(user_id), 3 Custom | Yes |
| `webhook_logs` | Audit log for n8n webhook interactions | 8 | PK, FK(user_id), 3 Custom | Yes |

### Row Counts (Estimated)
*Since direct DB connection was not available (missing password), these are estimates based on typical usage patterns.*
- `users`: Low (100s - 1000s)
- `mentor_sessions`: Medium (10s per user)
- `assistant_tasks`: Medium (Tasks per user)
- `webhook_logs`: High (Log volume can grow rapidly)

## 2. Detailed Object Analysis

### Tables & Columns

#### `users`
- `id` (uuid, PK): Matches `auth.users.id`.
- `email` (text, unique): User email.
- `full_name` (text): Display name.
- `plan` (text, default 'free'): Subscription tier. **Issue**: Should be an ENUM or FK to plans table.
- `created_at`, `updated_at`: Timestamps.

#### `mentor_sessions`
- `id` (uuid, PK)
- `user_id` (uuid, FK -> users.id): Owner.
- `mentor_type` (text): 'ai-mindset', etc. **Issue**: Should be ENUM.
- `transcript` (jsonb): Stores full chat history. **Risk**: Unbounded growth, performance impact on large updates.
- `created_at`, `updated_at`

#### `assistant_tasks`
- `id` (uuid, PK)
- `user_id` (uuid, FK -> users.id)
- `title` (text)
- `type` (text): Task type. **Issue**: Should be ENUM.
- `payload` (jsonb): Task parameters.
- `status` (text, default 'queued'): Task state. **Issue**: Should be ENUM.
- `result` (jsonb): Output from n8n.
- `created_at`, `updated_at`

#### `webhook_logs`
- `id` (uuid, PK)
- `event` (text): Event name.
- `payload` (jsonb): Request/Response data.
- `mentor_type` (text)
- `user_id` (uuid, FK -> users.id): Nullable (for system events?).
- `status` (text, default 'pending'): **Issue**: Should be ENUM.
- `error_message` (text)
- `created_at`

### Indexes
- Good coverage on foreign keys (`user_id`) and filter columns (`mentor_type`, `status`, `event`, `created_at`).
- **Missing**: Composite indexes for common queries (e.g., `mentor_sessions(user_id, mentor_type, created_at)`).

### Security (RLS)
- **Enabled on all tables**.
- Policies enforce "Users can view/edit own data" pattern.
- `webhook_logs` restricted to `service_role` (good for security).

### Triggers & Functions
- `update_updated_at_column()`: Standard trigger to auto-update `updated_at`. Applied to `users`, `mentor_sessions`, `assistant_tasks`.

## 3. Findings & Recommendations

### Critical Issues
1.  **Missing Enums**: `plan`, `mentor_type`, `status`, `type` are free-text. Prone to typos and invalid states.
2.  **JSONB Transcript Scaling**: Storing the entire chat history in a single JSONB column (`mentor_sessions.transcript`) is an anti-pattern for long conversations. It makes appending slow and querying specific messages difficult.
3.  **No Foreign Key for `mentor_type`**: If mentors are dynamic, they should have their own table.

### Improvements
1.  **Normalize Chat Messages**: Move messages to a separate `messages` table (`session_id`, `role`, `content`).
2.  **Use Enums**: Convert status/type text columns to PostgreSQL ENUMs.
3.  **Partitioning**: `webhook_logs` will grow large. Consider partitioning by time (e.g., monthly).
