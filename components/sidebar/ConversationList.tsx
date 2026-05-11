"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Trash2 } from "lucide-react";
import { useChatStore } from "@/lib/store";
import type { Conversation } from "@/lib/types";
import { useState } from "react";

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onSelect: () => void;
  onDelete: (e: React.MouseEvent) => void;
}

function ConversationItem({ conversation, isActive, onSelect, onDelete }: ConversationItemProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -8, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onSelect}
      className={`
        relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer
        transition-all duration-150 group
        ${isActive
          ? "bg-primary/15 border border-primary/25 text-text-primary"
          : "hover:bg-white/[0.04] border border-transparent hover:border-white/[0.06] text-text-secondary hover:text-text-primary"
        }
      `}
    >
      <MessageSquare
        size={14}
        className={`flex-shrink-0 transition-colors ${isActive ? "text-primary-light" : "text-text-muted group-hover:text-text-secondary"}`}
      />
      <span className="flex-1 text-xs font-medium truncate pr-1">
        {conversation.title}
      </span>

      {/* Delete button */}
      <AnimatePresence>
        {(hovered || isActive) && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.1 }}
            onClick={onDelete}
            className="flex-shrink-0 w-5 h-5 flex items-center justify-center rounded-md
              text-text-muted hover:text-red-400 hover:bg-red-400/10 transition-colors"
          >
            <Trash2 size={11} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="active-indicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-primary-light"
        />
      )}
    </motion.div>
  );
}

export function ConversationList() {
  const { conversations, currentConversationId, selectConversation, deleteConversation } =
    useChatStore();

  if (conversations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
        <MessageSquare size={24} className="text-text-muted mb-2 opacity-40" />
        <p className="text-xs text-text-muted">No conversations yet</p>
        <p className="text-xs text-text-muted opacity-60 mt-0.5">Start a new chat above</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-0.5 overflow-y-auto flex-1 px-2 py-1">
      <p className="px-1 pb-1 text-[10px] font-semibold text-text-muted uppercase tracking-wider">
        Recent
      </p>
      <AnimatePresence mode="popLayout">
        {conversations.map((conv) => (
          <ConversationItem
            key={conv.id}
            conversation={conv}
            isActive={conv.id === currentConversationId}
            onSelect={() => selectConversation(conv.id)}
            onDelete={(e) => {
              e.stopPropagation();
              deleteConversation(conv.id);
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
