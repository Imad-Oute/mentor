import express from "express";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Load .env from project root (parent directory)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, "..", "..", ".env") });

const router = express.Router();

// Initialize Supabase client
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn("⚠️  Supabase credentials not found. Some features may not work.");
}

const supabase = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

// Webhook URL mapping
const webhookMap = {
  "ai-mindset": process.env.N8N_AI_MINDSET_URL,
  "business-mentor": process.env.N8N_BUSINESS_MENTOR_URL,
  "marketer-mentor": process.env.N8N_MARKETING_MENTOR_URL,
  assistant: process.env.N8N_ASSISTANT_URL,
};

/**
 * POST /api/mentor/message
 * Send a message to a mentor via webhook
 */
router.post("/message", async (req, res) => {
  try {
    const { mentor_type, message, user } = req.body;

    console.log(`📥 Received mentor message request`, {
      mentor_type,
      userId: user?.id,
      messageLength: message?.length,
    });

    // Validate input
    if (!mentor_type || !message || !user) {
      console.error(`❌ Missing required fields`, {
        hasMentorType: !!mentor_type,
        hasMessage: !!message,
        hasUser: !!user,
      });
      return res.status(400).json({
        error: "Missing required fields: mentor_type, message, user",
      });
    }

    // Get webhook URL
    const webhookUrl = webhookMap[mentor_type];
    if (!webhookUrl) {
      console.error(`❌ Invalid mentor type: ${mentor_type}`, {
        validTypes: Object.keys(webhookMap),
      });
      return res.status(400).json({
        error: `Invalid mentor type: ${mentor_type}. Valid types: ${Object.keys(webhookMap).join(", ")}`,
      });
    }

    console.log(`✅ Valid request, webhook URL found for ${mentor_type}`);

    // Log webhook call
    if (supabase) {
      await supabase.from("webhook_logs").insert({
        event: "mentor_message",
        payload: { mentor_type, message, user_id: user.id },
        mentor_type,
        user_id: user.id,
        status: "pending",
      });
    }

    // Send to n8n webhook with timeout
    const webhookSecret = process.env.N8N_WEBHOOK_SECRET;
    
    console.log(`📤 Forwarding message to webhook: ${webhookUrl}`, {
      mentor_type,
      userId: user.id,
      messageLength: message.length,
    });

    // Create AbortController for timeout
    const controller = new AbortController();
    const timeoutMs = 30000; // 30 second timeout
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    let response;
    try {
      response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(webhookSecret && { "x-n8n-secret": webhookSecret }),
        },
        body: JSON.stringify({
          message,
          user,
          mentor_type,
          timestamp: new Date().toISOString(),
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
    } catch (fetchError) {
      clearTimeout(timeoutId);
      
      if (fetchError.name === "AbortError") {
        console.error(`⏱️  Webhook timeout: ${webhookUrl}`, {
          timeout: `${timeoutMs}ms`,
          mentor_type,
        });
        throw new Error(`Webhook timeout after ${timeoutMs}ms`);
      }
      
      console.error(`🌐 Webhook network error: ${webhookUrl}`, {
        error: fetchError.message,
        mentor_type,
      });
      throw new Error(`Network error: ${fetchError.message}`);
    }

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ Webhook error: ${webhookUrl}`, {
        status: response.status,
        statusText: response.statusText,
        error: errorText,
        mentor_type,
      });
      throw new Error(`Webhook error: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    
    console.log(`✅ Webhook response received: ${webhookUrl}`, {
      status: response.status,
      mentor_type,
    });

    // Update webhook log
    if (supabase) {
      await supabase
        .from("webhook_logs")
        .update({
          status: "success",
          payload: { ...result, mentor_type, message, user_id: user.id },
        })
        .eq("mentor_type", mentor_type)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1);
    }

    console.log(`✅ Message sent successfully`, {
      mentor_type,
      userId: user.id,
    });

    res.json({
      status: "sent",
      data: result,
    });
  } catch (error) {
    console.error(`❌ Error sending mentor message:`, {
      error: error.message,
      stack: error.stack,
      mentor_type: req.body?.mentor_type,
      userId: req.body?.user?.id,
    });

    // Log error to database
    if (supabase && req.body?.user) {
      try {
        await supabase.from("webhook_logs").insert({
          event: "mentor_message",
          payload: req.body,
          mentor_type: req.body.mentor_type,
          user_id: req.body.user.id,
          status: "failed",
          error_message: error.message,
        });
      } catch (dbError) {
        console.error(`❌ Failed to log error to database:`, dbError);
      }
    }

    const statusCode = error.message.includes("timeout") ? 504 : 
                      error.message.includes("Network") ? 503 : 
                      500;

    res.status(statusCode).json({
      error: "Failed to send message",
      message: error.message,
    });
  }
});

/**
 * GET /api/mentor/sessions/:userId/:mentorType
 * Get mentor session history
 */
router.get("/sessions/:userId/:mentorType", async (req, res) => {
  try {
    if (!supabase) {
      return res.status(503).json({ error: "Supabase not configured" });
    }

    const { userId, mentorType } = req.params;

    const { data, error } = await supabase
      .from("mentor_sessions")
      .select("*")
      .eq("user_id", userId)
      .eq("mentor_type", mentorType)
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) throw error;

    res.json({ sessions: data || [] });
  } catch (error) {
    console.error("Error fetching sessions:", error);
    res.status(500).json({ error: "Failed to fetch sessions" });
  }
});

export default router;

