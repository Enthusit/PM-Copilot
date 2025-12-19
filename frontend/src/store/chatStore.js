import { create } from "zustand";
import { sendMessage } from "../api/messages";

export const useChatStore = create((set, get) => ({
  messages: [],
  systemState: {
    mode: "",
    maturity: 0,
    gaps: []
  },
  completed: false,

  addUserMessage: (text) =>
    set((state) => ({
      messages: [...state.messages, { sender: "user", text }]
    })),

  addAssistantMessage: (text) =>
    set((state) => ({
      messages: [...state.messages, { sender: "assistant", text }]
    })),

  sendToBackend: async (session_id, text) => {
    const { addUserMessage, addAssistantMessage } = get();

    addUserMessage(text);

    const res = await sendMessage(session_id, text);

    addAssistantMessage(res.response || res.assistant);

    set({
      systemState: {
        mode: res.mode,
        maturity: res.maturity,
        gaps: res.gaps
      },
      completed: res.completed || false
    });

    return res;
  }
}));
