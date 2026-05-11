"use client";

import { motion } from "framer-motion";
import { Sparkles, User } from "lucide-react";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";
import type { Message } from "@/lib/types";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"} group`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
          isUser
            ? "bg-gradient-to-br from-primary to-primary-dark shadow-glow-sm"
            : "bg-[#1a1a2e] border border-white/[0.08]"
        }`}
      >
        {isUser ? (
          <User size={14} className="text-white" />
        ) : (
          <Sparkles size={14} className="text-primary-light" />
        )}
      </div>

      {/* Bubble */}
      <div className={`max-w-[78%] ${isUser ? "items-end" : "items-start"} flex flex-col gap-1`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
            isUser
              ? "bg-user-bubble text-white rounded-tr-sm shadow-message"
              : "bg-card border border-white/[0.07] text-text-primary rounded-tl-sm shadow-message"
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap">{message.content}</p>
          ) : (
            <MarkdownRenderer
              content={message.content}
              isStreaming={message.isStreaming}
            />
          )}
        </div>

        {/* Timestamp */}
        <span className="text-[10px] text-text-muted px-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </div>
    </motion.div>
  );
}

export function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="flex gap-3"
    >
      <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[#1a1a2e] border border-white/[0.08]">
        <Sparkles size={14} className="text-primary-light" />
      </div>
      <div className="px-4 py-3.5 rounded-2xl rounded-tl-sm bg-card border border-white/[0.07] shadow-message">
        <div className="flex items-center gap-1.5">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    </motion.div>
  );
}
