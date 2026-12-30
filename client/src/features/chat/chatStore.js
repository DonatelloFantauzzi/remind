import { create } from "zustand";
import request from "../../api/client.js";

export const useChatStore = create((set) => ({
  conversations: [],
  conversationsLoaded: false,
  conversationsError: null,

  messages: [],
  messagesLoaded: false,
  messagesError: null,

  pendingQuestion: null,
  askError: null,

  openConversationId: undefined,
  pendingConversationId: undefined,

  loadConversations: async () => {
    let data;
    set({ conversationsLoaded: false, conversationsError: null });
    try {
      data = await request("/chat");
    } catch (error) {
      set({ conversationsLoaded: true, conversationsError: error.message });
      return;
    }

    set({
      conversations: data.conversations,
      conversationsLoaded: true,
      conversationsError: null,
    });
  },

  loadMessages: async (conversationId) => {
    let data;
    set({
      messagesLoaded: false,
      messagesError: null,
      askError: null,
      openConversationId: conversationId,
    });
    try {
      data = await request(`/chat/${conversationId}`);
    } catch (error) {
      set({ messagesLoaded: true, messagesError: error.message });
      return;
    }

    set({
      messages: data.messages,
      messagesLoaded: true,
      messagesError: null,
    });
  },

  sendQuestion: async (question, conversationId) => {
    let data;
    set({
      pendingQuestion: question,
      pendingConversationId: conversationId,
      askError: null,
    });

    try {
      data = await request("/chat", {
        method: "POST",
        body: { question, conversationId },
      });
    } catch (error) {
      set({ pendingQuestion: null, askError: error.message });
      return;
    }

    const userMessage = {
      content: question,
      sources: [],
      role: "user",
      id: crypto.randomUUID(),
    };

    const assistantMessage = {
      content: data.answer,
      sources: data.sources,
      role: "assistant",
      id: crypto.randomUUID(),
    };

    const newConversation = {
      id: data.conversationId,
      title: question,
      updated_at: new Date().toISOString(),
    };

    set((state) => {
      if (state.openConversationId !== conversationId) {
        return { pendingQuestion: null };
      }
      const nextMessages = [...state.messages, userMessage, assistantMessage];
      return { messages: nextMessages, pendingQuestion: null };
    });

    if (!conversationId) {
      set((state) => {
        const nextConversations = [newConversation, ...state.conversations];
        return { conversations: nextConversations };
      });
    } else {
      set((state) => {
        const currentConversation = state.conversations.find(
          (conversation) => conversation.id === conversationId,
        );

        if (!currentConversation) {
          return {};
        }

        const otherConversations = state.conversations.filter(
          (conversation) => conversation.id !== conversationId,
        );

        return { conversations: [currentConversation, ...otherConversations] };
      });
    }

    return data.conversationId;
  },

  clearMessages: async () => {
    set({
      messages: [],
      messagesLoaded: true,
      messagesError: null,
      askError: null,
      openConversationId: undefined,
    });
  },
}));
