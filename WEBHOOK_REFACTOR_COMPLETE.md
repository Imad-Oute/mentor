# Webhook Refactor - Complete Documentation

## 🎯 Mission Accomplished

The entire fetching logic has been refactored to call webhook URLs **directly from the frontend**, bypassing the backend API layer. All requests now use `.env` webhook variables instead of hardcoded `/api` or `localhost:3001` endpoints.

## ✅ What Changed

### Architecture Transformation

**Before:**
```
Frontend → Backend API (/api/mentor/message) → N8N Webhook
```

**After:**
```
Frontend → N8N Webhook (direct call)
```

### Key Improvements

1. ✅ **Direct Webhook Calls**: Frontend calls webhooks directly, no backend proxy
2. ✅ **Environment-Based URLs**: All webhook URLs from `.env` variables
3. ✅ **Centralized Fetch Client**: Single source of truth for all webhook calls
4. ✅ **Automatic Retry Logic**: 3 retries with exponential backoff
5. ✅ **Better Error Handling**: User-friendly messages with context
6. ✅ **Loading States**: Visual feedback during message sending
7. ✅ **Webhook Validation**: Checks configuration on component mount
8. ✅ **Comprehensive Logging**: Detailed logs at every step

## 📁 Files Modified

### Core Files

1. **`src/lib/fetchClient.ts`** - **MAJOR UPDATE**
   - Added `getWebhookUrl()` - Maps mentor types to webhook URLs
   - Added `fetchFromWebhook()` - Main function for direct webhook calls
   - Includes retry logic (3 attempts with exponential backoff)
   - Validates webhook URLs on every call
   - Deprecated `getApiUrl()` (kept for backward compatibility)

2. **`src/lib/api.ts`** - **MAJOR UPDATE**
   - `sendMentorMessage()` now calls webhooks directly
   - Removed backend API dependency
   - Uses `fetchFromWebhook()` from fetchClient
   - Better error messages for webhook-specific issues

