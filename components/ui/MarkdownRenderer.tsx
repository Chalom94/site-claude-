"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "./CodeBlock";

interface MarkdownRendererProps {
  content: string;
  isStreaming?: boolean;
}

export function MarkdownRenderer({ content, isStreaming }: MarkdownRendererProps) {
  return (
    <div className={`prose-dark ${isStreaming ? "streaming-cursor" : ""}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || "");
            const isBlock = match !== null;
            const codeStr = String(children).replace(/\n$/, "");

            if (isBlock) {
              return <CodeBlock language={match[1]}>{codeStr}</CodeBlock>;
            }

            return (
              <code
                className="px-1.5 py-0.5 rounded text-[0.8125em] font-mono"
                style={{
                  background: "rgba(124,92,191,0.15)",
                  color: "#c5b3f0",
                  border: "1px solid rgba(124,92,191,0.2)",
                }}
                {...props}
              >
                {children}
              </code>
            );
          },
          pre({ children }) {
            return <>{children}</>;
          },
          table({ children }) {
            return (
              <div className="overflow-x-auto my-3">
                <table className="w-full text-sm">{children}</table>
              </div>
            );
          },
          th({ children }) {
            return (
              <th className="px-3 py-2 text-left font-semibold text-text-primary border border-white/10 bg-primary/10">
                {children}
              </th>
            );
          },
          td({ children }) {
            return (
              <td className="px-3 py-2 border border-white/10 text-text-secondary">
                {children}
              </td>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-l-[3px] border-primary pl-4 my-2 text-text-secondary italic">
                {children}
              </blockquote>
            );
          },
          a({ children, href }) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light underline decoration-primary-light/40 hover:text-purple-300 transition-colors"
              >
                {children}
              </a>
            );
          },
          hr() {
            return <hr className="my-4 border-white/10" />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
