import { api } from "./client";

export const getState = (session_id) =>
  api(`/debug_state?session_id=${session_id}`);
