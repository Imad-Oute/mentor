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

const supabase = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

/**
 * POST /api/webhook/n8n
 * Receive webhook callbacks from n8n
 */
router.post("/n8n", async (req, res) => {
  try {
    const { event, data, mentor_type, user_id } = req.body;

    // Log webhook callback
    if (supabase) {
      await supabase.from("webhook_logs").insert({
        event: event || "n8n_callback",
        payload: data || req.body,
        mentor_type,
        user_id,
        status: "success",
      });
    }

    // Handle different event types
    switch (event) {
      case "task_completed":
        if (supabase && data?.task_id) {
          await supabase
            .from("assistant_tasks")
            .update({
              status: "completed",
              result: data.result,
              updated_at: new Date().toISOString(),
            })
            .eq("id", data.task_id);
        }
        break;

      case "task_failed":
        if (supabase && data?.task_id) {
          await supabase
            .from("assistant_tasks")
            .update({
              status: "failed",
              result: data.error,
              updated_at: new Date().toISOString(),
            })
            .eq("id", data.task_id);
        }
        break;

      case "assistant_message":
        // Handle assistant response message
        if (supabase && data?.session_id && data?.message) {
          const { data: session } = await supabase
            .from("mentor_sessions")
            .select("transcript")
            .eq("id", data.session_id)
            .single();

          if (session) {
            const transcript = session.transcript || [];
            const newMessage = {
              role: "assistant",
              content: data.message,
              timestamp: new Date().toISOString(),
            };

            await supabase
              .from("mentor_sessions")
              .update({
                transcript: [...transcript, newMessage],
                updated_at: new Date().toISOString(),
              })
              .eq("id", data.session_id);
          }
        }
        break;

      default:
        console.log("Unknown webhook event:", event);
    }

    res.json({ status: "received", event });
  } catch (error) {
    console.error("Error processing webhook:", error);
    res.status(500).json({ error: "Failed to process webhook" });
  }
});

/**
 * GET /api/webhook/logs
 * Get webhook logs (admin only)
 */
router.get("/logs", async (req, res) => {
  try {
    if (!supabase) {
      return res.status(503).json({ error: "Supabase not configured" });
    }

    const { limit = 50, mentor_type, status } = req.query;

    let query = supabase
      .from("webhook_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(parseInt(limit));

    if (mentor_type) {
      query = query.eq("mentor_type", mentor_type);
    }

    if (status) {
      query = query.eq("status", status);
    }

    const { data, error } = await query;

    if (error) throw error;

    res.json({ logs: data || [] });
  } catch (error) {
    console.error("Error fetching webhook logs:", error);
    res.status(500).json({ error: "Failed to fetch logs" });
  }
});

export default router;

