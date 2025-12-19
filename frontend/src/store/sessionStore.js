import { create } from "zustand";
import { getSessions, startSession, setSessionTitle } from "../api/sessions";

export const useSessionStore = create((set) => ({
  sessions: [],
  selectedSession: null,

  loadSessions: async () => {
    const res = await getSessions();
    set({ sessions: res.sessions || [] });
  },

  createSession: async () => {
    const meta = await startSession();
    set((state) => ({
      sessions: [...state.sessions, meta],
      selectedSession: meta.session_id
    }));
    return meta;
  },

  renameSession: async (session_id, title) => {
    await setSessionTitle(session_id, title);
    set((state) => ({
      sessions: state.sessions.map((s) =>
        s.session_id === session_id ? { ...s, title } : s
      )
    }));
  },

  selectSession: (session_id) =>
    set({ selectedSession: session_id })
}));
