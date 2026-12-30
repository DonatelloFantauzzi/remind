import { create } from "zustand";
import request from "../../api/client.js";

export const useChatStore = create((set) => ({
  conversations: [],
  conversationsLoaded: false,
  conversationsError: null,

  messages: [],
  messagesLoaded: false,
  messagesError: null,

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
    set({ messagesLoaded: false, messagesError: null });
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
}));
