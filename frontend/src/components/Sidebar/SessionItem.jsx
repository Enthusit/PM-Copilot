import { useSessionStore } from "../../store/sessionStore";
import { useNavigate } from "react-router-dom";

export default function SessionItem({ session }) {
  const navigate = useNavigate();
  const selected = useSessionStore((s) => s.selectedSession);
  const selectSession = useSessionStore((s) => s.selectSession);

  const isActive = selected === session.session_id;

  const handleClick = () => {
    selectSession(session.session_id);
    navigate(`/session/${session.session_id}`);
  };

  return (
    <div
      onClick={handleClick}
      className={`p-4 rounded cursor-pointer mb-2 transition ${
        isActive ? "bg-light border" : "hover-bg-light"
      }`}
    >
      <div style={{ fontWeight: 600 }}>{session.title}</div>
      <div className="text-xs" style={{ color: "#666" }}>
        {new Date(session.created_at * 1000).toLocaleDateString()}
      </div>
    </div>
  );
}
