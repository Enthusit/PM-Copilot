import { useEffect } from "react";
import { useSessionStore } from "../../store/sessionStore";
import SessionItem from "./SessionItem";

export default function SessionList() {
  const sessions = useSessionStore((s) => s.sessions);
  const loadSessions = useSessionStore((s) => s.loadSessions);

  useEffect(() => {
    loadSessions();
  }, []);

  return (
    <div className="mt-4">
      {sessions.map((s) => (
        <SessionItem key={s.session_id} session={s} />
      ))}
    </div>
  );
}
