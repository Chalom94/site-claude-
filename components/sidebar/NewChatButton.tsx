"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useChatStore } from "@/lib/store";

export function NewChatButton() {
  const { createNewConversation } = useChatStore();

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={createNewConversation}
      className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-xl
        bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/40
        text-text-primary text-sm font-medium
        transition-all duration-200 group"
    >
      <div className="w-6 h-6 rounded-lg bg-primary/20 group-hover:bg-primary/30 flex items-center justify-center transition-colors flex-shrink-0">
        <Plus size={14} className="text-primary-light" />
      </div>
      <span className="truncate">New Chat</span>
    </motion.button>
  );
}
