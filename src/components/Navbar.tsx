import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AvatarMenu from "@/components/nav/AvatarMenu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, X, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabaseClient";

interface NavbarProps {
  variant?: "marketing" | "app";
}

const Navbar = ({ variant = "marketing" }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const { user, signOut, loading } = useAuth();
  const location = useLocation();

  // Load user profile
  useEffect(() => {
    const loadUserProfile = async () => {
      if (!user) {
        setUserProfile(null);
        return;
      }

      try {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single();

        if (!error && data) {
          setUserProfile(data);
        } else {
          // Fallback to auth user metadata
          setUserProfile({
            id: user.id,
            email: user.email,
            full_name: user.user_metadata?.full_name,
            plan: "free",
          });
        }
      } catch (error) {
        // Fallback to auth user metadata
        setUserProfile({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name,
          plan: "free",
        });
      }
    };

    loadUserProfile();
  }, [user]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isAppVariant = variant === "app";

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/features", label: "Features" },
    { to: "/pricing", label: "Pricing" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  // Only show dashboard link if authenticated
  if (user) {
    navLinks.push({ to: "/dashboard", label: "Dashboard" });
  }

  const getInitials = (name?: string, email?: string) => {
    if (name) {
      return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    if (email) {
      return email[0].toUpperCase();
    }
    return "U";
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const navWrapperClasses =
    isAppVariant && !isScrolled
      ? "bg-background border-b border-border"
      : isScrolled || isAppVariant
        ? "bg-background/80 backdrop-blur-lg border-b border-border"
        : "bg-transparent";

  const mobileMenuBackground = isAppVariant ? "bg-background" : "";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navWrapperClasses}`}
    >
      <div className={isAppVariant ? "px-6" : "container mx-auto px-4"}>
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold">MyMentor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to ? "text-primary" : "text-muted-foreground"
                } ${isAppVariant ? "hover:text-primary" : "hover:text-primary"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {isAppVariant && user ? (
            <div className="hidden md:flex items-center space-x-4">
              <AvatarMenu />
            </div>
          ) : !isAppVariant && !user ? (
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button size="sm" className="bg-gradient-primary hover:shadow-glow transition-all" asChild>
                <Link to="/signup">Start Free</Link>
              </Button>
            </div>
          ) : !isAppVariant && user ? (
            <div className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard">Dashboard</Link>
              </Button>
              <AvatarMenu />
            </div>
          ) : null}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden py-4 border-t border-border ${mobileMenuBackground}`}>
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location.pathname === link.to ? "text-primary" : "text-muted-foreground"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {user ? (
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-gradient-primary text-white font-semibold flex items-center justify-center">
                      {getInitials(userProfile?.full_name, userProfile?.email || user.email)}
                    </div>
                    <div>
                      <p className="text-sm font-medium leading-tight">
                        {userProfile?.full_name || userProfile?.email || user.email || "User"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {userProfile?.plan ? `${userProfile.plan.charAt(0).toUpperCase() + userProfile.plan.slice(1)} Plan` : "Free Plan"}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start"
                    onClick={handleSignOut}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-4 border-t border-border">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                  </Button>
                  <Button size="sm" className="bg-gradient-primary" asChild>
                    <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>Start Free</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
