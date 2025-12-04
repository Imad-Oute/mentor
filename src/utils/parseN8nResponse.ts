/**
 * Normalize various n8n response shapes into a renderable markdown string.
 * Handles:
 * - string
 * - { output | message | reply | response }
 * - [{ output | message | reply | response }, ...]
 * - unknown objects (stringified as fallback)
 */
export function normalizeN8nResponse(data: any): string {
  try {
    // Direct string
    if (typeof data === "string") return data;

    // Array shape (most common from n8n)
    if (Array.isArray(data) && data.length > 0) {
      const first = data[0];
      if (typeof first === "string") return first;
      if (first && typeof first === "object") {
        const byKey =
          first.output ?? first.message ?? first.reply ?? first.response ?? null;
        if (typeof byKey === "string") return byKey;
      }
      // Fallback: stringify array
      return JSON.stringify(data, null, 2);
    }

    // Object shape
    if (data && typeof data === "object") {
      const byKey =
        data.output ?? data.message ?? data.reply ?? data.response ?? null;
      if (typeof byKey === "string") return byKey;
      // Fallback: stringify object
      return JSON.stringify(data, null, 2);
    }

    // Final fallback
    return "I received your message, but couldn't process the response format.";
  } catch {
    return "I received your message, but couldn't process the response format.";
  }
}

export default normalizeN8nResponse;


