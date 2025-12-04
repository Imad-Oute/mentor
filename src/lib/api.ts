export type MentorType = "ai-mindset" | "business-mentor" | "marketer-mentor" | "assistant";

export interface User {
  id: string;
  email: string;
  full_name?: string;
  plan?: string;
}

export interface MentorMessage {
  mentor_type: MentorType;
  message: string;
  user: User;
}

export interface WebhookResponse {
  status: string;
  data?: any;
  error?: string;
}

/**
 * Send a message to a mentor via webhook (direct call, no backend)
 * Calls the webhook URL directly from the frontend based on mentor type
 * Uses centralized fetch client with retry logic and proper error handling
 */
export async function sendMentorMessage(
  mentorType: MentorType,
  content: string,
  user: User
): Promise<WebhookResponse> {
  // Import fetch client
  const { fetchFromWebhook } = await import("./fetchClient");

  console.log(`📨 Sending message to mentor: ${mentorType}`, {
    userId: user.id,
    messageLength: content.length,
  });

  try {
    // Call webhook directly (no backend API)
    const response = await fetchFromWebhook<WebhookResponse>(
      mentorType,
      {
        mentor_type: mentorType,
        message: content,
        user,
        timestamp: new Date().toISOString(),
      },
      {
        retries: 3, // Retry up to 3 times on failure
        timeout: 30000, // 30 second timeout
      }
    );

    console.log(`✅ Message sent successfully to webhook: ${mentorType}`, {
      status: response.status,
      mentorType,
    });

    // Return response data, ensuring it matches WebhookResponse interface
    return {
      status: "sent",
      data: response.data,
    };
  } catch (error: any) {
    console.error(`❌ Error in sendMentorMessage:`, {
      mentorType,
      error: error.message,
      userId: user.id,
    });

    // Provide user-friendly error message
    let errorMessage = "Failed to send message. Please check your connection and try again.";
    
    if (error.message?.includes("not configured") || error.message?.includes("Webhook URL")) {
      errorMessage = "Webhook URL not configured. Please check your environment variables.";
    } else if (error.message?.includes("timeout")) {
      errorMessage = "Request timed out. The webhook may be slow or unreachable.";
    } else if (error.message?.includes("Network") || error.message?.includes("fetch")) {
      errorMessage = "Network error. Please check your connection and try again.";
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    throw new Error(errorMessage);
  }
}

/**
 * Save message to Supabase
 */
export async function saveMessageToSupabase(
  sessionId: string,
  role: "user" | "assistant",
  content: string
) {
  const { supabase } = await import("./supabaseClient");
  
  if (!supabase || !import.meta.env.VITE_SUPABASE_URL) {
    console.warn("Supabase not configured, skipping message save");
    return;
  }

  const { data, error } = await supabase
    .from("mentor_sessions")
    .select("transcript")
    .eq("id", sessionId)
    .single();

  if (error) {
    console.error("Error fetching session:", error);
    throw error;
  }

  const transcript = data?.transcript || [];
  const newMessage = {
    role,
    content,
    timestamp: new Date().toISOString(),
  };

  const { error: updateError } = await supabase
    .from("mentor_sessions")
    .update({
      transcript: [...transcript, newMessage],
    })
    .eq("id", sessionId);

  if (updateError) {
    console.error("Error updating session:", updateError);
    throw updateError;
  }
}

/**
 * Create or get mentor session
 */
export async function getOrCreateSession(
  userId: string,
  mentorType: MentorType
): Promise<string> {
  const { supabase } = await import("./supabaseClient");

  if (!supabase || !import.meta.env.VITE_SUPABASE_URL) {
    console.warn("Supabase not configured, using mock session ID");
    return `mock-session-${Date.now()}`;
  }

  // Try to get existing session from today
  const today = new Date().toISOString().split("T")[0];
  const { data: existing, error: fetchError } = await supabase
    .from("mentor_sessions")
    .select("id")
    .eq("user_id", userId)
    .eq("mentor_type", mentorType)
    .gte("created_at", today)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (existing && !fetchError) {
    return existing.id;
  }

  // Create new session
  const { data, error } = await supabase
    .from("mentor_sessions")
    .insert({
      user_id: userId,
      mentor_type: mentorType,
      transcript: [],
    })
    .select("id")
    .single();

  if (error) {
    console.error("Error creating session:", error);
    throw error;
  }
  return data.id;
}

/**
 * Create assistant task
 */
export async function createAssistantTask(
  userId: string,
  title: string,
  type: string,
  payload: any
) {
  const { supabase } = await import("./supabaseClient");

  if (!supabase || !import.meta.env.VITE_SUPABASE_URL) {
    console.warn("Supabase not configured, creating mock task");
    return {
      id: `mock-task-${Date.now()}`,
      user_id: userId,
      title,
      type,
      payload,
      status: "queued",
      created_at: new Date().toISOString(),
    };
  }

  const { data, error } = await supabase
    .from("assistant_tasks")
    .insert({
      user_id: userId,
      title,
      type,
      payload,
      status: "queued",
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating task:", error);
    throw error;
  }
  return data;
}

/**
 * Get user tasks
 */
export async function getUserTasks(userId: string) {
  const { supabase } = await import("./supabaseClient");

  if (!supabase || !import.meta.env.VITE_SUPABASE_URL) {
    console.warn("Supabase not configured, returning empty tasks");
    return [];
  }

  const { data, error } = await supabase
    .from("assistant_tasks")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching tasks:", error);
    throw error;
  }
  return data || [];
}

