# Data Dictionary

| Table | Column | Type | Nullable | Default | Description | Recommended Fix |
|-------|--------|------|----------|---------|-------------|-----------------|
| **users** | id | uuid | NO | uuid_generate_v4() | Primary Key, links to auth.users | - |
| | email | text | NO | - | User email address | - |
| | full_name | text | YES | - | User display name | - |
| | plan | text | YES | 'free' | Subscription plan | Convert to ENUM ('free', 'pro') |
| | created_at | timestamptz | YES | now() | Creation timestamp | - |
| | updated_at | timestamptz | YES | now() | Last update timestamp | - |
| **mentor_sessions** | id | uuid | NO | uuid_generate_v4() | Primary Key | - |
| | user_id | uuid | NO | - | Foreign Key to users.id | - |
| | mentor_type | text | NO | - | Type of mentor (ai-mindset, etc.) | Convert to ENUM or FK to mentors table |
| | transcript | jsonb | YES | '[]'::jsonb | Full chat history | Normalize to `messages` table |
| | created_at | timestamptz | YES | now() | Session start time | - |
| | updated_at | timestamptz | YES | now() | Last message time | - |
| **assistant_tasks** | id | uuid | NO | uuid_generate_v4() | Primary Key | - |
| | user_id | uuid | NO | - | Foreign Key to users.id | - |
| | title | text | NO | - | Task title | - |
| | type | text | YES | - | Task type (email, crm) | Convert to ENUM |
| | payload | jsonb | YES | - | Task parameters | - |
| | status | text | YES | 'queued' | Task status | Convert to ENUM ('queued', 'processing', 'completed', 'failed') |
| | result | jsonb | YES | - | Output from n8n | - |
| | created_at | timestamptz | YES | now() | Creation timestamp | - |
| | updated_at | timestamptz | YES | now() | Last update timestamp | - |
| **webhook_logs** | id | uuid | NO | uuid_generate_v4() | Primary Key | - |
| | event | text | NO | - | Event name | Convert to ENUM |
| | payload | jsonb | YES | - | Request/Response data | - |
| | mentor_type | text | YES | - | Related mentor | - |
| | user_id | uuid | YES | - | Related user (nullable) | - |
| | status | text | YES | 'pending' | Log status | Convert to ENUM |
| | error_message | text | YES | - | Error details | - |
| | created_at | timestamptz | YES | now() | Log timestamp | Partition by month |
