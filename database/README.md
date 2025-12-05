# Database Setup Guide

## Quick Start

### Option 1: Supabase (Recommended for Production)

1. **Open Supabase SQL Editor**
   - Go to https://supabase.com/dashboard/project/YOUR_PROJECT_ID
   - Navigate to **SQL Editor** in the left sidebar

2. **Run the all-in-one schema**
   ```sql
   -- Copy and paste the contents of database/full_schema.sql
   -- Or run migrations individually in order (01-06)
   ```

3. **Verify setup**
   ```sql
   -- Check tables
   SELECT tablename FROM pg_tables WHERE schemaname = 'public';
   
   -- Check ENUMs
   SELECT typname FROM pg_type WHERE typtype = 'e';
   
   -- Check RLS
   SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';
   ```

### Option 2: Local PostgreSQL

1. **Run the setup script**
   ```bash
   cd /home/sog/Videos/mentor
   ./database/local_setup.sh
   ```

2. **Update your .env file**
   ```env
   VITE_SUPABASE_URL=http://localhost:54321  # Or your local Supabase URL
   VITE_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_DB_URL=postgresql://mentor_user:mentor_password_change_me@localhost:5432/mentor_db
   ```

---

## Migration Files

Run these in order in your SQL editor:

1. **00_reset.sql** - ⚠️ Drops all existing objects (use with caution!)
2. **01_extensions.sql** - Enable UUID and crypto extensions
3. **02_enums.sql** - Create ENUM types
4. **03_tables.sql** - Create all tables
5. **04_indexes.sql** - Create performance indexes
6. **05_rls_policies.sql** - Set up Row-Level Security
7. **06_functions.sql** - Create helper functions and triggers
8. **07_seed_data.sql** - Optional seed data (development only)

---

## Database Schema

### Tables

- **users** - User profiles (linked to auth.users)
- **mentor_sessions** - Chat sessions with AI mentors
- **messages** - Individual messages in sessions (normalized)
- **assistant_tasks** - Background automation tasks
- **webhook_logs** - Audit trail for n8n webhooks

### ENUMs

- **plan_type**: `free`, `pro`, `enterprise`
- **mentor_type**: `ai-mindset`, `business-mentor`, `marketer-mentor`, `assistant`
- **message_role**: `user`, `assistant`, `system`
- **task_status**: `queued`, `processing`, `completed`, `failed`, `cancelled`
- **webhook_status**: `pending`, `success`, `failed`, `timeout`

---

## Connecting to Supabase

### From Supabase Dashboard

1. Go to **Project Settings** → **Database**
2. Copy the **Connection string** (URI format)
3. Update your `.env`:
   ```env
   SUPABASE_DB_URL=postgresql://postgres:[YOUR-PASSWORD]@db.xxx.supabase.co:5432/postgres
   ```

### Using Supabase CLI

```bash
# Link to your project
supabase link --project-ref YOUR_PROJECT_ID

# Push migrations
supabase db push

# Or run specific migration
supabase db execute --file database/migrations/03_tables.sql
```

---

## Verification Queries

### Check Schema

```sql
-- List all tables
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
ORDER BY tablename;

-- List all ENUMs
SELECT typname, enumlabel 
FROM pg_type t 
JOIN pg_enum e ON t.oid = e.enumtypid 
WHERE typtype = 'e' 
ORDER BY typname, enumsortorder;

-- List all indexes
SELECT tablename, indexname 
FROM pg_indexes 
WHERE schemaname = 'public' 
ORDER BY tablename, indexname;

-- List all RLS policies
SELECT tablename, policyname, cmd 
FROM pg_policies 
WHERE schemaname = 'public' 
ORDER BY tablename, policyname;
```

### Test Data Flow

```sql
-- Create test user (replace with actual auth.users.id)
INSERT INTO users (id, email, full_name, plan) 
VALUES ('YOUR-AUTH-USER-ID', 'test@example.com', 'Test User', 'free');

-- Create session
INSERT INTO mentor_sessions (user_id, mentor_type, title) 
VALUES ('YOUR-AUTH-USER-ID', 'ai-mindset', 'Test Session')
RETURNING id;

-- Add message (use session id from above)
INSERT INTO messages (session_id, role, content) 
VALUES ('SESSION-ID', 'user', 'Hello!');

-- Query messages
SELECT m.* 
FROM messages m
JOIN mentor_sessions s ON m.session_id = s.id
WHERE s.user_id = 'YOUR-AUTH-USER-ID'
ORDER BY m.created_at;
```

---

## Troubleshooting

### RLS Blocking Inserts

If you get RLS policy errors:

```sql
-- Temporarily disable RLS for testing (NOT for production!)
ALTER TABLE users DISABLE ROW LEVEL SECURITY;

-- Re-enable after testing
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
```

### Permission Errors

```sql
-- Grant all privileges to your user
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO your_user;
```

### Reset Database

```bash
# Run the reset migration
psql -f database/migrations/00_reset.sql

# Then re-run all migrations
./database/local_setup.sh
```

---

## Next Steps

1. ✅ Run migrations
2. ✅ Verify schema
3. ✅ Update application code to use new schema
4. ✅ Test authentication flow
5. ✅ Test message creation
6. ✅ Monitor webhook logs
