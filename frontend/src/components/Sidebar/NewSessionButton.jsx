import { useNavigate } from "react-router-dom";
import { useSessionStore } from "../../store/sessionStore";

export default function NewSessionButton() {
  const createSession = useSessionStore((s) => s.createSession);
  const navigate = useNavigate();

  const handleClick = async () => {
    const meta = await createSession();
    navigate(`/session/${meta.session_id}`);
  };

  return (
    <button
      onClick={handleClick}
      className="bg-blue p-3 rounded w-full mb-4"
    >
      + New PRD Session
    </button>
  );
}