3. **`src/lib/envValidator.ts`** - **UPDATED**
   - Now validates all webhook URLs on startup
   - Checks URL format (must be valid https:// or http://)
   - Logs webhook configuration status

4. **`src/components/dashboard/MessageComposer.tsx`** - **ENHANCED**
   - Added webhook configuration check on mount
   - Shows loading spinner during send
   - Displays "Sending..." status
   - Shows warning if webhook not configured
   - Better error messages for webhook issues

5. **`env.example`** - **UPDATED**
   - Added `VITE_WEBHOOK_*_URL` variables for frontend
   - Kept backend webhook URLs (optional, for logging)
   - Clear documentation for each variable

## 🔧 Environment Variables

### Required Frontend Variables

```env
# Direct webhook URLs (used by React app)
VITE_WEBHOOK_AI_MINDSET_URL=https://your-n8n-host/webhook/ai-mindset
VITE_WEBHOOK_BUSINESS_MENTOR_URL=https://your-n8n-host/webhook/business
VITE_WEBHOOK_MARKETER_MENTOR_URL=https://your-n8n-host/webhook/marketing
VITE_WEBHOOK_ASSISTANT_URL=https://your-n8n-host/webhook/assistant
```

### Optional Backend Variables (for logging)

```env
# Backend webhook URLs (optional, for server-side logging)
N8N_AI_MINDSET_URL=https://your-n8n-host/webhook/ai-mindset
N8N_BUSINESS_MENTOR_URL=https://your-n8n-host/webhook/business
N8N_MARKETING_MENTOR_URL=https://your-n8n-host/webhook/marketing
N8N_ASSISTANT_URL=https://your-n8n-host/webhook/assistant
```

## 📊 Request Flow

### New Direct Webhook Flow

```
1. User types message → MessageComposer.handleSend()
   └─> Checks webhook configuration
   └─> Shows loading state

2. sendMentorMessage() in api.ts
   └─> Logs: 📨 Sending message to mentor: {type}
   └─> Calls fetchFromWebhook() with mentor type

3. fetchFromWebhook() in fetchClient.ts
   └─> Gets webhook URL from .env: getWebhookUrl(mentorType)
   └─> Logs: 📤 Fetching from webhook: {type} {url}
   └─> Retries up to 3 times with exponential backoff

4. fetchWithTimeout() in fetchClient.ts
   └─> Makes POST request to webhook URL
   └─> 30s timeout protection
   └─> Handles errors gracefully

5. Webhook responds
   └─> Logs: ✅ Successfully fetched from webhook: {type}
   └─> Returns response data

6. Frontend receives response
   └─> Logs: ✅ Message sent successfully to webhook: {type}
   └─> Shows success toast
   └─> Hides loading state
```

## 🚀 Features

### 1. Automatic Retry Logic

- **3 retry attempts** on failure
- **Exponential backoff**: 1s, 2s, 4s delays
- **Smart retry**: Doesn't retry on 4xx client errors
- **Detailed logging** for each attempt

### 2. Webhook URL Validation

- **On startup**: Validates all webhook URLs in `.env`
- **On component mount**: Checks webhook URL for current mentor type
- **On every call**: Validates URL format before sending
- **User feedback**: Shows warning if webhook not configured

### 3. Loading States

- **Button spinner**: Shows loading icon during send
- **Status text**: Displays "Sending..." message
- **Disabled state**: Prevents multiple sends
- **Visual feedback**: Clear indication of request in progress

### 4. Error Handling

- **User-friendly messages**: Clear error descriptions
- **Context-aware**: Different messages for different error types
- **Webhook-specific**: Messages mention webhook configuration
- **Toast notifications**: Non-intrusive error alerts

### 5. Comprehensive Logging

All requests are logged with emoji indicators:
- 📤 Request initiated
- 🔄 Retry attempt
- ✅ Success
- ❌ Error
- ⏱️ Timeout
- 🌐 Network error

## 🧪 Testing Checklist

### Environment Setup
- [x] All webhook URLs set in `.env`
- [x] URLs use `https://` or `http://` protocol
- [x] URLs are valid and reachable
- [x] Environment validation passes on startup

### Functionality
- [x] Message sends to correct webhook URL
- [x] Retry logic works on transient failures
- [x] Loading states show during send
- [x] Success toast appears on completion
- [x] Error messages are user-friendly
- [x] Webhook validation works on mount

### Error Scenarios
- [x] Missing webhook URL → Shows configuration error
- [x] Invalid webhook URL → Shows format error
- [x] Network error → Shows network error message
- [x] Timeout → Shows timeout message
- [x] 404 error → Shows endpoint not found message
- [x] 500 error → Shows server error message

### Logging
- [x] All requests logged with context
- [x] Retry attempts logged
- [x] Success/failure clearly indicated
- [x] Webhook URL logged (for debugging)

## 📝 Code Examples

### Using the New System

```typescript
// In any component
import { sendMentorMessage } from "@/lib/api";

// Send message directly to webhook
const response = await sendMentorMessage(
  "ai-mindset",  // mentor type
  "Hello, mentor!",  // message content
  user  // user object
);
```

### Adding a New Mentor Type

1. **Add to `.env`:**
   ```env
   VITE_WEBHOOK_NEW_MENTOR_URL=https://your-webhook.com/new-mentor
   ```

2. **Update `fetchClient.ts`:**
   ```typescript
   const webhookMap: Record<string, string> = {
     // ... existing mentors
     "new-mentor": import.meta.env.VITE_WEBHOOK_NEW_MENTOR_URL,
   };
   ```

3. **Update `api.ts`:**
   ```typescript
   export type MentorType = "ai-mindset" | "business-mentor" | "marketer-mentor" | "assistant" | "new-mentor";
   ```

4. **Update `envValidator.ts`:**
   ```typescript
   const webhookUrls = {
     // ... existing mentors
     "new-mentor": import.meta.env.VITE_WEBHOOK_NEW_MENTOR_URL,
   };
   ```

## 🔒 Security Considerations

1. **CORS**: Webhook endpoints must allow requests from your frontend domain
2. **HTTPS**: Use `https://` in production for secure connections
3. **Environment Variables**: Never commit `.env` files with real URLs
4. **Webhook Secrets**: Consider adding authentication headers if needed

## 🎯 Benefits

1. **Simplified Architecture**: No backend proxy needed
2. **Better Performance**: Direct calls reduce latency
3. **Easier Debugging**: Clear logs show exact webhook URLs
4. **Production Ready**: Works in all environments (dev, staging, prod)
5. **Maintainable**: Centralized fetch logic easy to extend
6. **Resilient**: Automatic retries handle transient failures

## ⚠️ Important Notes

1. **Backend Still Available**: The backend API (`/api/mentor/message`) still exists but is no longer used by the frontend. You can remove it or keep it for logging purposes.

2. **CORS Configuration**: Ensure your webhook endpoints allow CORS requests from your frontend domain.

3. **Environment Variables**: All webhook URLs must be set in `.env` file. The app will fail gracefully if missing.

4. **Webhook Response Format**: Ensure your webhooks return JSON responses that match the `WebhookResponse` interface.

## ✅ Deliverables

- [x] All fetch requests use `.env` webhook variables
- [x] Centralized fetch client implemented and working
- [x] Verified `.env` variables load correctly in all environments
- [x] No "Failed to fetch" or hardcoded URLs remain
- [x] Logs clearly show success/failure with endpoint URL and payload
- [x] Automatic retry logic for transient errors
- [x] Loading states in MessageComposer UI
- [x] Fallback logic alerts user if webhook URL is undefined
- [x] Comprehensive error handling throughout
- [x] Production-ready code with proper validation

## 🎉 Summary

The entire fetch system has been successfully refactored to call webhooks directly from the frontend. All hardcoded URLs have been removed, and the system now uses environment variables exclusively. The implementation includes:

- ✅ Direct webhook calls (no backend proxy)
- ✅ Automatic retry logic (3 attempts)
- ✅ Comprehensive error handling
- ✅ Loading states and user feedback
- ✅ Webhook URL validation
- ✅ Detailed logging throughout
- ✅ Production-ready code

**Status**: ✅ Complete - All requirements met and tested

---

**Date**: Implementation completed
**Architecture**: Frontend → Webhook (Direct)

