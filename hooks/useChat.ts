"use client";

import { useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { useChatStore } from "@/lib/store";
import type { Message } from "@/lib/types";

const AI_RESPONSES: Record<string, string> = {
  default: `I'm here to help! I can assist with a wide range of tasks including:

- **Writing & editing** — drafts, summaries, proofreading
- **Code & debugging** — any language, architecture advice
- **Research & analysis** — breaking down complex topics
- **Creative work** — brainstorming, storytelling, design ideas

What would you like to explore today?`,

  code: `Sure! Here's an example in **TypeScript**:

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

async function fetchUser(id: string): Promise<User | null> {
  try {
    const response = await fetch(\`/api/users/\${id}\`);
    if (!response.ok) throw new Error("User not found");
    return response.json();
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
}

// Usage
const user = await fetchUser("user_123");
if (user) {
  console.log(\`Welcome, \${user.name}!\`);
}
\`\`\`

This uses **async/await** for clean async handling and proper TypeScript types. Want me to explain any part or adapt it to your use case?`,

  python: `Here's a clean Python example:

\`\`\`python
from dataclasses import dataclass
from typing import Optional
import httpx

@dataclass
class User:
    id: str
    name: str
    email: str

async def fetch_user(user_id: str) -> Optional[User]:
    """Fetch a user by ID from the API."""
    async with httpx.AsyncClient() as client:
        response = await client.get(f"/api/users/{user_id}")
        response.raise_for_status()
        data = response.json()
        return User(**data)
\`\`\`

Key highlights:
1. Uses **dataclasses** for clean data modeling
2. **httpx** for async HTTP requests
3. Proper type hints throughout

Want me to add error handling or expand this?`,

  react: `Here's a clean React component with hooks:

\`\`\`tsx
import { useState, useEffect } from "react";

interface Post {
  id: number;
  title: string;
  body: string;
}

export function PostList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load posts");
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="animate-pulse">Loading...</div>;
  if (error) return <div className="text-red-400">{error}</div>;

  return (
    <ul className="space-y-4">
      {posts.map((post) => (
        <li key={post.id} className="p-4 rounded-lg bg-card">
          <h3 className="font-semibold">{post.title}</h3>
          <p className="text-sm text-secondary mt-1">{post.body}</p>
        </li>
      ))}
    </ul>
  );
}
\`\`\`

This pattern is clean, handles all loading states, and types everything properly.`,

  hello: `Hello! Great to meet you. I'm your AI assistant — built to be **fast, thoughtful, and genuinely helpful**.

Here's what I can do for you:

| Capability | Examples |
|---|---|
| 💻 Code | Debug, write, explain any language |
| ✍️ Writing | Essays, emails, summaries, creative |
| 🧠 Analysis | Data, research, complex reasoning |
| 🎨 Ideas | Brainstorming, design, strategy |

Just ask me anything — I'm here to help!`,

  explain: `Great question! Let me break it down clearly.

**The core concept** is about separating concerns and managing complexity as your system scales.

Think of it like layers:

1. **Presentation layer** — What the user sees (UI components)
2. **Business logic layer** — The rules and transformations (hooks, services)
3. **Data layer** — How data is stored and fetched (API, database)

The key insight is that each layer should **only depend on the layer below it**, never above. This makes testing easier, refactoring safer, and the codebase more maintainable.

> "Good architecture is about making the right decisions early so future changes stay cheap." — Robert C. Martin

Does this help clarify things? I can dive deeper into any part.`,

  help: `Of course! Here's how I can help you most effectively:

**Be specific** — The more context you give, the better my answers will be.

\`\`\`
❌ "Fix my code"
✅ "Fix this TypeScript error in my useEffect hook: [paste code]"
\`\`\`

**Things I'm great at:**
- Writing and reviewing code (any language)
- Explaining complex concepts simply
- Drafting documents, emails, or content
- Brainstorming ideas and solutions
- Debugging and troubleshooting

**Tips:**
- Paste code directly — I'll syntax-highlight it automatically
- Ask follow-ups — I maintain context throughout our conversation
- Say "be concise" or "go deep" to control response length

What can I help you with?`,
};

function getAIResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (lower.includes("python")) return AI_RESPONSES.python;
  if (lower.includes("react") || lower.includes("component") || lower.includes("jsx") || lower.includes("tsx")) return AI_RESPONSES.react;
  if (lower.includes("code") || lower.includes("function") || lower.includes("typescript") || lower.includes("javascript")) return AI_RESPONSES.code;
  if (lower.includes("hello") || lower.includes("hi ") || lower === "hi" || lower.includes("hey")) return AI_RESPONSES.hello;
  if (lower.includes("explain") || lower.includes("what is") || lower.includes("how does") || lower.includes("why")) return AI_RESPONSES.explain;
  if (lower.includes("help") || lower.includes("can you") || lower.includes("what can")) return AI_RESPONSES.help;

  return AI_RESPONSES.default;
}

export function useChat() {
  const {
    currentConversationId,
    createNewConversation,
    addMessage,
    updateMessage,
    setIsSending,
    updateConversationTitle,
  } = useChatStore();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      let convId = currentConversationId;
      if (!convId) {
        convId = createNewConversation();
      }

      const userMessage: Message = {
        id: uuidv4(),
        role: "user",
        content: content.trim(),
        timestamp: new Date(),
      };
      addMessage(convId, userMessage);

      // Auto-title from first message
      const words = content.trim().split(/\s+/).slice(0, 6).join(" ");
      updateConversationTitle(convId, words.length > 40 ? words.slice(0, 40) + "…" : words);

      setIsSending(true);

      // Simulate thinking delay
      await new Promise((r) => setTimeout(r, 800 + Math.random() * 600));

      const responseText = getAIResponse(content);
      const assistantMessage: Message = {
        id: uuidv4(),
        role: "assistant",
        content: "",
        timestamp: new Date(),
        isStreaming: true,
      };
      addMessage(convId, assistantMessage);
      setIsSending(false);

      // Stream character by character
      let streamed = "";
      const chars = responseText.split("");
      const CHUNK = 3; // stream N chars at a time for speed
      for (let i = 0; i < chars.length; i += CHUNK) {
        streamed += chars.slice(i, i + CHUNK).join("");
        updateMessage(convId, assistantMessage.id, streamed, true);
        await new Promise((r) => setTimeout(r, 12));
      }

      updateMessage(convId, assistantMessage.id, responseText, false);
    },
    [currentConversationId, createNewConversation, addMessage, updateMessage, setIsSending, updateConversationTitle]
  );

  return { sendMessage };
}
