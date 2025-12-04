/**
 * Environment variable validator
 * Validates required env vars on app startup
 */

export function validateEnvironment(): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check webhook URLs (required)
  const webhookUrls = {
    "ai-mindset": import.meta.env.VITE_WEBHOOK_AI_MINDSET_URL,
    "business-mentor": import.meta.env.VITE_WEBHOOK_BUSINESS_MENTOR_URL,
    "marketer-mentor": import.meta.env.VITE_WEBHOOK_MARKETER_MENTOR_URL,
    assistant: import.meta.env.VITE_WEBHOOK_ASSISTANT_URL,
  };

  Object.entries(webhookUrls).forEach(([type, url]) => {
    if (!url) {
      errors.push(`VITE_WEBHOOK_${type.toUpperCase().replace("-", "_")}_URL is not set in .env file`);
    } else {
      // Validate URL format
      try {
        const urlObj = new URL(url);
        if (!urlObj.protocol || !urlObj.hostname) {
          errors.push(`VITE_WEBHOOK_${type.toUpperCase().replace("-", "_")}_URL must be a valid URL (e.g., https://example.com/webhook)`);
        }
        if (urlObj.protocol !== "https:" && urlObj.protocol !== "http:") {
          errors.push(`VITE_WEBHOOK_${type.toUpperCase().replace("-", "_")}_URL must use http:// or https:// protocol`);
        }
      } catch (e) {
        errors.push(`VITE_WEBHOOK_${type.toUpperCase().replace("-", "_")}_URL is not a valid URL format`);
      }
    }
  });

  // Check Supabase (optional but recommended)
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseKey) {
    console.warn("⚠️  Supabase credentials not set. Some features may not work.");
  }

  if (errors.length > 0) {
    console.error("❌ Environment validation failed:", errors);
    return { valid: false, errors };
  }

  console.log("✅ Environment variables validated successfully");
  return { valid: true, errors: [] };
}

/**
 * Log current environment configuration (without sensitive data)
 */
export function logEnvironmentConfig(): void {
  const webhookUrls = {
    "ai-mindset": import.meta.env.VITE_WEBHOOK_AI_MINDSET_URL ? "✅ Set" : "❌ Missing",
    "business-mentor": import.meta.env.VITE_WEBHOOK_BUSINESS_MENTOR_URL ? "✅ Set" : "❌ Missing",
    "marketer-mentor": import.meta.env.VITE_WEBHOOK_MARKETER_MENTOR_URL ? "✅ Set" : "❌ Missing",
    assistant: import.meta.env.VITE_WEBHOOK_ASSISTANT_URL ? "✅ Set" : "❌ Missing",
  };

  console.log("🔧 Environment Configuration:", {
    webhooks: webhookUrls,
    hasSupabase: !!(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY),
    mode: import.meta.env.MODE,
    dev: import.meta.env.DEV,
    prod: import.meta.env.PROD,
  });
}

