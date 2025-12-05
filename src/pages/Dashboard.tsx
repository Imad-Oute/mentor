import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AgentList from "@/components/dashboard/AgentList";
import ChatWindow from "@/components/dashboard/ChatWindow";
import MessageComposer from "@/components/dashboard/MessageComposer";
import { Toaster, toast } from "react-hot-toast";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import { Link } from "react-router-dom";
import {
  getOrCreateSession,
  saveMessageToSupabase,
  type MentorType,
  type User,
} from "@/lib/api";
import sendMentorMessage from "@/api/sendMentorMessage";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EllipsisVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

type Agent = "ai-mindset" | "business-mentor" | "marketer-mentor" | "assistant";

const Dashboard = () => {
  const { user: authUser, session, signOut } = useAuth();
  const [selectedAgent, setSelectedAgent] = useState<Agent>("ai-mindset");
  const [messages, setMessages] = useState<any[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [userProfile, setUserProfile] = useState<User | null>(null);

  const handleSignOut = async () => {
    await signOut();
  };

  // Load user profile from database
  useEffect(() => {
    const loadUserProfile = async () => {
      if (!authUser) return;

      try {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", authUser.id)
          .single() as any; // Type assertion for new schema

        if (error) {
          // If user doesn't exist, create one
          if (error.code === "PGRST116") {
            const { data: newUser, error: createError } = await supabase
              .from("users")
              .insert({
                id: authUser.id,
                email: authUser.email,
                full_name: authUser.user_metadata?.full_name || null,
                plan: "free",
              } as any) // Type assertion for new schema
              .select()
              .single();

            if (createError) {
              console.error("Error creating user profile:", createError);
              // Use auth user data as fallback
              setUserProfile({
                id: authUser.id,
                email: authUser.email || "",
                full_name: authUser.user_metadata?.full_name,
                plan: "free",
              });
            } else {
              setUserProfile({
                id: newUser!.id,
                email: newUser!.email,
                full_name: newUser!.full_name || undefined,
                plan: newUser!.plan || undefined,
              });
            }
          } else {
            console.error("Error loading user profile:", error);
            // Use auth user data as fallback
            setUserProfile({
              id: authUser.id,
              email: authUser.email || "",
              full_name: authUser.user_metadata?.full_name,
              plan: "free",
            });
          }
        } else if (data) {
          setUserProfile({
            id: (data as any).id,
            email: (data as any).email,
            full_name: (data as any).full_name || undefined,
            plan: (data as any).plan || undefined,
          });
        }
      } catch (error) {
        console.error("Error loading user profile:", error);
        // Use auth user data as fallback
        setUserProfile({
          id: authUser.id,
          email: authUser.email || "",
          full_name: authUser.user_metadata?.full_name,
          plan: "free",
        });
      }
    };

    loadUserProfile();
  }, [authUser]);

  // Load session and messages when mentor changes
  useEffect(() => {
    if (!userProfile) return;

    const loadSession = async () => {
      try {
        setLoading(true);
        const session = await getOrCreateSession(userProfile.id, selectedAgent);
        setSessionId(session);

        // Only load from Supabase if configured
        if (import.meta.env.VITE_SUPABASE_URL) {
          // Load messages from the new messages table
          const { data, error } = await supabase
            .from("messages")
            .select("*")
            .eq("session_id", session)
            .order("created_at", { ascending: true });

          if (!error && data) {
            setMessages(
              data.map((msg: any) => ({
                id: msg.id,
                content: msg.content,
                role: msg.role,
                timestamp: msg.created_at,
              }))
            );
          }
        } else {
          // Start with empty messages if Supabase not configured
          setMessages([]);
        }
      } catch (error) {
        console.error("Error loading session:", error);
        // Don't show error toast if Supabase isn't configured
        if (import.meta.env.VITE_SUPABASE_URL) {
          toast.error("Failed to load session");
        }
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, [selectedAgent, userProfile]);

  const handleSendMessage = async (content: string) => {
    if (!sessionId || !userProfile) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      content,
      role: "user" as const,
      timestamp: new Date().toISOString(),
    };

    // Optimistically add user message
    setMessages((prev) => [...prev, userMessage]);
    setIsSending(true);

    try {
      // Save user message to Supabase
      await saveMessageToSupabase(sessionId, "user", content);

      // Send to webhook and get normalized text response
      const responseContent = await sendMentorMessage(selectedAgent, content, userProfile);

      // Create assistant message
      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        content: responseContent,
        role: "assistant" as const,
        timestamp: new Date().toISOString(),
      };

      // Add assistant message
      setMessages((prev) => [...prev, assistantMessage]);

      // Save assistant message to Supabase
      await saveMessageToSupabase(sessionId, "assistant", responseContent);

      console.log("✅ Message and response saved successfully");
    } catch (error: any) {
      console.error("Error sending message:", error);

      // Add error message to chat
      const errorMessage = {
        id: `error-${Date.now()}`,
        content: `Sorry, I encountered an error: ${error.message || "Failed to get response"}`,
        role: "assistant" as const,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, errorMessage]);
      toast.error(error.message || "Failed to send message");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="h-screen bg-background text-foreground flex flex-col">
      <Toaster position="top-right" />

      <div className="flex flex-1 overflow-hidden min-h-0">
        {/* Left Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 bg-card border-r border-border p-4 flex flex-col shrink-0"
        >
          <Link to="/" className="mb-8 block">
            <h1 className="text-2xl font-bold text-gradient">MyMentor</h1>
            <p className="text-sm text-muted-foreground">AI Execution System</p>
          </Link>

          <AgentList
            selectedAgent={selectedAgent}
            onSelectAgent={setSelectedAgent}
          />

          <div className="mt-auto pt-8">
            <div className="p-4 rounded-lg bg-secondary relative">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {userProfile?.full_name || userProfile?.email || "Loading..."}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {userProfile?.plan ? `${userProfile.plan.charAt(0).toUpperCase() + userProfile.plan.slice(1)} Plan` : "Loading..."}
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0 hover:bg-accent"
                    >
                      <EllipsisVertical className="h-4 w-4" />
                      <span className="sr-only">Open menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link to="/app/profile" className="cursor-pointer">
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/app/settings" className="cursor-pointer">
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive focus:text-destructive">
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Main Content Area - Chat */}
        <main className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
          <ChatWindow messages={messages} isLoading={isSending} />

          <div className="border-t border-border bg-card/60 p-4 shrink-0">
            {userProfile && (
              <MessageComposer
                mentorType={selectedAgent}
                user={userProfile}
                onSend={handleSendMessage}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
