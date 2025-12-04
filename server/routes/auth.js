import express from "express";
import { createClient } from "@supabase/supabase-js";
import { verifyToken } from "../middleware/authMiddleware.js";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Load .env from project root
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, "..", "..", ".env") });

const router = express.Router();

// Initialize Supabase client with service role for admin operations
const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.warn("⚠️  Supabase service role key not found. Some features may not work.");
}

const supabase = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey)
  : null;

/**
 * GET /api/auth/profile
 * Get authenticated user's profile
 * Protected route - requires valid JWT token
 */
router.get("/profile", verifyToken, async (req, res) => {
  try {
    if (!supabase) {
      return res.status(503).json({ error: "Database service unavailable" });
    }

    const userId = req.user.id;

    // Get user profile from users table
    const { data: userProfile, error: profileError } = await supabase
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (profileError && profileError.code !== "PGRST116") {
      // User doesn't exist in users table, create one
      if (profileError.code === "PGRST116") {
        const { data: newUser, error: createError } = await supabase
          .from("users")
          .insert({
            id: userId,
            email: req.user.email,
            full_name: req.user.user_metadata?.full_name || null,
            plan: "free",
          })
          .select()
          .single();

        if (createError) {
          console.error("Error creating user profile:", createError);
          // Return auth user data as fallback
          return res.json({
            id: req.user.id,
            email: req.user.email,
            full_name: req.user.user_metadata?.full_name || null,
            plan: "free",
            created_at: req.user.created_at,
          });
        }

        return res.json({
          id: newUser.id,
          email: newUser.email,
          full_name: newUser.full_name,
          plan: newUser.plan,
          created_at: newUser.created_at,
          updated_at: newUser.updated_at,
        });
      }

      throw profileError;
    }

    res.json({
      id: userProfile.id,
      email: userProfile.email,
      full_name: userProfile.full_name,
      plan: userProfile.plan,
      created_at: userProfile.created_at,
      updated_at: userProfile.updated_at,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: "Failed to fetch user profile" });
  }
});

/**
 * PUT /api/auth/profile
 * Update authenticated user's profile
 * Protected route - requires valid JWT token
 */
router.put("/profile", verifyToken, async (req, res) => {
  try {
    if (!supabase) {
      return res.status(503).json({ error: "Database service unavailable" });
    }

    const userId = req.user.id;
    const { full_name, plan } = req.body;

    // Only allow updating certain fields
    const updateData = {};
    if (full_name !== undefined) updateData.full_name = full_name;
    if (plan !== undefined) updateData.plan = plan;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: "No valid fields to update" });
    }

    const { data: updatedUser, error } = await supabase
      .from("users")
      .update(updateData)
      .eq("id", userId)
      .select()
      .single();

    if (error) {
      // If user doesn't exist, create one
      if (error.code === "PGRST116") {
        const { data: newUser, error: createError } = await supabase
          .from("users")
          .insert({
            id: userId,
            email: req.user.email,
            full_name: full_name || req.user.user_metadata?.full_name || null,
            plan: plan || "free",
          })
          .select()
          .single();

        if (createError) {
          throw createError;
        }

        return res.json({
          id: newUser.id,
          email: newUser.email,
          full_name: newUser.full_name,
          plan: newUser.plan,
          created_at: newUser.created_at,
          updated_at: newUser.updated_at,
        });
      }

      throw error;
    }

    res.json({
      id: updatedUser.id,
      email: updatedUser.email,
      full_name: updatedUser.full_name,
      plan: updatedUser.plan,
      created_at: updatedUser.created_at,
      updated_at: updatedUser.updated_at,
    });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ error: "Failed to update user profile" });
  }
});

export default router;

