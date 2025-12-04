import { useState, KeyboardEvent, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Sparkles, Loader2 } from "lucide-react";
import { type MentorType, type User } from "@/lib/api";
import { getWebhookUrl } from "@/lib/fetchClient";
import toast from "react-hot-toast";

interface MessageComposerProps {
  mentorType: MentorType;
  user: User;
  onSend: (content: string) => void;
  onError?: (error: Error) => void;
}

const templates = [
  "Help me create a marketing strategy",
  "Review my business plan",
  "Generate content ideas",
];

const MessageComposer = ({ mentorType, user, onSend, onError }: MessageComposerProps) => {
  const [input, setInput] = useState("");
  const [showTemplates, setShowTemplates] = useState(false);
  const [loading, setLoading] = useState(false);
  const [webhookConfigured, setWebhookConfigured] = useState(true);

  // Check if webhook URL is configured on mount
  useEffect(() => {
    try {
      getWebhookUrl(mentorType);
      setWebhookConfigured(true);
    } catch (error) {
      setWebhookConfigured(false);
      console.error("❌ Webhook URL not configured:", error);
      toast.error("Webhook URL not configured. Please check your environment variables.", {
        duration: 10000,
      });
    }
  }, [mentorType]);

  const handleSend = async () => {
    if (!input.trim() || loading || !webhookConfigured) return;

    const messageContent = input.trim();
    setInput("");
    setLoading(true);

    try {
      console.log(`📤 Sending message via MessageComposer`, {
        mentorType,
        messageLength: messageContent.length,
        userId: user.id,
      });

      // Call parent's onSend handler - it will handle webhook call and response
      onSend(messageContent);
      
      // Note: Loading state is managed by parent component (Dashboard)
      // We reset loading here after a short delay to allow parent to take over
      setTimeout(() => {
        setLoading(false);
      }, 100);
    } catch (error) {
      console.error(`❌ Error in MessageComposer.handleSend:`, {
        mentorType,
        error: error instanceof Error ? error.message : String(error),
        userId: user.id,
      });

      const err = error instanceof Error ? error : new Error("Failed to send message");
      
      // Provide user-friendly error messages
      let errorMessage = err.message;
      if (err.message.includes("not configured") || err.message.includes("Webhook URL")) {
        errorMessage = "Webhook URL not configured. Please check your environment variables.";
        setWebhookConfigured(false);
      } else if (err.message.includes("timeout")) {
        errorMessage = "Request timed out. The webhook may be slow or unreachable. Please try again.";
      } else if (err.message.includes("Network") || err.message.includes("fetch")) {
        errorMessage = "Network error. Please check your connection and try again.";
      } else if (err.message.includes("404")) {
        errorMessage = "Webhook endpoint not found. Please check your webhook URL configuration.";
      } else if (err.message.includes("500")) {
        errorMessage = "Webhook server error. Please try again later.";
      }

      toast.error(errorMessage);
      setLoading(false);
      
      if (onError) {
        onError(err);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const useTemplate = (template: string) => {
    setInput(template);
    setShowTemplates(false);
  };

  return (
    <div className="border-t border-border bg-card p-4">
      {showTemplates && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 flex gap-2 flex-wrap"
        >
          {templates.map((template, i) => (
            <Button
              key={i}
              size="sm"
              variant="secondary"
              onClick={() => useTemplate(template)}
              className="text-xs"
            >
              {template}
            </Button>
          ))}
        </motion.div>
      )}

      <div className="flex gap-3">
        <Button
          size="icon"
          variant="ghost"
          onClick={() => setShowTemplates(!showTemplates)}
          className="shrink-0"
        >
          <Sparkles className="w-4 h-4" />
        </Button>

        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask your mentor anything..."
          className="min-h-[60px] resize-none"
        />

        <Button
          size="icon"
          onClick={handleSend}
          disabled={!input.trim() || loading || !webhookConfigured}
          className="shrink-0 bg-gradient-primary"
          title={!webhookConfigured ? "Webhook URL not configured" : "Send message"}
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </Button>
      </div>

      <div className="flex items-center justify-between mt-2">
        <p className="text-xs text-muted-foreground">
          Press Enter to send, Shift+Enter for new line
        </p>
        {loading && (
          <p className="text-xs text-muted-foreground animate-pulse">
            Sending...
          </p>
        )}
        {!webhookConfigured && (
          <p className="text-xs text-destructive">
            ⚠️ Webhook not configured
          </p>
        )}
      </div>
    </div>
  );
};

export default MessageComposer;
