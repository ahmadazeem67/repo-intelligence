import { create } from 'zustand'

export const useChatStore = create((set) => ({
  messages: [],
  loading: false,

  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),

  setLoading: (loading) => set({ loading }),

  clearMessages: () => set({ messages: [] }),
}))
