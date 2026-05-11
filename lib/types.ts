export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatStore {
  conversations: Conversation[];
  currentConversationId: string | null;
  isSending: boolean;
  sidebarOpen: boolean;

  // Actions
  createNewConversation: () => string;
  selectConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  addMessage: (conversationId: string, message: Message) => void;
  updateMessage: (conversationId: string, messageId: string, content: string, isStreaming?: boolean) => void;
  setIsSending: (sending: boolean) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  updateConversationTitle: (conversationId: string, title: string) => void;

  // Computed
  getCurrentConversation: () => Conversation | null;
}

export interface SuggestionCard {
  icon: string;
  title: string;
  description: string;
  prompt: string;
}
