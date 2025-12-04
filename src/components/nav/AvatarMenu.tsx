import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface ProfileState {
  full_name?: string | null;
  avatar_url?: string | null;
  plan?: string | null;
  created_at?: string | null;
}

const AvatarMenu = () => {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<ProfileState>({});
  const navigate = useNavigate();

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return;
      try {
        const { data } = await supabase
          .from("user_profiles")
          .select("full_name, avatar_url, created_at")
          .eq("id", user.id)
          .maybeSingle();

        setProfile({
          full_name: data?.full_name ?? user.user_metadata?.full_name ?? user.email ?? "User",
          avatar_url: data?.avatar_url ?? null,
          created_at: data?.created_at ?? null,
          plan: "free",
        });
      } catch {
        setProfile({
          full_name: user.user_metadata?.full_name ?? user.email ?? "User",
          plan: "free",
        });
      }
    };
    loadProfile();
  }, [user]);

  const initials = (name?: string | null, email?: string | null) => {
    const source = name || email || "U";
    return source
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild aria-haspopup="menu" aria-expanded="false">
        <Button variant="ghost" className="flex items-center space-x-2 h-auto py-2" aria-label="User menu">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt="User avatar"
              className="h-9 w-9 rounded-full object-cover"
            />
          ) : (
            <div className="h-9 w-9 rounded-full bg-gradient-primary text-white font-semibold flex items-center justify-center">
              {initials(profile.full_name, user?.email || undefined)}
            </div>
          )}
          <div className="text-left hidden sm:block">
            <p className="text-sm font-medium leading-tight">
              {profile.full_name || "User"}
            </p>
            <p className="text-xs text-muted-foreground">
              {profile.plan ? `${profile.plan.charAt(0).toUpperCase() + profile.plan.slice(1)} Plan` : "Free Plan"}
            </p>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56" aria-label="Profile menu">
        <DropdownMenuLabel className="flex flex-col">
          <span className="font-medium">{profile.full_name || "User"}</span>
          <span className="text-xs text-muted-foreground">{user?.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/app/profile" className="flex items-center cursor-pointer">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/app/dashboard" className="flex items-center cursor-pointer">Dashboard</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/app/settings" className="flex items-center cursor-pointer">Settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AvatarMenu;


