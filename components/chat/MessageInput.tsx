"use client";

import { useRef, useState, useCallback, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Paperclip, Square } from "lucide-react";
import { useChatStore } from "@/lib/store";
import { useChat } from "@/hooks/useChat";

export function MessageInput() {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isSending } = useChatStore();
  const { sendMessage } = useChat();

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    adjustHeight();
  };

  const handleSubmit = async () => {
    const trimmed = value.trim();
    if (!trimmed || isSending) return;
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    await sendMessage(trimmed);
    setTimeout(() => textareaRef.current?.focus(), 50);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSend = value.trim().length > 0 && !isSending;

  return (
    <div className="px-4 pb-4 pt-2">
      <div className="max-w-3xl mx-auto">
        <div className="input-area rounded-2xl px-4 py-3">
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Message AI…"
            rows={1}
            disabled={isSending}
            className="w-full bg-transparent text-text-primary placeholder-text-muted text-sm resize-none outline-none leading-relaxed max-h-[200px] overflow-y-auto disabled:opacity-50"
            style={{ minHeight: "24px" }}
          />

          {/* Actions row */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              {/* File upload */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-text-muted hover:text-text-secondary hover:bg-white/[0.05] transition-all duration-150"
                title="Attach file"
              >
                <Paperclip size={15} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                accept="image/*,.pdf,.txt,.md,.csv,.json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setValue((v) => v + (v ? " " : "") + `[${file.name}]`);
                    adjustHeight();
                  }
                  e.target.value = "";
                }}
              />

              <span className="text-[11px] text-text-muted ml-1 hidden sm:block">
                Shift+Enter for newline
              </span>
            </div>

            {/* Send / Stop button */}
            <AnimatePresence mode="wait">
              {isSending ? (
                <motion.button
                  key="stop"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-text-secondary hover:bg-white/15 transition-colors"
                  title="Stop generating"
                >
                  <Square size={13} fill="currentColor" />
                </motion.button>
              ) : (
                <motion.button
                  key="send"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={handleSubmit}
                  disabled={!canSend}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    canSend
                      ? "bg-primary hover:bg-primary-light shadow-glow-sm cursor-pointer"
                      : "bg-white/[0.05] text-text-muted cursor-not-allowed"
                  }`}
                  title="Send message (Enter)"
                >
                  <motion.div
                    animate={canSend ? { x: 0 } : { x: 0 }}
                    whileHover={canSend ? { x: 1 } : {}}
                  >
                    <Send size={14} className={canSend ? "text-white" : ""} />
                  </motion.div>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        <p className="text-center text-[11px] text-text-muted mt-2">
          AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </div>
  );
}
