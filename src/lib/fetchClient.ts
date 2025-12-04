/**
 * Centralized fetch client with proper error handling, timeouts, and logging
 */

interface FetchOptions extends RequestInit {
  timeout?: number;
}

interface FetchResponse<T = any> {
  data: T;
  status: number;
  statusText: string;
}

/**
 * Fetch with timeout, error handling, and detailed logging
 */
export async function fetchWithTimeout<T = any>(
  url: string,
  options: FetchOptions = {}
): Promise<FetchResponse<T>> {
  const { timeout = 30000, ...fetchOptions } = options; // 30s default timeout

  // Log the request
  console.log(`📤 Fetching: ${url}`, {
    method: fetchOptions.method || "GET",
    timeout: `${timeout}ms`,
  });

  // Create AbortController for timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    // Log response status
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ Fetch failed: ${response.status} ${response.statusText}`, {
        url,
        status: response.status,
        error: errorText,
      });
      throw new Error(`HTTP ${response.status}: ${response.statusText} - ${errorText}`);
    }

    // Parse JSON response
    let data: T;
    const contentType = response.headers.get("content-type");
    
    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = text as any;
    }

    console.log(`✅ Fetch successful: ${url}`, {
      status: response.status,
      dataType: typeof data,
    });

    return {
      data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error: any) {
    clearTimeout(timeoutId);

    if (error.name === "AbortError") {
      console.error(`⏱️  Fetch timeout: ${url}`, {
        timeout: `${timeout}ms`,
      });
      throw new Error(`Request timeout after ${timeout}ms`);
    }

    if (error instanceof TypeError && error.message.includes("fetch")) {
      console.error(`🌐 Network error: ${url}`, {
        error: error.message,
        possibleCauses: [
          "CORS issue",
          "Network unreachable",
          "Invalid URL",
          "Server not running",
        ],
      });
      throw new Error(`Network error: ${error.message}`);
    }

    console.error(`❌ Fetch error: ${url}`, {
      error: error.message,
      stack: error.stack,
    });
    throw error;
  }
}

/**
 * Get webhook URL for a specific mentor type
 * Maps mentor types to their corresponding webhook URLs from .env
 * 
 * To add a new mentor type:
 * 1. Add the webhook URL to .env: VITE_WEBHOOK_<MENTOR_TYPE>_URL=https://...
 * 2. Add the mentor type to the webhookMap below
 * 3. Update the MentorType type in api.ts
 * 4. Update the envValidator.ts to include the new URL
 */
export function getWebhookUrl(mentorType: "ai-mindset" | "business-mentor" | "marketer-mentor" | "assistant"): string {
  const webhookMap: Record<string, string> = {
    "ai-mindset": import.meta.env.VITE_WEBHOOK_AI_MINDSET_URL,
    "business-mentor": import.meta.env.VITE_WEBHOOK_BUSINESS_MENTOR_URL,
    "marketer-mentor": import.meta.env.VITE_WEBHOOK_MARKETER_MENTOR_URL,
    assistant: import.meta.env.VITE_WEBHOOK_ASSISTANT_URL,
  };

  const webhookUrl = webhookMap[mentorType];

  if (!webhookUrl) {
    const errorMsg = `❌ Missing webhook URL for mentor type: ${mentorType}. Please set VITE_WEBHOOK_${mentorType.toUpperCase().replace("-", "_")}_URL in .env`;
    console.error(errorMsg);
    throw new Error(`Webhook URL not configured for ${mentorType}`);
  }

  // Validate URL format
  try {
    new URL(webhookUrl);
  } catch (e) {
    const errorMsg = `❌ Invalid webhook URL format for ${mentorType}: ${webhookUrl}. Must be a valid URL (e.g., https://example.com/webhook)`;
    console.error(errorMsg);
    throw new Error(`Invalid webhook URL format for ${mentorType}`);
  }

  return webhookUrl;
}

/**
 * Fetch directly from webhook with retry logic
 * This is the main function for calling webhooks directly from the frontend
 */
export async function fetchFromWebhook<T = any>(
  mentorType: "ai-mindset" | "business-mentor" | "marketer-mentor" | "assistant",
  body: object,
  options: { retries?: number; timeout?: number } = {}
): Promise<FetchResponse<T>> {
  const { retries = 3, timeout = 30000 } = options;
  const webhookUrl = getWebhookUrl(mentorType);

  console.log(`📤 Fetching from webhook: ${mentorType}`, {
    url: webhookUrl,
    retries,
    timeout: `${timeout}ms`,
  });

  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      if (attempt > 1) {
        console.log(`🔄 Retry attempt ${attempt}/${retries} for ${mentorType}`);
        // Exponential backoff: wait 1s, 2s, 4s...
        await new Promise((resolve) => setTimeout(resolve, Math.pow(2, attempt - 2) * 1000));
      }

      const response = await fetchWithTimeout<T>(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        timeout,
      });

      console.log(`✅ Successfully fetched from webhook: ${mentorType}`, {
        url: webhookUrl,
        attempt,
        status: response.status,
      });

      return response;
    } catch (error: any) {
      lastError = error;

      // Don't retry on certain errors (4xx client errors)
      if (error.message?.includes("HTTP 4")) {
        console.error(`❌ Client error (no retry): ${mentorType}`, {
          url: webhookUrl,
          attempt,
          error: error.message,
        });
        throw error;
      }

      // Log retry attempt
      if (attempt < retries) {
        console.warn(`⚠️  Attempt ${attempt} failed, will retry: ${mentorType}`, {
          url: webhookUrl,
          error: error.message,
        });
      } else {
        console.error(`❌ All ${retries} attempts failed: ${mentorType}`, {
          url: webhookUrl,
          error: error.message,
        });
      }
    }
  }

  // All retries exhausted
  throw lastError || new Error(`Failed to fetch from webhook after ${retries} attempts`);
}

/**
 * Get API base URL from environment variables (legacy, for backward compatibility)
 * @deprecated Use getWebhookUrl() instead for direct webhook calls
 */
export function getApiUrl(): string {
  const apiUrl = import.meta.env.VITE_API_URL;

  if (!apiUrl) {
    console.warn("⚠️  VITE_API_URL not set in .env, using fallback /api");
    return "/api";
  }

  // Remove trailing slash if present
  return apiUrl.replace(/\/$/, "");
}

/**
 * Validate that required environment variables are set
 */
export function validateEnv(): { valid: boolean; missing: string[] } {
  const required = [
    "VITE_WEBHOOK_AI_MINDSET_URL",
    "VITE_WEBHOOK_BUSINESS_MENTOR_URL",
    "VITE_WEBHOOK_MARKETER_MENTOR_URL",
    "VITE_WEBHOOK_ASSISTANT_URL",
  ];
  const missing: string[] = [];

  required.forEach((key) => {
    if (!import.meta.env[key]) {
      missing.push(key);
    }
  });

  return {
    valid: missing.length === 0,
    missing,
  };
}

