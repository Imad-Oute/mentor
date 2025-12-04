import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: string;
  actions?: string[];
}

interface ChatWindowProps {
  messages: Message[];
  isLoading?: boolean;
}

const ChatWindow = ({ messages, isLoading = false }: ChatWindowProps) => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when a new message is added or loading state toggles
  // Use rAF to avoid flicker and ensure the DOM has painted before scrolling
  const lastMessageId = messages.length > 0 ? messages[messages.length - 1].id : null;
  useEffect(() => {
    if (!bottomRef.current) return;
    const raf = requestAnimationFrame(() => {
      bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    });
    return () => cancelAnimationFrame(raf);
  }, [lastMessageId, isLoading]);

  // Smooth scroll on mount
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex-1 overflow-y-auto w-full"
    >
      {messages.length === 0 && !isLoading ? (
        <div className="h-full flex items-center justify-center px-6">
          <div className="text-center w-full max-w-2xl">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-primary flex items-center justify-center"
            >
              <span className="text-3xl">🧠</span>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl font-bold mb-2"
            >
              Start Your Mentorship
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-muted-foreground"
            >
              Ask me anything about strategy, execution, or growth.
            </motion.p>
          </div>
        </div>
      ) : (
        <div className="p-4 md:p-6 w-full max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {messages.map((message, index) => (
              <MessageBubble key={message.id} message={message} index={index} />
            ))}
            {isLoading && (
              <motion.div
                key="typing-indicator"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex justify-start mb-4"
              >
                <TypingIndicator />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      <div ref={bottomRef} className="h-4" />
    </div>
  );
};

export default ChatWindow;
