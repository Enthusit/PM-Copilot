import { api } from "./client";

export const startSession = () =>
  api("/start_session", "POST");

export const getSessions = () =>
  api("/sessions");

export const setSessionTitle = (session_id, title) =>
  api("/set_session_title", "POST", { session_id, title });
