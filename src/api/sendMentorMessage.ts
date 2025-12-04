import type { MentorType, User } from "@/lib/api";
import { fetchFromWebhook } from "@/lib/fetchClient";
import { normalizeN8nResponse } from "@/utils/parseN8nResponse";

/**
 * Universal function to send a message to a mentor webhook and return parsed text.
 * - Resolves the webhook URL based on mentorType (via fetchFromWebhook)
 * - Sends { userId, message } as the core payload (plus context)
 * - Returns the parsed text response string
 */
export async function sendMentorMessage(
  mentorType: MentorType,
  message: string,
  user: User
): Promise<string> {
  const payload = {
    userId: user.id,
    message,
    // Provide optional context for downstream workflows
    user: {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      plan: user.plan,
    },
    mentor_type: mentorType,
    timestamp: new Date().toISOString(),
  };

  const res = await fetchFromWebhook<any>(mentorType, payload, {
    retries: 3,
    timeout: 30000,
  });

  return normalizeN8nResponse(res.data);
}

export default sendMentorMessage;


