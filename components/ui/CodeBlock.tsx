"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeBlockProps {
  language?: string;
  children: string;
}

export function CodeBlock({ language = "text", children }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group rounded-xl overflow-hidden my-3 border border-white/[0.07]">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#161622] border-b border-white/[0.06]">
        <span className="text-xs font-mono text-text-secondary tracking-wide">
          {language}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors duration-150 px-2 py-1 rounded-md hover:bg-white/[0.06]"
        >
          {copied ? (
            <>
              <Check size={13} className="text-green-400" />
              <span className="text-green-400">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{
          margin: 0,
          padding: "1rem 1.25rem",
          background: "#13131d",
          fontSize: "0.8125rem",
          lineHeight: "1.65",
          fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
        }}
        showLineNumbers={children.split("\n").length > 5}
        lineNumberStyle={{
          color: "rgba(255,255,255,0.2)",
          paddingRight: "1.5em",
          minWidth: "2.5em",
          userSelect: "none",
        }}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  );
}
