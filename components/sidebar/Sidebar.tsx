"use client";

import { Sparkles, Settings, User } from "lucide-react";
import { NewChatButton } from "./NewChatButton";
import { ConversationList } from "./ConversationList";

export function Sidebar() {
  return (
    <aside className="flex flex-col h-full w-[260px] bg-surface sidebar-border overflow-hidden">
      {/* Header / Logo */}
      <div className="flex items-center gap-2.5 px-4 pt-4 pb-3">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center flex-shrink-0 shadow-glow-sm">
          <Sparkles size={14} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-text-primary tracking-tight leading-none">
            Claude AI
          </h1>
          <p className="text-[10px] text-text-muted mt-0.5">Your AI assistant</p>
        </div>
      </div>

      {/* New Chat Button */}
      <div className="px-3 pb-3">
        <NewChatButton />
      </div>

      {/* Divider */}
      <div className="h-px bg-white/[0.05] mx-3 mb-2" />

      {/* Conversation List */}
      <div className="flex-1 overflow-hidden flex flex-col min-h-0">
        <ConversationList />
      </div>

      {/* Divider */}
      <div className="h-px bg-white/[0.05] mx-3 mt-2" />

      {/* User profile / footer */}
      <div className="px-3 py-3">
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/[0.04] cursor-pointer transition-colors group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/60 to-primary-dark/80 flex items-center justify-center flex-shrink-0">
            <User size={13} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-text-primary truncate">User</p>
            <p className="text-[10px] text-text-muted truncate">Free plan</p>
          </div>
          <Settings
            size={13}
            className="text-text-muted group-hover:text-text-secondary transition-colors flex-shrink-0"
          />
        </div>
      </div>
    </aside>
  );
}
