import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Plus, Copy, Check } from "lucide-react";
import toast from "react-hot-toast";
import { forwardRef, useState } from "react";
import MarkdownRenderer from "./MarkdownRenderer";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: string;
  actions?: string[];
}

interface MessageBubbleProps {
  message: Message;
  index: number;
}

const MessageBubble = forwardRef<HTMLDivElement, MessageBubbleProps>(({ message, index }: MessageBubbleProps, ref) => {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCreateTask = (action: string) => {
    toast.success(`Task created: ${action}`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy");
    }
  };

  return (
    <motion.div
      ref={ref as any}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}
    >
      <div className={`max-w-[85%] md:max-w-[75%] ${isUser ? "order-2" : "order-1"}`}>
        <div
          className={`rounded-2xl p-4 shadow-sm ${
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border"
          }`}
        >
          {isUser ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          ) : (
            <MarkdownRenderer>{message.content}</MarkdownRenderer>
          )}

          {message.actions && message.actions.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border/20 flex flex-wrap gap-2">
              {message.actions.map((action, i) => (
                <Button
                  key={i}
                  size="sm"
                  variant="outline"
                  onClick={() => handleCreateTask(action)}
                  className="text-xs"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  {action}
                </Button>
              ))}
            </div>
          )}

          {/* Copy button for assistant messages */}
          {!isUser && (
            <div className="mt-2 flex justify-end">
              <Button
                size="sm"
                variant="ghost"
                onClick={handleCopy}
                className="h-7 px-2 text-xs"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 mr-1" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 mr-1" />
                    Copy
                  </>
                )}
              </Button>
            </div>
          )}
        </div>

        <p className="text-xs text-muted-foreground mt-1 px-2">
          {new Date(message.timestamp).toLocaleTimeString()}
        </p>
      </div>
    </motion.div>
  );
});

export default MessageBubble;
