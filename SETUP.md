# MyMentor AI Execution System - Setup Guide

## 🏗️ Architecture Overview

- **Frontend**: React + Vite + TypeScript + TailwindCSS
- **Backend**: Express.js (Node.js)
- **Database**: Supabase (PostgreSQL)
- **Automation**: n8n Webhooks
- **State Management**: React Hooks + Supabase Realtime

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account and project
- n8n instance (self-hosted or cloud)
- Git

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
cd mentor-ai-exec

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Set Up Supabase

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the schema from `database/schema.sql`
3. Get your project credentials:
   - Project URL
   - Anon key
   - Service role key

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp env.example .env
```

Edit `.env` with your credentials:

```env
# Supabase
VITE_SUPABASE_URL=https://yourproject.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# n8n Webhooks
N8N_AI_MINDSET_URL=https://your-n8n-host/webhook/ai-mindset
N8N_BUSINESS_MENTOR_URL=https://your-n8n-host/webhook/business
N8N_MARKETING_MENTOR_URL=https://your-n8n-host/webhook/marketing
N8N_ASSISTANT_URL=https://your-n8n-host/webhook/assistant

# API
VITE_API_URL=http://localhost:3001/api
PORT=3001

# Security
N8N_WEBHOOK_SECRET=your-strong-secret
JWT_SECRET=your-jwt-secret
```

### 4. Set Up n8n Webhooks

For each mentor type, create a webhook in n8n:

1. **AI Mindset Coach**: `/webhook/ai-mindset`
2. **Business Mentor**: `/webhook/business`
3. **Marketing Mentor**: `/webhook/marketing`
4. **Assistant**: `/webhook/assistant`

Each webhook should:
- Accept POST requests with JSON body
- Receive: `{ message, user, mentor_type, timestamp }`
- Process the message (AI, automation, etc.)
- Optionally return: `{ message, task_id, status }`

### 5. Start Development Servers

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Frontend runs on `http://localhost:8080`

**Terminal 2 - Backend:**
```bash
cd server
npm run dev
```
Backend runs on `http://localhost:3001`

### 6. Access the Dashboard

Open `http://localhost:8080/dashboard` in your browser.

## 📁 Project Structure

```
mentor-ai-exec/
├── src/
│   ├── components/
│   │   └── dashboard/
│   │       ├── AgentList.tsx      # Sidebar mentor list
│   │       ├── ChatWindow.tsx     # Message display
│   │       ├── MessageComposer.tsx # Input component
│   │       └── TaskList.tsx       # Task pipeline
│   ├── lib/
│   │   ├── supabaseClient.ts     # Supabase client
│   │   └── api.ts                # API functions
│   └── pages/
│       └── Dashboard.tsx         # Main dashboard
├── server/
│   ├── routes/
│   │   ├── mentor.js             # Mentor webhook routes
│   │   └── webhook.js             # n8n callback routes
│   └── index.js                   # Express server
├── database/
│   └── schema.sql                 # PostgreSQL schema
└── env.example                    # Environment template
```

## 🔧 Configuration

### Mentor Types

The system supports 4 mentor types:
- `ai-mindset`: AI Mindset Coach
- `business-mentor`: Business Mentor
- `marketer-mentor`: Marketing Mentor
- `assistant`: MyAssistant

Each mentor has its own n8n webhook URL configured in `.env`.

### Database Schema

- **users**: User profiles and plans
- **mentor_sessions**: Chat sessions with transcripts
- **assistant_tasks**: Automation tasks
- **webhook_logs**: Webhook call logs

See `database/schema.sql` for full schema.

## 🔐 Security

- Row Level Security (RLS) enabled on all tables
- Users can only access their own data
- Webhook secret authentication
- Service role key for admin operations

## 🧪 Testing

### Test Webhook Connection

```bash
curl -X POST http://localhost:3001/api/mentor/message \
  -H "Content-Type: application/json" \
  -d '{
    "mentor_type": "ai-mindset",
    "message": "Hello",
    "user": {
      "id": "user-123",
      "email": "test@example.com"
    }
  }'
```

### Test Database Connection

Check Supabase connection in the browser console when loading the dashboard.

## 🐛 Troubleshooting

### Frontend Issues

- **Missing Supabase credentials**: Check `.env` file exists and has correct values
- **API errors**: Ensure backend server is running on port 3001
- **CORS errors**: Check `vite.config.ts` proxy configuration

### Backend Issues

- **Webhook failures**: Verify n8n webhook URLs are correct
- **Database errors**: Check Supabase credentials and RLS policies
- **Port conflicts**: Change `PORT` in `.env` if 3001 is in use

### Database Issues

- **RLS blocking queries**: Ensure user is authenticated or use service role key
- **Missing tables**: Run `database/schema.sql` in Supabase SQL Editor
- **Connection errors**: Verify Supabase URL and keys

## 📚 API Endpoints

### POST `/api/mentor/message`

Send a message to a mentor.

**Request:**
```json
{
  "mentor_type": "ai-mindset",
  "message": "Hello",
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "full_name": "John Doe"
  }
}
```

**Response:**
```json
{
  "status": "sent",
  "data": { ... }
}
```

### POST `/api/webhook/n8n`

Receive callbacks from n8n.

**Request:**
```json
{
  "event": "assistant_message",
  "data": {
    "session_id": "...",
    "message": "..."
  }
}
```

### GET `/api/webhook/logs`

Get webhook logs (admin only).

## 🚀 Production Deployment

1. Build frontend:
   ```bash
   npm run build
   ```

2. Set production environment variables
3. Deploy backend to your hosting service
4. Configure n8n webhooks with production URLs
5. Update Supabase RLS policies for production

## 📝 License

MIT

