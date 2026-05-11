"use client";

import { motion } from "framer-motion";
import { Sparkles, Code2, BookOpen, Lightbulb } from "lucide-react";
import { useChat } from "@/hooks/useChat";

const SUGGESTIONS = [
  {
    icon: Code2,
    title: "Write some code",
    description: "Generate a TypeScript function with types",
    prompt: "Write a TypeScript async function to fetch and cache user data from an API",
  },
  {
    icon: BookOpen,
    title: "Explain a concept",
    description: "Break down something complex",
    prompt: "Explain how React's reconciliation algorithm works",
  },
  {
    icon: Lightbulb,
    title: "Brainstorm ideas",
    description: "Explore creative solutions",
    prompt: "Help me brainstorm product features for a next-gen AI assistant app",
  },
  {
    icon: Sparkles,
    title: "Help me write",
    description: "Draft or refine any content",
    prompt: "Help me write a compelling README for an open-source project",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export function WelcomeScreen() {
  const { sendMessage } = useChat();

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 pb-8 select-none">
      {/* Logo / heading */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="flex flex-col items-center mb-10"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center mb-5 shadow-glow-primary">
          <Sparkles className="text-white" size={28} />
        </div>
        <h1 className="text-3xl font-semibold text-text-primary tracking-tight mb-2">
          How can I help you?
        </h1>
        <p className="text-text-secondary text-center max-w-sm leading-relaxed">
          Ask me anything — code, writing, analysis, or creative ideas.
        </p>
      </motion.div>

      {/* Suggestion cards */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl"
      >
        {SUGGESTIONS.map((s) => {
          const Icon = s.icon;
          return (
            <motion.button
              key={s.title}
              variants={item}
              onClick={() => sendMessage(s.prompt)}
              className="suggestion-card text-left p-4 rounded-2xl group cursor-pointer"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 transition-colors">
                  <Icon size={15} className="text-primary-light" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary group-hover:text-white transition-colors">
                    {s.title}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5 leading-snug">
                    {s.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
