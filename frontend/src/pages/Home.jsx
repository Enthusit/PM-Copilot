import { useSessionStore } from "../store/sessionStore";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const loadSessions = useSessionStore((s) => s.loadSessions);
  const createSession = useSessionStore((s) => s.createSession);
  const navigate = useNavigate();

  useEffect(() => {
    loadSessions();
  }, []);

  const handleNew = async () => {
    const meta = await createSession();
    navigate(`/session/${meta.session_id}`);
  };

  return (
    <div className="flex h-screen justify-center items-center flex-col">
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Product PRD Builder
      </h1>
      <button onClick={handleNew} className="bg-blue p-4 rounded">
        Start New PRD Session
      </button>
    </div>
  );
}
