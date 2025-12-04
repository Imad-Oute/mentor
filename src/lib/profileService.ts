import type { SupabaseClient } from "@supabase/supabase-js";

export interface UserProfile {
  id: string;
  full_name?: string | null;
  avatar_url?: string | null;
  company?: string | null;
  title?: string | null;
  location?: string | null;
  timezone?: string | null;
  bio?: string | null;
  website?: string | null;
  preferences?: Record<string, any> | null;
  created_at?: string;
  updated_at?: string;
}

export async function getProfile(supabaseClient: SupabaseClient, userId: string): Promise<UserProfile | null> {
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError) throw authError;
  if (!user || user.id !== userId) throw new Error("Unauthorized");

  const { data, error } = await supabaseClient
    .from("user_profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;
  return data as UserProfile | null;
}

export async function upsertProfile(supabaseClient: SupabaseClient, profile: UserProfile): Promise<UserProfile> {
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError) throw authError;
  if (!user || user.id !== profile.id) throw new Error("Unauthorized");

  const { data, error } = await supabaseClient
    .from("user_profiles")
    .upsert(
      {
        ...profile,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    )
    .select("*")
    .single();

  if (error) throw error;
  return data as UserProfile;
}

export async function uploadAvatar(
  supabaseClient: SupabaseClient,
  userId: string,
  file: File
): Promise<{ path: string; url: string }> {
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError) throw authError;
  if (!user || user.id !== userId) throw new Error("Unauthorized");

  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `avatars/${userId}/${fileName}`;

  const { error: uploadError } = await supabaseClient.storage.from("avatars").upload(filePath, file, {
    cacheControl: "3600",
    upsert: false,
  });
  if (uploadError) throw uploadError;

  // Prefer signed URL; fallback to public URL if bucket is public
  const { data: signed } = await supabaseClient.storage.from("avatars").createSignedUrl(filePath, 60 * 60 * 24 * 7);
  if (signed?.signedUrl) {
    return { path: filePath, url: signed.signedUrl };
  }
  const { data: pub } = supabaseClient.storage.from("avatars").getPublicUrl(filePath);
  return { path: filePath, url: pub.publicUrl };
}

export async function deleteAvatar(supabaseClient: SupabaseClient, path: string) {
  const { data: { user }, error: authError } = await supabaseClient.auth.getUser();
  if (authError) throw authError;
  if (!user) throw new Error("Unauthorized");
  if (!path) return;
  const { error } = await supabaseClient.storage.from("avatars").remove([path]);
  if (error) throw error;
}

export default {
  getProfile,
  upsertProfile,
  uploadAvatar,
  deleteAvatar,
};


