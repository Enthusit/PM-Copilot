import { api } from "./client";

export const sendMessage = (session_id, message) =>
  api("/message", "POST", { session_id, message });
