import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabaseClient";
import { getProfile, upsertProfile, type UserProfile } from "@/lib/profileService";
import AvatarUploader from "./AvatarUploader";
import ProfileForm from "./ProfileForm";
import AccountActions from "./AccountActions";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      setLoading(true);
      try {
        let data = await getProfile(supabase, user.id);
        if (!data) {
          data = await upsertProfile(supabase, {
            id: user.id,
            full_name: user.user_metadata?.full_name || "",
          });
        }
        setProfile(data);
      } catch (err: any) {
        toast.error(err?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-sm text-muted-foreground">Please sign in to view your profile.</p>
      </div>
    );
  }

  if (loading || !profile) {
    return (
      <div className="min-h-screen bg-background relative">
        {/* Dashboard Button - Top Right */}
        <div className="absolute top-6 right-6 z-10">
          <Button
            asChild
            className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-md"
          >
            <Link to="/dashboard">Dashboard</Link>
          </Button>
        </div>

        {/* Loading Content - Centered */}
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="h-6 w-40 bg-muted rounded animate-pulse mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-48 bg-muted rounded animate-pulse" />
            <div className="md:col-span-2 space-y-3">
              <div className="h-10 bg-muted rounded animate-pulse" />
              <div className="h-10 bg-muted rounded animate-pulse" />
              <div className="h-24 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      {/* Dashboard Button - Top Right */}
      <div className="absolute top-6 right-6 z-10">
        <Button
          asChild
          className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-md"
        >
          <Link to="/dashboard">Dashboard</Link>
        </Button>
      </div>

      {/* Profile Content - Centered */}
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <h1 className="text-2xl font-bold mb-6 text-foreground">Your Profile</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-6">
          <div className="p-4 rounded-lg border border-border bg-card">
            <h2 className="text-sm font-semibold mb-3">Avatar</h2>
            <AvatarUploader
              userId={user.id}
              currentUrl={profile.avatar_url}
              onUploaded={(url) => setProfile({ ...profile, avatar_url: url })}
            />
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <h2 className="text-sm font-semibold mb-2">Account</h2>
            <p className="text-xs text-muted-foreground mb-4">
              Plan: Free • Joined: {new Date(profile.created_at || user.created_at || Date.now()).toLocaleDateString()}
            </p>
            <AccountActions />
          </div>
        </div>

        <div className="md:col-span-2 p-4 rounded-lg border border-border bg-card">
          <h2 className="text-sm font-semibold mb-3">Profile</h2>
          <ProfileForm
            profile={profile}
            onSaved={(p) => setProfile(p)}
          />
        </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;


